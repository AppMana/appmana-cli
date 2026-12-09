import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { registerAccount } from "../auth/registration";
import { TokenStore } from "../auth/token-store";
import { DEFAULT_CONFIG } from "../config";
import { main } from "../main";
import { accountCommands } from "./account";
import { CommandRegistry } from "./registry";

jest.mock("./moderation", () => ({ reportAccountAccess: jest.fn(async () => ({ account: "user-new-user", state: "Pending" })) }));

const ORIGIN = "https://login.example";
const ISSUER = `${ORIGIN}/realms/appmana`;
const PASSWORD = "correct horse battery staple";
const jwt = (claims: Record<string, unknown>) =>
  `${Buffer.from('{"alg":"RS256"}').toString("base64url")}.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.sig`;
const ACCESS_TOKEN = jwt({ sub: "new-user", email: "audit@example.test", email_verified: true, azp: "appmana-cli" });
const REFRESH_TOKEN = "refresh-token-value";

type FakeOptions = {
  registration?: boolean;
  /** Keycloak leaves the password off the form when the realm verifies emails; it asks for it after the link. */
  verifyEmail?: boolean;
  passwordOnForm?: boolean;
  usernameField?: boolean;
  terms?: boolean;
  captcha?: "g-recaptcha" | "cf-turnstile";
  existing?: string[];
  /** Approve the device after this many token requests, as a person finishing in their own browser would. */
  approveAfterTokenRequests?: number;
  leaveOriginAfterRegistration?: boolean;
};

type Recorded = { method: string; url: URL; body?: URLSearchParams; cookie?: string };

/** The pages and redirects Keycloak 26.7 serves on the browser side of the device grant. */
const fakeKeycloak = (options: FakeOptions = {}) => {
  const passwordOnForm = options.passwordOnForm ?? !options.verifyEmail;
  const requests: Recorded[] = [];
  const state = { user: undefined as Record<string, string> | undefined, password: undefined as string | undefined, verified: false, approved: false, challenge: "", tokenRequests: 0 };
  const query = "client_id=appmana-cli&amp;tab_id=tab1&amp;client_data=e30";
  const html = (body: string, status = 200, headers: [string, string][] = []) =>
    new Response(`<html><head><title>Sign in to AppMana</title></head><body>${body}</body></html>`, { status, headers: [["content-type", "text/html"], ...headers] });
  const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  const redirect = (location: string, cookies: string[] = []) =>
    new Response(null, { status: 302, headers: [["location", location], ...cookies.map((cookie): [string, string] => ["set-cookie", cookie])] });
  const requiredAction = (execution: string) => redirect(`${ISSUER}/login-actions/required-action?execution=${execution}&client_id=appmana-cli&tab_id=tab1&client_data=e30`);
  const afterVerification = () => requiredAction(passwordOnForm ? "OAUTH_GRANT" : "UPDATE_PASSWORD");
  const registrationForm = (errors = "") => html(`
    <form id="kc-register-form" class="form-horizontal" action="${ISSUER}/login-actions/registration?session_code=sc1&amp;execution=e1&amp;${query}" method="post">
      <input type="text" id="firstName" name="firstName" value=""/>
      <input type="text" id="lastName" name="lastName" value=""/>
      <input type="text" id="email" name="email" value="" autocomplete="email"/>
      ${options.usernameField ? '<input type="text" id="username" name="username" value=""/>' : ""}
      ${passwordOnForm ? '<input type="password" id="password" name="password"/><input type="password" id="password-confirm" name="password-confirm"/>' : ""}
      ${options.terms ? '<input type="checkbox" id="termsAccepted" name="termsAccepted"/>' : ""}
      ${options.captcha ? `<div class="${options.captcha}" data-size="compact" data-sitekey="site-key"></div>` : ""}
      ${errors}
      <input class="am-btn" type="submit" value="Register"/>
    </form>`);
  const consentPage = (script = "") => html(`${script}<form class="form-actions" action="/realms/appmana/login-actions/consent?${query}" method="POST">
    <input type="hidden" name="code" value="consent-code">
    <input name="accept" id="kc-login" type="submit" value="Yes"/>
    <input name="cancel" id="kc-cancel" type="submit" value="No"/></form>`);
  const passwordForm = (errors = "") => html(`
    <form id="kc-passwd-update-form" action="${ISSUER}/login-actions/required-action?session_code=sc2&amp;execution=UPDATE_PASSWORD&amp;${query}" method="post">
      <input type="password" id="password-new" name="password-new"/>
      <input type="password" id="password-confirm" name="password-confirm"/>
      <input type="hidden" name="stage" value="new-account">
      <input type="checkbox" id="logout-sessions" name="logout-sessions" value="on" checked>
      <input type="checkbox" id="unticked" name="unticked" value="on">
      ${errors}
      <input type="submit" value="Submit"/>
    </form>`);

  const fetchImpl = jest.fn(async (input: string, init: RequestInit = {}): Promise<Response> => {
    const url = new URL(input);
    const method = init.method ?? "GET";
    const headers = new Headers(init.headers);
    const body = init.body === undefined || init.body === null ? undefined : new URLSearchParams(String(init.body));
    requests.push({ method, url, body, cookie: headers.get("cookie") ?? undefined });
    if (url.origin !== ORIGIN) return html("somewhere else");
    const path = url.pathname.replace("/realms/appmana", "");
    if (path === "/.well-known/openid-configuration") {
      return json(200, { device_authorization_endpoint: `${ISSUER}/protocol/openid-connect/auth/device`, token_endpoint: `${ISSUER}/protocol/openid-connect/token` });
    }
    if (path === "/protocol/openid-connect/auth/device") {
      state.challenge = body!.get("code_challenge")!;
      return json(200, { device_code: "device-code", user_code: "WXYZ", verification_uri: `${ISSUER}/device`, verification_uri_complete: `${ISSUER}/device?user_code=WXYZ`, expires_in: 600, interval: 5 });
    }
    if (path === "/protocol/openid-connect/token") {
      state.tokenRequests += 1;
      if (options.approveAfterTokenRequests && state.tokenRequests >= options.approveAfterTokenRequests) state.approved = true;
      if (!state.approved) return json(400, { error: "authorization_pending" });
      if (createHash("sha256").update(body!.get("code_verifier") ?? "").digest("base64url") !== state.challenge) return json(400, { error: "invalid_grant" });
      return json(200, { access_token: ACCESS_TOKEN, refresh_token: REFRESH_TOKEN, expires_in: 300, refresh_expires_in: 1800 });
    }
    if (path === "/device" && url.searchParams.get("user_code") === "WXYZ") {
      return redirect(`${ISSUER}/login-actions/authenticate?client_id=appmana-cli&tab_id=tab1&client_data=e30`, [
        "AUTH_SESSION_ID=session-1;Version=1;Path=/realms/appmana/;Secure;HttpOnly;SameSite=None",
        "KC_RESTART=restart-1;Version=1;Path=/realms/appmana/;Secure;HttpOnly;SameSite=None",
      ]);
    }
    if (path === "/device/status") return html("Device Login Successful");
    if (!/(^|; )AUTH_SESSION_ID=session-1(;|$)/.test(headers.get("cookie") ?? "")) return html('<p id="kc-error-message">Cookie not found.</p>', 400);
    if (path === "/login-actions/authenticate") {
      return html(`<form id="kc-form-login" onsubmit="login.disabled = true; return true;" action="${ISSUER}/login-actions/authenticate?session_code=sc0&amp;${query}" method="post"><input name="username"/></form>
        ${options.registration === false ? "" : `<a tabindex="8" href="/realms/appmana/login-actions/registration?${query}">Register</a>`}`);
    }
    if (path === "/login-actions/registration" && method === "GET") return registrationForm();
    if (path === "/login-actions/registration" && method === "POST") {
      const fields = Object.fromEntries(body!);
      if ((options.existing ?? []).includes(fields.email)) return registrationForm('<span id="input-error-email" aria-live="polite">Email already exists.</span>');
      if (passwordOnForm && fields.password !== fields["password-confirm"]) return registrationForm('<span id="input-error-password-confirm" aria-live="polite">Password confirmation doesn&#39;t match.</span>');
      if (options.terms && fields.termsAccepted !== "on") return registrationForm('<span id="input-error-terms-accepted">You must agree to our terms.</span>');
      if (options.captcha && !fields[`${options.captcha}-response`]) return registrationForm('<div class="alert-error"><span class="kc-feedback-text">Invalid Recaptcha</span></div>');
      state.user = fields;
      if (passwordOnForm) state.password = fields.password;
      if (options.leaveOriginAfterRegistration) return redirect("https://elsewhere.example/landing");
      return requiredAction(options.verifyEmail ? "VERIFY_EMAIL" : "OAUTH_GRANT");
    }
    if (path === "/login-actions/action-token" && url.searchParams.get("key") === "verify-key") {
      state.verified = true;
      return afterVerification();
    }
    if (path === "/login-actions/required-action") {
      const execution = url.searchParams.get("execution");
      if (execution === "VERIFY_EMAIL") {
        return state.verified ? afterVerification() : html("You need to verify your email address to activate your account.");
      }
      if (execution === "UPDATE_PASSWORD" && method === "GET") return passwordForm();
      if (execution === "UPDATE_PASSWORD" && method === "POST") {
        if (body!.get("password-new")!.length < 8) return passwordForm('<span id="input-error-password" aria-live="polite">Invalid password: minimum length 8.</span>');
        state.password = body!.get("password-new")!;
        // Keycloak answers this post with the next page and has the browser show that page's address.
        return consentPage(`<script>if (typeof history.replaceState === 'function') { history.replaceState({}, "some title", "${ISSUER}/login-actions/required-action?execution=OAUTH_GRANT&client_id=appmana-cli&tab_id=tab1&client_data=e30"); }</script>`);
      }
      if (execution === "OAUTH_GRANT") return consentPage();
    }
    if (path === "/login-actions/consent" && method === "POST" && body!.get("code") === "consent-code" && body!.get("accept") === "Yes" && !body!.has("cancel")) {
      state.approved = true;
      return redirect(`${ISSUER}/device/status`);
    }
    return html('<p id="kc-error-message">Unexpected request.</p>', 400);
  });
  return { fetchImpl, requests, state };
};

const workspace = () => {
  const directory = mkdtempSync(join(tmpdir(), "appmana-account-"));
  const passwordFile = join(directory, "password");
  writeFileSync(passwordFile, `${PASSWORD}\n`, { mode: 0o600 });
  return { directory, passwordFile, credentials: join(directory, "credentials.json") };
};

const run = async (keycloak: ReturnType<typeof fakeKeycloak>, argv: string[], extraEnv: Record<string, string> = {}) => {
  const files = workspace();
  const out: string[] = [];
  const err: string[] = [];
  const sleeps: number[] = [];
  const code = await main(["account", "create", ...argv], {
    registry: new CommandRegistry().add(...accountCommands),
    env: { APPMANA_CONFIG_DIR: files.directory, APPMANA_ISSUER: ISSUER, APPMANA_ACCOUNT_PASSWORD_FILE: files.passwordFile, ...extraEnv },
    fetchImpl: keycloak.fetchImpl, sleep: async (ms) => { sleeps.push(ms); },
    stdout: (text) => out.push(text), stderr: (text) => err.push(text),
  });
  return { code, out: out.join("\n"), err: err.join("\n"), files, sleeps };
};

const NAMES = ["--email", "audit@example.test", "--first-name", "Audit", "--last-name", "Account"];
const posted = (keycloak: ReturnType<typeof fakeKeycloak>, path: string) =>
  keycloak.requests.filter((request) => request.method === "POST" && request.url.pathname.endsWith(path)).map((request) => Object.fromEntries(request.body!));

describe("account create", () => {
  it("registers through the device grant's own verification page and stores the login", async () => {
    const keycloak = fakeKeycloak();
    const result = await run(keycloak, NAMES);
    expect(result.err).toBe("");
    expect(result.code).toBe(0);
    expect(posted(keycloak, "/login-actions/registration")).toEqual([
      { firstName: "Audit", lastName: "Account", email: "audit@example.test", password: PASSWORD, "password-confirm": PASSWORD },
    ]);
    expect(posted(keycloak, "/login-actions/consent")).toEqual([{ code: "consent-code", accept: "Yes" }]);
    expect(JSON.parse(result.out)).toEqual({
      created: true, sub: "new-user", email: "audit@example.test", emailVerified: true,
      moderation: { account: "user-new-user", state: "Pending" },
      expiresAt: expect.any(String), automaticRefresh: true, refreshExpiresAt: expect.any(String),
      note: expect.stringContaining("automatically refreshes"), credentials: result.files.credentials,
    });
    const stored = new TokenStore(result.files.credentials).load()!;
    expect(stored).toMatchObject({ issuer: ISSUER, clientId: "appmana-cli", sub: "new-user", accessToken: ACCESS_TOKEN, refreshToken: REFRESH_TOKEN });
    expect(statSync(result.files.credentials).mode & 0o777).toBe(0o600);
    expect(result.sleeps).toEqual([5000]);
  });

  it("never prints the password or a token, and sends the password only to the issuer", async () => {
    const keycloak = fakeKeycloak();
    const result = await run(keycloak, [...NAMES, "--verbose"]);
    for (const secret of [PASSWORD, ACCESS_TOKEN, REFRESH_TOKEN, "device-code", "session-1"]) {
      expect(result.out).not.toContain(secret);
      expect(result.err).not.toContain(secret);
    }
    const carriers = keycloak.requests.filter((request) => [...(request.body?.values() ?? [])].includes(PASSWORD));
    expect(carriers.map((request) => `${request.url.origin}${request.url.pathname}`)).toEqual([`${ISSUER}/login-actions/registration`]);
  });

  it("keeps the browser session's cookies and never follows a redirect away from the issuer", async () => {
    const keycloak = fakeKeycloak({ leaveOriginAfterRegistration: true });
    const result = await run(keycloak, NAMES);
    expect(result.code).toBe(1);
    expect(result.err).toMatch(/refusing to leave https:\/\/login\.example/);
    expect(keycloak.requests.some((request) => request.url.origin !== ORIGIN)).toBe(false);
    expect(keycloak.requests.find((request) => request.url.pathname.endsWith("/login-actions/authenticate"))!.cookie)
      .toBe("AUTH_SESSION_ID=session-1; KC_RESTART=restart-1");
    expect(existsSync(result.files.credentials)).toBe(false);
  });

  it("opens the emailed verification link in its own session and sets the password when Keycloak asks afterwards", async () => {
    const keycloak = fakeKeycloak({ verifyEmail: true });
    const files = workspace();
    const linkFile = join(files.directory, "link");
    writeFileSync(linkFile, `${ISSUER}/login-actions/action-token?key=verify-key&client_id=appmana-cli&tab_id=tab1\n`);
    const result = await run(keycloak, [...NAMES, "--verification-link-file", linkFile]);
    expect(result.err).toContain("verification email to audit@example.test");
    expect(result.code).toBe(0);
    expect(posted(keycloak, "/login-actions/registration")).toEqual([{ firstName: "Audit", lastName: "Account", email: "audit@example.test" }]);
    expect(posted(keycloak, "/login-actions/required-action")).toEqual([{ stage: "new-account", "password-new": PASSWORD, "password-confirm": PASSWORD, "logout-sessions": "on" }]);
    expect(keycloak.state).toMatchObject({ verified: true, approved: true, password: PASSWORD });
    expect(JSON.parse(result.out)).toMatchObject({ created: true, sub: "new-user" });
  });

  it("waits for a verification finished in another browser by polling the device grant", async () => {
    const keycloak = fakeKeycloak({ verifyEmail: true, approveAfterTokenRequests: 3 });
    const result = await run(keycloak, NAMES);
    expect(result.code).toBe(0);
    expect(keycloak.state.tokenRequests).toBe(3);
    expect(result.sleeps).toEqual([5000, 5000, 5000]);
    expect(result.err).not.toContain(PASSWORD);
    expect(JSON.parse(result.out)).toMatchObject({ created: true, sub: "new-user" });
  });

  it("reports an unverified account when the device code expires first", async () => {
    const keycloak = fakeKeycloak({ verifyEmail: true });
    let time = 0;
    const store = new TokenStore(workspace().credentials);
    await expect(registerAccount({
      config: { ...DEFAULT_CONFIG, issuer: ISSUER }, store, env: {}, fetchImpl: keycloak.fetchImpl, log: () => {},
      sleep: async (ms) => { time += ms; }, now: () => time,
      registration: { email: "audit@example.test", password: PASSWORD },
    })).rejects.toMatchObject({ code: "UNAUTHENTICATED", message: expect.stringMatching(/audit@example\.test was created.*not verified.*appmana login/) });
    expect(time).toBe(600_000);
    expect(store.load()).toBeUndefined();
  });

  it("reports Keycloak's validation messages with exit code 2 and stores nothing", async () => {
    const keycloak = fakeKeycloak({ existing: ["audit@example.test"] });
    const result = await run(keycloak, NAMES);
    expect(result.code).toBe(2);
    expect(result.err).toBe("appmana: registration was rejected: email: Email already exists.");
    expect(existsSync(result.files.credentials)).toBe(false);
    expect(keycloak.state.tokenRequests).toBe(0);
  });

  it("reports a password rejected after verification", async () => {
    const keycloak = fakeKeycloak({ verifyEmail: true });
    const files = workspace();
    const linkFile = join(files.directory, "link");
    const shortPassword = join(files.directory, "short");
    writeFileSync(linkFile, `${ISSUER}/login-actions/action-token?key=verify-key`);
    writeFileSync(shortPassword, "short", { mode: 0o600 });
    const result = await run(keycloak, [...NAMES, "--verification-link-file", linkFile, "--password-file", shortPassword]);
    expect(result.code).toBe(2);
    expect(result.err).toContain("appmana: the account audit@example.test was created, but its password was rejected: password: Invalid password: minimum length 8. Set one with `appmana login`.");
    expect(result.err).not.toContain("short");
  });

  it("says so when the issuer does not offer self-registration", async () => {
    const result = await run(fakeKeycloak({ registration: false }), NAMES);
    expect(result.code).toBe(1);
    expect(result.err).toBe(`appmana: ${ISSUER} does not offer self-registration to appmana-cli`);
  });

  it("needs explicit acceptance of terms the form requires", async () => {
    const refused = await run(fakeKeycloak({ terms: true }), NAMES);
    expect(refused.code).toBe(2);
    expect(refused.err).toMatch(/--accept-terms/);
    const keycloak = fakeKeycloak({ terms: true });
    expect((await run(keycloak, [...NAMES, "--accept-terms"])).code).toBe(0);
    expect(posted(keycloak, "/login-actions/registration")[0]).toMatchObject({ termsAccepted: "on" });
  });

  it.each([
    ["g-recaptcha", "reCAPTCHA", "g-recaptcha-response"],
    ["cf-turnstile", "Turnstile", "cf-turnstile-response"],
  ] as const)("does not submit a %s form without a response token", async (widget, name, field) => {
    const blocked = fakeKeycloak({ captcha: widget });
    const refused = await run(blocked, NAMES);
    expect(refused.code).toBe(2);
    expect(refused.err).toContain(name);
    expect(refused.err).toContain("--captcha-response");
    expect(posted(blocked, "/login-actions/registration")).toEqual([]);
    const keycloak = fakeKeycloak({ captcha: widget });
    expect((await run(keycloak, [...NAMES, "--captcha-response", "solved"])).code).toBe(0);
    expect(posted(keycloak, "/login-actions/registration")[0]).toMatchObject({ [field]: "solved" });
  });

  it("matches the username field to the form", async () => {
    expect((await run(fakeKeycloak({ usernameField: true }), NAMES)).err).toMatch(/--username is required/);
    expect((await run(fakeKeycloak(), [...NAMES, "--username", "audit-a"])).err).toMatch(/uses the email as the username/);
    const keycloak = fakeKeycloak({ usernameField: true });
    expect((await run(keycloak, [...NAMES, "--username", "audit-a"])).code).toBe(0);
    expect(posted(keycloak, "/login-actions/registration")[0]).toMatchObject({ username: "audit-a" });
  });

  it("reads the password from a private file or the environment, never from an argument", async () => {
    const files = workspace();
    chmodSync(files.passwordFile, 0o644);
    const exposed = await run(fakeKeycloak(), [...NAMES, "--password-file", files.passwordFile]);
    expect(exposed.code).toBe(2);
    expect(exposed.err).toMatch(/readable by other users/);
    const missing = await run(fakeKeycloak(), NAMES, { APPMANA_ACCOUNT_PASSWORD_FILE: "" });
    expect(missing.code).toBe(2);
    expect(missing.err).toMatch(/--password-file/);
    expect((await run(fakeKeycloak(), [...NAMES, "--password", PASSWORD])).code).toBe(2);
    const keycloak = fakeKeycloak();
    expect((await run(keycloak, NAMES, { APPMANA_ACCOUNT_PASSWORD_FILE: "", APPMANA_ACCOUNT_PASSWORD: "from the environment" })).code).toBe(0);
    expect(keycloak.state.password).toBe("from the environment");
  });

  it("does not replace a stored login", async () => {
    const keycloak = fakeKeycloak();
    const files = workspace();
    const existing = { issuer: ISSUER, clientId: "appmana-cli", sub: "someone", email: "someone@example.test", accessToken: "kept", expiresAt: 1 };
    new TokenStore(files.credentials).save(existing);
    const result = await run(keycloak, NAMES, { APPMANA_CONFIG_DIR: files.directory });
    expect(result.code).toBe(2);
    expect(result.err).toMatch(/already holds the login of someone@example\.test.*appmana logout.*APPMANA_CREDENTIALS_FILE/);
    expect(keycloak.fetchImpl).not.toHaveBeenCalled();
    expect(JSON.parse(readFileSync(files.credentials, "utf8"))).toEqual(existing);
  });
});
