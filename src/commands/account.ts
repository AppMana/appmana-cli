import { DEFAULT_DEVICE_SCOPE } from "../auth/device-flow";
import { readFileSync, statSync } from "node:fs";
import { registerAccount } from "../auth/registration";
import { credentialSummary, decodeClaims } from "../auth/session";
import { usageError } from "../errors";
import { reportAccountAccess } from "./moderation";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

const text = (value: ParsedCommand["values"][string]) => (typeof value === "string" ? value : undefined);

/** A password file is held to the credential file's standard: only its owner may read it. */
const readPasswordFile = (path: string, platform: NodeJS.Platform = process.platform): string => {
  if (platform !== "win32" && statSync(path).mode & 0o077) {
    throw usageError(`${path} is readable by other users; run: chmod 600 ${path}`);
  }
  return readFileSync(path, "utf8").replace(/\r?\n$/, "");
};

const password = (context: CommandContext, parsed: ParsedCommand): string => {
  const file = text(parsed.values["password-file"]) ?? context.env.APPMANA_ACCOUNT_PASSWORD_FILE;
  const value = file ? readPasswordFile(file) : context.env.APPMANA_ACCOUNT_PASSWORD;
  if (!value) throw usageError("a password is required: pass --password-file <path>, or set APPMANA_ACCOUNT_PASSWORD_FILE or APPMANA_ACCOUNT_PASSWORD");
  return value;
};

const linkFrom = (path: string | undefined) => path === undefined ? undefined : () => {
  try {
    return readFileSync(path, "utf8").trim() || undefined;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
};

export const accountCommands: CommandSpec[] = [
  {
    noun: "accounts", aliases: ["account"], verb: "create",
    summary: "Register a new AppMana account at the issuer without a browser, and store its login for this user only.",
    options: {
      email: { type: "string", description: "Email address of the new account", required: true },
      "first-name": { type: "string", description: "First name" },
      "last-name": { type: "string", description: "Last name" },
      username: { type: "string", description: "Username, only where the issuer does not use the email" },
      "password-file": { type: "string", description: "File holding the password, mode 0600 (or APPMANA_ACCOUNT_PASSWORD_FILE / APPMANA_ACCOUNT_PASSWORD)" },
      "accept-terms": { type: "boolean", description: "Accept the issuer's terms and conditions when it requires them" },
      "captcha-response": { type: "string", description: "Response token of the captcha on the registration form, when it shows one" },
      "verification-link-file": { type: "string", description: "File the emailed verification link will be written to while this command waits" },
      scope: { type: "string", description: "OAuth scopes to request", default: DEFAULT_DEVICE_SCOPE },
    },
    run: async (context, parsed) => {
      const existing = context.store.load();
      if (existing) {
        throw usageError(`${context.store.path} already holds the login of ${existing.email ?? existing.sub}; run \`appmana logout\` first, or keep the new account's login in another file with APPMANA_CREDENTIALS_FILE`);
      }
      const credentials = await registerAccount({
        config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl, sleep: context.sleep, log: context.log,
        scope: String(parsed.values.scope),
        registration: {
          email: String(parsed.values.email), password: password(context, parsed),
          firstName: text(parsed.values["first-name"]), lastName: text(parsed.values["last-name"]), username: text(parsed.values.username),
          acceptTerms: parsed.values["accept-terms"] === true, captchaResponse: text(parsed.values["captcha-response"]),
          verificationLink: linkFrom(text(parsed.values["verification-link-file"])),
        },
      });
      const { sub, email, ...login } = credentialSummary(credentials, context.store.path);
      const emailVerified = decodeClaims(credentials.accessToken).email_verified;
      // A verified account asks for cluster access at once; a moderator decides it.
      const moderation = emailVerified === true ? await reportAccountAccess(context, { request: true })
        : { state: "Unverified", reason: "Verify the email address, run `appmana login`, then `appmana accounts request-access`" };
      return { created: true, sub, email, emailVerified, moderation, ...login };
    },
  },
];
