import { discover, pkcePair, pollDeviceToken, refreshAccessToken, startDeviceAuthorization } from "./device-flow";

const json = (status: number, body: unknown) =>
  ({ ok: status < 400, status, json: async () => body }) as unknown as Response;

const discovery = { device_authorization_endpoint: "https://login.example/device", token_endpoint: "https://login.example/token" };
const authorization = { device_code: "dc", user_code: "ABCD-EFGH", verification_uri: "https://login.example/device", expires_in: 60, interval: 5 };

describe("device authorization grant", () => {
  it("discovers the endpoints and refuses issuers without the device grant", async () => {
    const fetchImpl = jest.fn(async (_url: string) => json(200, { ...discovery }));
    await expect(discover("https://login.example/realms/appmana/", fetchImpl)).resolves.toEqual(discovery);
    expect(fetchImpl.mock.calls[0][0]).toBe("https://login.example/realms/appmana/.well-known/openid-configuration");
    fetchImpl.mockResolvedValueOnce(json(200, { token_endpoint: "x" }));
    await expect(discover("https://login.example/realms/appmana", fetchImpl)).rejects.toThrow(/device authorization grant/);
  });

  it("starts the flow as the public client with the requested scope", async () => {
    const fetchImpl = jest.fn(async () => json(200, authorization));
    const pkce = pkcePair(() => Buffer.alloc(32, 7));
    await expect(startDeviceAuthorization({ discovery, clientId: "appmana-cli", scope: "openid profile email", fetchImpl, pkce }))
      .resolves.toEqual({ ...authorization, code_verifier: pkce.verifier });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(discovery.device_authorization_endpoint);
    expect(String(init.body)).toBe(`client_id=appmana-cli&scope=openid+profile+email&code_challenge=${pkce.challenge}&code_challenge_method=S256`);
    expect(pkce.challenge).toMatch(/^[A-Za-z0-9_-]{43}$/);
  });

  it("polls at the server interval, backs off on slow_down, and returns the token", async () => {
    const responses = [
      json(400, { error: "authorization_pending" }),
      json(400, { error: "slow_down" }),
      json(400, { error: "authorization_pending" }),
      json(200, { access_token: "at", refresh_token: "rt", expires_in: 300 }),
    ];
    const fetchImpl = jest.fn(async () => responses.shift()!);
    const sleeps: number[] = [];
    const token = await pollDeviceToken({ discovery, clientId: "appmana-cli", authorization: { ...authorization, code_verifier: "v" }, fetchImpl, sleep: async (ms) => { sleeps.push(ms); } });
    expect(token.access_token).toBe("at");
    expect(sleeps).toEqual([5000, 5000, 10000, 10000]);
    const body = String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body);
    expect(body).toContain("grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Adevice_code");
    expect(body).toContain("code_verifier=v");
  });

  it.each([
    ["expired_token", /expired/],
    ["access_denied", /denied/],
    ["invalid_grant", /device token request failed/],
  ])("stops on %s", async (error, message) => {
    const fetchImpl = jest.fn(async () => json(400, { error }));
    await expect(pollDeviceToken({ discovery, clientId: "appmana-cli", authorization, fetchImpl, sleep: async () => {} })).rejects.toThrow(message);
  });

  it("gives up when the code expires without an answer", async () => {
    let time = 0;
    const fetchImpl = jest.fn(async () => json(400, { error: "authorization_pending" }));
    await expect(pollDeviceToken({
      discovery, clientId: "appmana-cli", authorization: { ...authorization, expires_in: 12 }, fetchImpl,
      sleep: async (ms) => { time += ms; }, now: () => time,
    })).rejects.toThrow(/expired/);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it.each([429, 500, 503])("reports HTTP %s as retryable without exposing response contents", async (status) => {
    const fetchImpl = jest.fn(async () => json(status, { error_description: "sensitive" }));
    await expect(refreshAccessToken({ discovery, clientId: "appmana-cli", refreshToken: "rt", fetchImpl }))
      .rejects.toMatchObject({ code: "NETWORK", message: `token refresh failed (HTTP ${status}); saved credentials were retained` });
  });

  it("rejects malformed refresh success instead of saving it", async () => {
    const fetchImpl = jest.fn(async () => json(200, { access_token: "new" }));
    await expect(refreshAccessToken({ discovery, clientId: "appmana-cli", refreshToken: "rt", fetchImpl })).rejects.toThrow(/invalid token response/);
  });

  it("refreshes with the public client and reports a rejected grant as undefined", async () => {
    const fetchImpl = jest.fn(async () => json(200, { access_token: "new", expires_in: 300 }));
    await expect(refreshAccessToken({ discovery, clientId: "appmana-cli", refreshToken: "rt", fetchImpl })).resolves.toMatchObject({ access_token: "new" });
    expect(String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body)).toBe("grant_type=refresh_token&client_id=appmana-cli&refresh_token=rt");
    fetchImpl.mockResolvedValueOnce(json(400, { error: "invalid_grant" }));
    await expect(refreshAccessToken({ discovery, clientId: "appmana-cli", refreshToken: "rt", fetchImpl })).resolves.toBeUndefined();
  });
});
