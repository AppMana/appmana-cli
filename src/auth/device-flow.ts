import { createHash, randomBytes } from "node:crypto";
import { CliError } from "../errors";

export const DEFAULT_DEVICE_SCOPE = "openid profile email appmana-website-api";

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export type Discovery = { device_authorization_endpoint: string; token_endpoint: string };

export type DeviceAuthorization = {
  device_code: string;
  user_code: string;
  verification_uri: string;
  verification_uri_complete?: string;
  expires_in: number;
  interval?: number;
  /** PKCE verifier this process generated; the token request must present it. */
  code_verifier?: string;
};

/** RFC 7636 S256 pair; Keycloak binds the device code to it, so only this process can redeem it. */
export const pkcePair = (random: () => Buffer = () => randomBytes(32)) => {
  const verifier = random().toString("base64url");
  return { verifier, challenge: createHash("sha256").update(verifier).digest("base64url") };
};

export type TokenResponse = {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  refresh_expires_in?: number;
  token_type?: string;
};

const form = (fields: Record<string, string>) => new URLSearchParams(fields).toString();
const FORM = { "content-type": "application/x-www-form-urlencoded", accept: "application/json" };

export const discover = async (issuer: string, fetchImpl: FetchLike = fetch): Promise<Discovery> => {
  const response = await fetchImpl(`${issuer.replace(/\/$/, "")}/.well-known/openid-configuration`, { headers: { accept: "application/json" } });
  if (!response.ok) throw new CliError("NETWORK", `issuer discovery failed (${response.status}) for ${issuer}`);
  const document = (await response.json()) as Partial<Discovery>;
  if (!document.device_authorization_endpoint || !document.token_endpoint) {
    throw new CliError("ERROR", `${issuer} does not advertise the device authorization grant`);
  }
  return { device_authorization_endpoint: document.device_authorization_endpoint, token_endpoint: document.token_endpoint };
};

export const startDeviceAuthorization = async (
  options: { discovery: Discovery; clientId: string; scope: string; fetchImpl?: FetchLike; pkce?: ReturnType<typeof pkcePair> },
): Promise<DeviceAuthorization> => {
  const pkce = options.pkce ?? pkcePair();
  const response = await (options.fetchImpl ?? fetch)(options.discovery.device_authorization_endpoint, {
    method: "POST", headers: FORM,
    body: form({ client_id: options.clientId, scope: options.scope, code_challenge: pkce.challenge, code_challenge_method: "S256" }),
  });
  if (!response.ok) throw new CliError("ERROR", `device authorization was refused (${response.status})`);
  return { ...((await response.json()) as DeviceAuthorization), code_verifier: pkce.verifier };
};

export type DeviceTokenAttempt = TokenResponse | "authorization_pending" | "slow_down";

/** One RFC 8628 token request: the token, a reason to keep waiting, or a terminal error. */
export const requestDeviceToken = async (
  options: { discovery: Discovery; clientId: string; authorization: DeviceAuthorization; fetchImpl?: FetchLike },
): Promise<DeviceTokenAttempt> => {
  const response = await (options.fetchImpl ?? fetch)(options.discovery.token_endpoint, {
    method: "POST", headers: FORM,
    body: form({
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      client_id: options.clientId,
      device_code: options.authorization.device_code,
      ...(options.authorization.code_verifier ? { code_verifier: options.authorization.code_verifier } : {}),
    }),
  });
  const payload = (await response.json()) as TokenResponse & { error?: string; error_description?: string };
  if (response.ok && payload.access_token) return payload;
  switch (payload.error) {
    case "authorization_pending":
    case "slow_down": return payload.error;
    case "expired_token": throw new CliError("UNAUTHENTICATED", "the login code expired before it was approved; run `appmana login` again");
    case "access_denied": throw new CliError("UNAUTHENTICATED", "the login was denied");
    default: throw new CliError("ERROR", `device token request failed: ${payload.error_description ?? payload.error ?? response.status}`);
  }
};

/**
 * RFC 8628 polling: wait `interval` seconds between attempts, back off on
 * `slow_down`, keep going on `authorization_pending`, and stop on anything
 * else.
 */
export const pollDeviceToken = async (
  options: {
    discovery: Discovery;
    clientId: string;
    authorization: DeviceAuthorization;
    fetchImpl?: FetchLike;
    sleep?: (ms: number) => Promise<void>;
    now?: () => number;
  },
): Promise<TokenResponse> => {
  const sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const now = options.now ?? Date.now;
  const deadline = now() + options.authorization.expires_in * 1000;
  let interval = Math.max(1, options.authorization.interval ?? 5);
  while (now() < deadline) {
    await sleep(interval * 1000);
    if (now() >= deadline) break;
    const attempt = await requestDeviceToken(options);
    if (attempt === "slow_down") interval += 5;
    else if (attempt !== "authorization_pending") return attempt;
  }
  throw new CliError("UNAUTHENTICATED", "the login code expired before it was approved; run `appmana login` again");
};

export const refreshAccessToken = async (
  options: { discovery: Discovery; clientId: string; refreshToken: string; fetchImpl?: FetchLike },
): Promise<TokenResponse | undefined> => {
  const response = await (options.fetchImpl ?? fetch)(options.discovery.token_endpoint, {
    method: "POST", headers: FORM,
    body: form({ grant_type: "refresh_token", client_id: options.clientId, refresh_token: options.refreshToken }),
  });
  if (!response.ok) {
    // Only an explicitly rejected grant means the user must sign in again.
    // Do not expose response bodies, which can contain sensitive diagnostics.
    const error = await response.json().catch(() => ({})) as { error?: string };
    if (response.status === 400 && error.error === "invalid_grant") return undefined;
    throw new CliError(response.status === 429 || response.status >= 500 ? "NETWORK" : "ERROR",
      `token refresh failed (HTTP ${response.status}); saved credentials were retained`);
  }
  const payload = (await response.json()) as TokenResponse;
  if (!payload.access_token || !Number.isFinite(payload.expires_in) || payload.expires_in <= 0) {
    throw new CliError("ERROR", "token refresh returned an invalid token response; saved credentials were retained");
  }
  return payload;
};
