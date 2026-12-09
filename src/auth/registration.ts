import { CliError, usageError } from "../errors";
import {
  DEFAULT_DEVICE_SCOPE, discover, pollDeviceToken, requestDeviceToken, startDeviceAuthorization,
  type DeviceAuthorization, type Discovery, type FetchLike, type TokenResponse,
} from "./device-flow";
import { credentialsFromToken, type SessionDependencies } from "./session";
import type { StoredCredentials } from "./token-store";

export type RegistrationRequest = {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  acceptTerms?: boolean;
  captchaResponse?: string;
  /** The emailed verification link, once the caller has it. */
  verificationLink?: () => string | undefined;
};

type Page = { url: URL; status: number; html: string };
type Input = { name: string; type: string; value?: string; checked: boolean };
type Form = { action: URL; inputs: Input[] };
type Tag = { name: string; attributes: Map<string, string>; end: number };

const MAX_REDIRECTS = 20;
const MAX_STEPS = 10;
const CAPTCHAS = { "g-recaptcha": "reCAPTCHA", "cf-turnstile": "Cloudflare Turnstile" } as const;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (text: string) => text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
  if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? entity;
  return String.fromCodePoint(code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10));
});

const tags = (html: string, only?: string): Tag[] =>
  [...html.matchAll(/<([a-z][a-z0-9]*)\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi)]
    .filter((match) => !only || match[1].toLowerCase() === only)
    .map((match) => ({
      name: match[1].toLowerCase(),
      attributes: new Map([...match[2].matchAll(/([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)]
        .map((attribute): [string, string] => [attribute[1].toLowerCase(), decode(attribute[2] ?? attribute[3] ?? attribute[4] ?? "")])),
      end: match.index + match[0].length,
    }));

const forms = (page: Page): Form[] => tags(page.html, "form").map((tag) => {
  const close = page.html.indexOf("</form", tag.end);
  return {
    action: new URL(tag.attributes.get("action") ?? "", page.url),
    inputs: tags(page.html.slice(tag.end, close === -1 ? undefined : close), "input")
      .filter((input) => input.attributes.has("name"))
      .map((input) => ({
        name: input.attributes.get("name")!, type: (input.attributes.get("type") ?? "text").toLowerCase(),
        value: input.attributes.get("value"), checked: input.attributes.has("checked"),
      })),
  };
});

const formFor = (page: Page, path: string): Form | undefined => forms(page).find((form) => form.action.pathname.endsWith(path));

/** What a browser would send for an untouched form: hidden fields and boxes that are already ticked. */
const untouched = (form: Form): Record<string, string> => Object.fromEntries(form.inputs
  .filter((input) => input.type === "hidden" || (input.type === "checkbox" && input.checked))
  .map((input) => [input.name, input.value ?? (input.type === "checkbox" ? "on" : "")]));

const pressing = (form: Form, button: string): Record<string, string> => {
  const submit = form.inputs.find((input) => input.type === "submit" && input.name === button);
  if (!submit) throw new CliError("ERROR", `the form at ${form.action.origin}${form.action.pathname} has no ${button} button`);
  return { ...untouched(form), [button]: submit.value ?? "" };
};

/** Keycloak's field errors, alert text and error-page message, as the page shows them. */
const messages = (page: Page): string[] => {
  const found = tags(page.html)
    .filter((tag) => (tag.attributes.get("id") ?? "").startsWith("input-error") || tag.attributes.get("id") === "kc-error-message"
      || (tag.attributes.get("class") ?? "").split(/\s+/).includes("kc-feedback-text"))
    .map((tag) => {
      const close = page.html.indexOf(`</${tag.name}`, tag.end);
      const text = decode(page.html.slice(tag.end, close === -1 ? undefined : close).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
      const field = /^input-error-(.+)$/.exec(tag.attributes.get("id") ?? "")?.[1];
      return text && field ? `${field}: ${text}` : text;
    })
    .filter(Boolean);
  return [...new Set(found)];
};

const passwordForm = (page: Page): Form | undefined =>
  forms(page).find((form) => form.action.pathname.endsWith("/login-actions/required-action") && form.inputs.some((input) => input.name === "password-new"));

const describe = (page: Page) => messages(page).join(" ") || `HTTP ${page.status}`;

const requiredAction = (page: Page): string | undefined =>
  page.url.pathname.endsWith("/login-actions/required-action") ? page.url.searchParams.get("execution") ?? undefined : undefined;

/**
 * The browser side of the device grant: one cookie jar, redirects followed by
 * hand, and no request to any origin but the issuer's.
 */
class BrowserSession {
  private readonly cookies = new Map<string, string>();

  constructor(private readonly origin: string, private readonly fetchImpl: FetchLike) {}

  async open(target: URL | string, fields?: Record<string, string>): Promise<Page> {
    let url = new URL(target);
    let body = fields ? new URLSearchParams(fields).toString() : undefined;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      if (url.origin !== this.origin) throw new CliError("ERROR", `refusing to leave ${this.origin} during registration (sent to ${url.origin})`);
      const response = await this.fetchImpl(url.toString(), {
        method: body === undefined ? "GET" : "POST", redirect: "manual",
        headers: {
          accept: "text/html",
          ...(this.cookies.size ? { cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; ") } : {}),
          ...(body === undefined ? {} : { "content-type": "application/x-www-form-urlencoded" }),
        },
        ...(body === undefined ? {} : { body }),
      });
      for (const cookie of response.headers.getSetCookie()) this.remember(cookie);
      const location = response.headers.get("location");
      if (response.status >= 300 && response.status < 400 && location) {
        url = new URL(location, url);
        if (response.status !== 307 && response.status !== 308) body = undefined;
        continue;
      }
      if (response.status === 429 || response.status >= 500) {
        throw new CliError("NETWORK", `${this.origin} answered HTTP ${response.status} during registration`);
      }
      const text = await response.text();
      // When a form post is answered with the next step's page, Keycloak has the browser show that step's address.
      const shown = /history\.replaceState\(\s*\{\}\s*,\s*"[^"]*"\s*,\s*"([^"]+)"\s*\)/.exec(text)?.[1];
      const address = shown !== undefined && URL.canParse(shown, url) ? new URL(shown, url) : url;
      return {
        url: address.origin === this.origin ? address : url, status: response.status,
        html: text.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, ""),
      };
    }
    throw new CliError("ERROR", `too many redirects at ${this.origin} during registration`);
  }

  private remember(cookie: string): void {
    const [pair, ...attributes] = cookie.split(";");
    const separator = pair.indexOf("=");
    if (separator === -1) return;
    const name = pair.slice(0, separator).trim();
    const value = pair.slice(separator + 1).trim();
    const maxAge = attributes.map((attribute) => /^\s*max-age\s*=\s*(-?\d+)\s*$/i.exec(attribute)?.[1]).find((age) => age !== undefined);
    if (value === "" || (maxAge !== undefined && Number(maxAge) <= 0)) this.cookies.delete(name);
    else this.cookies.set(name, value);
  }
}

type Flow = {
  issuer: string;
  clientId: string;
  discovery: Discovery;
  authorization: DeviceAuthorization;
  deadline: number;
  session: BrowserSession;
  registration: RegistrationRequest;
  fetchImpl: FetchLike;
  log: (line: string) => void;
  sleep: (ms: number) => Promise<void>;
  now: () => number;
};

const submitRegistration = async (flow: Flow, page: Page): Promise<{ page: Page; passwordSet: boolean }> => {
  const { issuer, registration } = flow;
  const form = formFor(page, "/login-actions/registration");
  if (!form) throw new CliError("ERROR", `${issuer} did not present a registration form: ${describe(page)}`);
  const names = new Set(form.inputs.map((input) => input.name));
  const fields = untouched(form);
  const fill = (name: string, flag: string, value: string | undefined) => {
    if (value === undefined) return;
    if (!names.has(name)) throw usageError(`the registration form at ${issuer} has no ${name} field; omit ${flag}`);
    fields[name] = value;
  };
  if (names.has("username") && registration.username === undefined) throw usageError(`--username is required by ${issuer}`);
  if (!names.has("username") && registration.username !== undefined) throw usageError(`${issuer} uses the email as the username; omit --username`);
  fill("firstName", "--first-name", registration.firstName);
  fill("lastName", "--last-name", registration.lastName);
  fill("email", "--email", registration.email);
  fill("username", "--username", registration.username);
  // Keycloak leaves the password off this form when it will ask for it after the email is verified.
  const passwordSet = names.has("password");
  if (passwordSet) fields.password = registration.password;
  if (names.has("password-confirm")) fields["password-confirm"] = registration.password;
  const terms = form.inputs.find((input) => input.name === "termsAccepted");
  if (terms) {
    if (!registration.acceptTerms) throw usageError(`${issuer} requires accepting its terms and conditions; read them, then pass --accept-terms`);
    fields.termsAccepted = terms.value ?? "on";
  }
  const classes = new Set(tags(page.html).flatMap((tag) => (tag.attributes.get("class") ?? "").split(/\s+/)));
  for (const [widget, name] of Object.entries(CAPTCHAS)) {
    if (!classes.has(widget)) continue;
    if (!registration.captchaResponse) {
      throw usageError(`registration at ${issuer} is protected by ${name}; solve it in a browser and pass the token with --captcha-response, or register in a browser with \`appmana login\``);
    }
    fields[`${widget}-response`] = registration.captchaResponse;
  }
  const next = await flow.session.open(form.action, fields);
  if (formFor(next, "/login-actions/registration")) throw usageError(`registration was rejected: ${describe(next)}`);
  return { page: next, passwordSet };
};

/** Until the email is verified: the page after the link is opened here, or the token once another browser finished the grant. */
const awaitVerification = async (flow: Flow): Promise<Page | TokenResponse> => {
  const { registration, authorization } = flow;
  flow.log(`${flow.issuer} sent a verification email to ${registration.email}.`);
  flow.log(`Open its link in a browser, or write the link to the --verification-link-file, before ${new Date(flow.deadline).toISOString()}. Waiting...`);
  let interval = Math.max(1, authorization.interval ?? 5);
  while (flow.now() < flow.deadline) {
    const link = registration.verificationLink?.();
    if (link !== undefined) {
      if (!URL.canParse(link)) throw usageError("the verification link file does not contain a URL");
      return flow.session.open(link);
    }
    await flow.sleep(interval * 1000);
    if (flow.now() >= flow.deadline) break;
    const attempt = await requestDeviceToken(flow);
    if (attempt === "slow_down") interval += 5;
    else if (attempt !== "authorization_pending") return attempt;
  }
  throw new CliError("UNAUTHENTICATED",
    `the account ${registration.email} was created, but its email was not verified before the device code expired; verify it, then run \`appmana login\``);
};

/** Walks what Keycloak asks of a new user until the device grant is approved. Returns a token only when another browser got there first. */
const finishLogin = async (flow: Flow, start: Page, passwordOnForm: boolean): Promise<TokenResponse | undefined> => {
  const { issuer, registration, session } = flow;
  const created = `the account ${registration.email} was created, but`;
  let page = start;
  let passwordSet = passwordOnForm;
  for (let step = 0; step < MAX_STEPS; step += 1) {
    if (page.url.pathname.endsWith("/device/status")) return undefined;
    const action = requiredAction(page);
    const form = formFor(page, action === "OAUTH_GRANT" ? "/login-actions/consent" : "/login-actions/required-action");
    if (action === "VERIFY_EMAIL") {
      const outcome = await awaitVerification(flow);
      if ("access_token" in outcome) return outcome;
      page = outcome;
    } else if (action === "UPDATE_PASSWORD" && !passwordSet && form && passwordForm(page)) {
      page = await session.open(form.action, { ...untouched(form), "password-new": registration.password, "password-confirm": registration.password });
      if (passwordForm(page)) {
        throw usageError(`${created} its password was rejected: ${describe(page)} Set one with \`appmana login\`.`);
      }
      passwordSet = true;
    } else if (action === "TERMS_AND_CONDITIONS" && form) {
      if (!registration.acceptTerms) throw usageError(`${created} ${issuer} requires accepting its terms and conditions; pass --accept-terms next time and finish with \`appmana login\``);
      page = await session.open(form.action, pressing(form, "accept"));
    } else if (action === "OAUTH_GRANT" && form) {
      // The person running this command is the one approving their own CLI.
      page = await session.open(form.action, pressing(form, "accept"));
    } else {
      throw new CliError("ERROR", `${created} ${issuer} asked for ${action ?? describe(page)}, which this command cannot answer; finish with \`appmana login\``);
    }
  }
  throw new CliError("ERROR", `${created} ${issuer} did not finish the login; finish with \`appmana login\``);
};

/**
 * Self-registration without a browser. The CLI starts its usual device grant
 * and then plays the browser on the verification page itself: Keycloak's
 * registration form, whatever it requires of the new user, and the approval of
 * the device. Every registration control the realm enforces therefore applies,
 * and the client needs no grant beyond the device grant.
 */
export const registerAccount = async (
  dependencies: SessionDependencies & {
    registration: RegistrationRequest; scope?: string; log?: (line: string) => void; sleep?: (ms: number) => Promise<void>;
  },
): Promise<StoredCredentials> => {
  const { config, registration } = dependencies;
  const fetchImpl = dependencies.fetchImpl ?? fetch;
  const now = dependencies.now ?? Date.now;
  const discovery = await discover(config.issuer, fetchImpl);
  const started = now();
  const authorization = await startDeviceAuthorization({
    discovery, clientId: config.clientId, scope: dependencies.scope ?? DEFAULT_DEVICE_SCOPE, fetchImpl,
  });
  if (!authorization.verification_uri_complete) throw new CliError("ERROR", `${config.issuer} did not return verification_uri_complete`);
  const flow: Flow = {
    issuer: config.issuer, clientId: config.clientId, discovery, authorization, registration, fetchImpl, now,
    deadline: started + authorization.expires_in * 1000,
    session: new BrowserSession(new URL(config.issuer).origin, fetchImpl),
    log: dependencies.log ?? ((line) => console.error(line)),
    sleep: dependencies.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms))),
  };
  const login = await flow.session.open(authorization.verification_uri_complete);
  if (login.status >= 400) throw new CliError("ERROR", `${config.issuer} refused the device verification page: ${describe(login)}`);
  const link = tags(login.html, "a").map((tag) => new URL(tag.attributes.get("href") ?? "", login.url))
    .find((url) => url.pathname.endsWith("/login-actions/registration"));
  if (!link) throw new CliError("ERROR", `${config.issuer} does not offer self-registration to ${config.clientId}`);
  const submitted = await submitRegistration(flow, await flow.session.open(link));
  const token = await finishLogin(flow, submitted.page, submitted.passwordSet)
    ?? await pollDeviceToken({ discovery, clientId: config.clientId, authorization, fetchImpl, sleep: flow.sleep, now });
  const credentials = credentialsFromToken(config, token, now());
  dependencies.store.save(credentials);
  return credentials;
};
