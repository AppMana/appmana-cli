import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFAULT_CONFIG } from "../config";
import { credentialsFromToken, decodeClaims, deviceLogin, getAccessToken, personalNamespace } from "./session";
import { TokenStore } from "./token-store";

const jwt = (claims: Record<string, unknown>) =>
  `${Buffer.from('{"alg":"RS256"}').toString("base64url")}.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.sig`;
const json = (status: number, body: unknown) => ({ ok: status < 400, status, json: async () => body }) as unknown as Response;
const discovery = { device_authorization_endpoint: "https://login.example/device", token_endpoint: "https://login.example/token" };
const config = { ...DEFAULT_CONFIG, issuer: "https://login.example/realms/appmana" };

describe("CLI session", () => {
  const directory = mkdtempSync(join(tmpdir(), "appmana-session-"));
  const store = () => new TokenStore(join(directory, `${Math.random()}.json`), "linux");

  it("reads claims without verifying and shapes stored credentials from a token response", () => {
    const token = jwt({ sub: "user-1", email: "dev@example.com", azp: "appmana-cli", aud: "serverclient", exp: 100 });
    expect(decodeClaims(token)).toMatchObject({ sub: "user-1", azp: "appmana-cli" });
    expect(decodeClaims("garbage")).toEqual({});
    const credentials = credentialsFromToken(config, { access_token: token, refresh_token: "rt", expires_in: 300, refresh_expires_in: 1800 }, 1_000_000);
    expect(credentials).toEqual({
      issuer: config.issuer, clientId: "appmana-cli", sub: "user-1", email: "dev@example.com",
      accessToken: token, refreshToken: "rt", expiresAt: 1_300_000, refreshExpiresAt: 2_800_000,
    });
  });

  it("prefers APPMANA_TOKEN, then a fresh stored token", async () => {
    const s = store();
    await expect(getAccessToken({ config, store: s, env: { APPMANA_TOKEN: "ci-token" } })).resolves.toBe("ci-token");
    await expect(getAccessToken({ config, store: s, env: {} })).rejects.toThrow(/appmana login/);
    s.save(credentialsFromToken(config, { access_token: jwt({ sub: "u" }), expires_in: 300 }, 0));
    await expect(getAccessToken({ config, store: s, env: {}, now: () => 100_000 })).resolves.toBe(jwt({ sub: "u" }));
  });

  it("derives the personal namespace from the token in hand", () => {
    const s = store();
    expect(personalNamespace({ config, store: s, env: {} })).toBeUndefined();
    expect(personalNamespace({ config, store: s, env: { APPMANA_TOKEN: jwt({ sub: "3e36" }) } })).toBe("user-3e36");
    s.save(credentialsFromToken(config, { access_token: jwt({ sub: "abcd" }), expires_in: 300 }, 0));
    expect(personalNamespace({ config, store: s, env: {} })).toBe("user-abcd");
  });

  it("refreshes a token that is about to expire and saves the result", async () => {
    const s = store();
    s.save(credentialsFromToken(config, { access_token: jwt({ sub: "u" }), refresh_token: "rt", expires_in: 300, refresh_expires_in: 3600 }, 0));
    const fetchImpl = jest.fn(async (url: string) => url.endsWith("openid-configuration")
      ? json(200, discovery)
      : json(200, { access_token: jwt({ sub: "u", fresh: true }), refresh_token: "rt2", expires_in: 300 }));
    await expect(getAccessToken({ config, store: s, env: {}, fetchImpl, now: () => 250_000 })).resolves.toBe(jwt({ sub: "u", fresh: true }));
    expect(s.load()).toMatchObject({ refreshToken: "rt2", expiresAt: 550_000 });
  });

  it("keeps a non-rotated refresh token across multiple access-token expirations", async () => {
    const s = store();
    s.save(credentialsFromToken(config, { access_token: jwt({ sub: "u" }), refresh_token: "rt", expires_in: 300, refresh_expires_in: 3600 }, 0));
    const fetchImpl = jest.fn(async (url: string) => url.endsWith("openid-configuration")
      ? json(200, discovery) : json(200, { access_token: "fresh", expires_in: 300 }));
    for (const time of [400_000, 800_000]) {
      await expect(getAccessToken({ config, store: s, env: {}, fetchImpl, now: () => time })).resolves.toBe("fresh");
      expect(s.load()).toMatchObject({ refreshToken: "rt", refreshExpiresAt: 3_600_000, expiresAt: time + 300_000 });
    }
    expect(fetchImpl).toHaveBeenCalledTimes(4);
  });

  it("does not erase credentials or demand login on a temporary refresh failure", async () => {
    const s = store();
    const original = credentialsFromToken(config, { access_token: "old", refresh_token: "rt", expires_in: 300 }, 0);
    s.save(original);
    const fetchImpl = jest.fn(async (url: string) => url.endsWith("openid-configuration")
      ? json(200, discovery) : json(503, { error_description: "sensitive diagnostics" }));
    await expect(getAccessToken({ config, store: s, env: {}, fetchImpl, now: () => 400_000 }))
      .rejects.toMatchObject({ code: "NETWORK", message: "token refresh failed (HTTP 503); saved credentials were retained" });
    expect(s.load()).toEqual(original);
  });

  it("does not attempt an expired refresh token", async () => {
    const s = store();
    s.save(credentialsFromToken(config, { access_token: "old", refresh_token: "rt", expires_in: 300, refresh_expires_in: 600 }, 0));
    const fetchImpl = jest.fn();
    await expect(getAccessToken({ config, store: s, env: {}, fetchImpl, now: () => 700_000 })).rejects.toThrow(/appmana login/);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("asks for a login when the refresh fails or the stored login belongs to another issuer", async () => {
    const s = store();
    s.save(credentialsFromToken(config, { access_token: jwt({ sub: "u" }), refresh_token: "rt", expires_in: 1 }, 0));
    const fetchImpl = jest.fn(async (url: string) => url.endsWith("openid-configuration") ? json(200, discovery) : json(400, { error: "invalid_grant" }));
    await expect(getAccessToken({ config, store: s, env: {}, fetchImpl, now: () => 5_000_000 })).rejects.toThrow(/expired; run `appmana login`/);
    await expect(getAccessToken({ config: { ...config, issuer: "https://other.example/realms/x" }, store: s, env: {} })).rejects.toThrow(/appmana login/);
  });

  it("logs in through the device grant and stores the credentials", async () => {
    const s = store();
    const token = jwt({ sub: "user-1", email: "dev@example.com" });
    const responses: Response[] = [json(200, discovery), json(200, { device_code: "dc", user_code: "CODE", verification_uri: "https://login.example/device", verification_uri_complete: "https://login.example/device?user_code=CODE", expires_in: 60, interval: 1 }), json(200, { access_token: token, refresh_token: "rt", expires_in: 300 })];
    const fetchImpl = jest.fn(async () => responses.shift()!);
    const lines: string[] = [];
    const credentials = await deviceLogin({ config, store: s, env: {}, fetchImpl, log: (line) => lines.push(line), sleep: async () => {}, now: () => 0 });
    expect(credentials).toMatchObject({ sub: "user-1", email: "dev@example.com", accessToken: token, refreshToken: "rt", expiresAt: 300_000 });
    expect(lines[0]).toContain("https://login.example/device?user_code=CODE");
    expect(fetchImpl).toHaveBeenNthCalledWith(2, discovery.device_authorization_endpoint, expect.objectContaining({ body: expect.stringContaining("scope=openid+profile+email+appmana-website-api") }));
    expect(lines[1]).toContain("CODE");
    expect(s.load()?.accessToken).toBe(token);
  });
});
