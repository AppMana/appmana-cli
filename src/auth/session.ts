import type { CliConfig } from "../config";
import { CliError } from "../errors";
import { DEFAULT_DEVICE_SCOPE, discover, pollDeviceToken, refreshAccessToken, startDeviceAuthorization, type FetchLike, type TokenResponse } from "./device-flow";
import { TokenStore, type StoredCredentials } from "./token-store";

export type Claims = { sub?: string; email?: string; email_verified?: boolean; preferred_username?: string; exp?: number; azp?: string; aud?: string | string[] };

/** The CLI never verifies tokens; the website does. This only reads what the token says. */
export const decodeClaims = (token: string): Claims => {
  const payload = token.split(".")[1];
  if (!payload) return {};
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Claims;
  } catch {
    return {};
  }
};

const REFRESH_SKEW_MS = 60_000;
const LOGIN_HINT = "not logged in; run `appmana login`";

export type SessionDependencies = {
  config: CliConfig;
  store: TokenStore;
  env?: Record<string, string | undefined>;
  fetchImpl?: FetchLike;
  now?: () => number;
};

export const credentialsFromToken = (config: CliConfig, token: TokenResponse, now = Date.now()): StoredCredentials => {
  const claims = decodeClaims(token.access_token);
  return {
    issuer: config.issuer,
    clientId: config.clientId,
    sub: claims.sub ?? "",
    email: claims.email ?? claims.preferred_username,
    accessToken: token.access_token,
    refreshToken: token.refresh_token,
    expiresAt: now + token.expires_in * 1000,
    ...(token.refresh_expires_in ? { refreshExpiresAt: now + token.refresh_expires_in * 1000 } : {}),
  };
};

/**
 * The one token the CLI presents. `APPMANA_TOKEN` wins for scripts; the store
 * is refreshed shortly before expiry; anything else asks for a login.
 */
/**
 * The personal control namespace, `user-<sub>`, is where a developer's own
 * projects live; it is the namespace default when none is configured.
 */
export const personalNamespace = (dependencies: Pick<SessionDependencies, "config" | "store" | "env">): string | undefined => {
  const env = dependencies.env ?? process.env;
  const sub = env.APPMANA_TOKEN ? decodeClaims(env.APPMANA_TOKEN).sub : dependencies.store.load()?.sub;
  return sub ? `user-${sub}` : undefined;
};

export const getAccessToken = async (dependencies: SessionDependencies): Promise<string> => {
  const env = dependencies.env ?? process.env;
  if (env.APPMANA_TOKEN) return env.APPMANA_TOKEN;
  const now = dependencies.now ?? Date.now;
  const stored = dependencies.store.load();
  if (!stored || stored.issuer !== dependencies.config.issuer || stored.clientId !== dependencies.config.clientId) {
    throw new CliError("UNAUTHENTICATED", LOGIN_HINT);
  }
  if (stored.expiresAt - now() > REFRESH_SKEW_MS) return stored.accessToken;
  if (stored.refreshToken && (!stored.refreshExpiresAt || stored.refreshExpiresAt > now())) {
    const discovery = await discover(dependencies.config.issuer, dependencies.fetchImpl);
    const refreshed = await refreshAccessToken({
      discovery, clientId: dependencies.config.clientId, refreshToken: stored.refreshToken, fetchImpl: dependencies.fetchImpl,
    });
    if (refreshed) {
      const credentials = credentialsFromToken(dependencies.config, refreshed, now());
      // OAuth servers need not rotate the refresh token on every refresh.
      // Keep its original deadline, rather than extending it with each use.
      if (!refreshed.refresh_token) {
        credentials.refreshToken = stored.refreshToken;
        if (refreshed.refresh_expires_in === undefined) {
          credentials.refreshExpiresAt = stored.refreshExpiresAt;
        }
      }
      dependencies.store.save(credentials);
      return credentials.accessToken;
    }
  }
  throw new CliError("UNAUTHENTICATED", `the saved login expired; run \`appmana login\``);
};

/** What a command reports about a login it just stored; never the tokens themselves. */
export const credentialSummary = (credentials: StoredCredentials, path: string) => ({
  sub: credentials.sub, email: credentials.email,
  expiresAt: new Date(credentials.expiresAt).toISOString(),
  automaticRefresh: Boolean(credentials.refreshToken),
  refreshExpiresAt: credentials.refreshExpiresAt ? new Date(credentials.refreshExpiresAt).toISOString() : undefined,
  note: credentials.refreshToken
    ? "expiresAt is the access-token expiry. The CLI automatically refreshes it on use while the refresh token remains valid."
    : "No refresh token was issued; sign in again when the access token expires.",
  credentials: path,
});

export const deviceLogin = async (
  dependencies: SessionDependencies & { scope?: string; log?: (line: string) => void; sleep?: (ms: number) => Promise<void> },
): Promise<StoredCredentials> => {
  const log = dependencies.log ?? ((line) => console.error(line));
  const discovery = await discover(dependencies.config.issuer, dependencies.fetchImpl);
  const authorization = await startDeviceAuthorization({
    discovery, clientId: dependencies.config.clientId, scope: dependencies.scope ?? DEFAULT_DEVICE_SCOPE, fetchImpl: dependencies.fetchImpl,
  });
  log(`Open ${authorization.verification_uri_complete ?? authorization.verification_uri}`);
  log(`If prompted, enter ${authorization.user_code} at ${authorization.verification_uri}. Keep this command running until you approve AppMana CLI.`);
  const token = await pollDeviceToken({
    discovery, clientId: dependencies.config.clientId, authorization, fetchImpl: dependencies.fetchImpl,
    sleep: dependencies.sleep, now: dependencies.now,
  });
  const credentials = credentialsFromToken(dependencies.config, token, (dependencies.now ?? Date.now)());
  dependencies.store.save(credentials);
  return credentials;
};
