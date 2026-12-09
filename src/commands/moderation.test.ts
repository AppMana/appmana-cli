import { DEFAULT_CONFIG } from "../config";
import { CliError } from "../errors";
import { runOperation } from "./manual";
import { accountAccess, accountModerationCommands, reportAccountAccess, requestAccountAccess } from "./moderation";
import { parseCommand, type CommandContext } from "./registry";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

const run = runOperation as jest.Mock;
const command = (verb: string) => accountModerationCommands.find((spec) => spec.verb === verb)!;
const jwt = (claims: Record<string, unknown>) => `e30.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.signature`;
const ISSUER = "https://login.appmana.com/realms/appmana#";

const context = (claims: Record<string, unknown> = { sub: "owner", email: "owner@appmana.com", email_verified: true }): CommandContext => ({
  config: { ...DEFAULT_CONFIG }, store: {} as any, env: { APPMANA_TOKEN: jwt(claims) }, global: {},
  documents: { accountClaims: { name: "accountClaims" } as any, accountClaim: { name: "accountClaim" } as any,
    requestAccountAccess: { name: "requestAccountAccess" } as any, decideAccountClaim: { name: "decideAccountClaim" } as any,
    kubernetesIdentity: { name: "kubernetesIdentity" } as any },
  log: () => {},
  sleep: async () => {},
  fetchImpl: jest.fn(async () => new Response(JSON.stringify({ data: { syncAccountEligibility: true } }), { status: 200 })),
});
const decision = (outcome: string, reason: string) => ({ outcome, reviewer: `${ISSUER}moderator`, reason, observedGeneration: 1 });
const claim = (sub: string, status: Record<string, unknown> = {}, email: string | null = `${sub}@example.com`) => ({
  metadata: { name: `user-${sub}`, namespace: "appmana-claims", uid: `uid-${sub}`, resourceVersion: "12", generation: 1, creationTimestamp: "2026-11-09T12:00:00Z" },
  spec: { principal: `${ISSUER}${sub}`, requester: email ? {} : null },
  status: { requester: email ? { email, emailVerified: true, accountCreatedAt: "2026-11-09T11:00:00Z" } : null, ...status },
});
const claims = () => [
  claim("audit-a"),
  claim("audit-b"),
  claim("grace", { namespaces: { control: "user-grace" }, moderation: { decisions: [decision("Approved", "Known customer")] } }),
  claim("mallory", { moderation: { decisions: [decision("Rejected", "Disposable address")] } }),
  claim("founder", { namespaces: { control: "user-founder" }, conditions: [{ type: "Approved", status: "True", reason: "ProvisionedBeforeModeration", message: "Workspace was provisioned before account moderation" }] }, null),
];
const identity = { status: { userInfo: { username: `${ISSUER}owner` } } };
const operations = () => run.mock.calls.map((call) => [call[1].name, call[2]]);
const invoke = (verb: string, ctx: CommandContext, args: string[]) => command(verb).run(ctx, parseCommand(command(verb), args));

beforeEach(() => run.mockReset());

describe("account moderation", () => {
  it("lists the accounts awaiting a decision by default, oldest first", async () => {
    run.mockResolvedValueOnce({ items: claims() });
    const ctx = context();
    expect(await invoke("list", ctx, [])).toEqual([
      { account: "user-audit-a", email: "audit-a@example.com", emailVerified: true, registered: "2026-11-09T11:00:00Z", subject: "audit-a", state: "Pending", requested: "2026-11-09T12:00:00Z", reason: undefined, decisions: 0 },
      { account: "user-audit-b", email: "audit-b@example.com", emailVerified: true, registered: "2026-11-09T11:00:00Z", subject: "audit-b", state: "Pending", requested: "2026-11-09T12:00:00Z", reason: undefined, decisions: 0 },
    ]);
    expect(operations()).toEqual([["accountClaims", { cluster: "appmana-cluster-03" }]]);
  });

  it("filters by state and shows why", async () => {
    run.mockResolvedValue({ items: claims() });
    expect(await invoke("list", context(), ["--state", "approved"])).toMatchObject([
      { account: "user-grace", state: "Approved", reason: "Known customer", decisions: 1 },
      { account: "user-founder", email: undefined, emailVerified: undefined, state: "Approved", reason: "Workspace was provisioned before account moderation", decisions: 0 },
    ]);
    expect(await invoke("list", context(), ["--state", "rejected"])).toMatchObject([{ account: "user-mallory", reason: "Disposable address" }]);
    expect(await invoke("list", context(), ["--state", "all"])).toHaveLength(5);
    await expect(invoke("list", context(), ["--state", "banned"])).rejects.toMatchObject({ code: "USAGE" });
  });

  it("approves by email as the logged-in moderator, appending to the history with concurrency preconditions", async () => {
    run.mockResolvedValueOnce({ items: claims() }).mockResolvedValueOnce(identity)
      .mockResolvedValueOnce(claim("audit-a", { moderation: { decisions: [decision("Approved", "Audit account")] } }));
    expect(await invoke("approve", context(), ["audit-a@example.com", "--reason", "Audit account"])).toMatchObject({ account: "user-audit-a", state: "Approved", reason: "Audit account" });
    expect(operations()).toEqual([
      ["accountClaims", { cluster: "appmana-cluster-03" }],
      ["kubernetesIdentity", { cluster: "appmana-cluster-03" }],
      ["decideAccountClaim", { cluster: "appmana-cluster-03", namespace: "appmana-claims", name: "user-audit-a", input: {
        metadata: { uid: "uid-audit-a", resourceVersion: "12" },
        status: { moderation: { decisions: [{ outcome: "Approved", reviewer: `${ISSUER}owner`, reason: "Audit account", observedGeneration: 1 }] } },
      } }],
    ]);
  });

  it.each(["grace", "user-grace"])("revokes %s by subject or claim name and keeps the earlier decisions", async (account) => {
    run.mockResolvedValueOnce({ items: claims() }).mockResolvedValueOnce(identity).mockResolvedValueOnce(claim("grace"));
    await invoke("revoke", context(), [account, "--reason", "Abuse"]);
    expect(run.mock.calls[2][2].input.status.moderation.decisions).toEqual([
      decision("Approved", "Known customer"), { outcome: "Revoked", reviewer: `${ISSUER}owner`, reason: "Abuse", observedGeneration: 1 }]);
  });

  it("requires a reason to reject or revoke and gives approval a default one", async () => {
    await expect(invoke("reject", context(), ["audit-a"])).rejects.toMatchObject({ code: "USAGE" });
    await expect(invoke("revoke", context(), ["grace"])).rejects.toMatchObject({ code: "USAGE" });
    expect(run).not.toHaveBeenCalled();
    run.mockResolvedValueOnce({ items: claims() }).mockResolvedValueOnce(identity).mockResolvedValueOnce(claim("audit-b"));
    await invoke("approve", context(), ["audit-b"]);
    expect(run.mock.calls[2][2].input.status.moderation.decisions[0].reason).toBe("Approved");
  });

  it("refuses an account that does not exist or an email that names several", async () => {
    run.mockResolvedValue({ items: [...claims(), claim("audit-c", {}, "audit-a@example.com")] });
    await expect(invoke("approve", context(), ["nobody@example.com"])).rejects.toMatchObject({ code: "USAGE", message: expect.stringContaining("no account nobody@example.com") });
    await expect(invoke("approve", context(), ["audit-a@example.com"])).rejects.toThrow(/2 accounts.*user-audit-a, user-audit-c/);
    expect(run.mock.calls.every((call) => call[1].name === "accountClaims")).toBe(true);
  });

  it("passes on Kubernetes' refusal of a caller without the approve verb", async () => {
    run.mockResolvedValueOnce({ items: claims() }).mockResolvedValueOnce(identity)
      .mockRejectedValueOnce(new CliError("FORBIDDEN", "Account decisions require moderator permission, the authenticated reviewer and current generation"));
    await expect(invoke("approve", context(), ["audit-a"])).rejects.toMatchObject({ code: "FORBIDDEN", message: expect.stringContaining("moderator permission") });
  });
});

describe("an account's own access", () => {
  const graphqlAccess = (payload: unknown, mutation = false) =>
    jest.fn(async () =>
      new Response(
        JSON.stringify({ data: mutation ? { requestAccountAccess: payload } : { accountAccess: payload } }),
        { status: 200 },
      ),
    );
  const graphqlError = (code: string, message: string) =>
    jest.fn(async () => new Response(JSON.stringify({ errors: [{ message, extensions: { code } }] }), { status: 200 }));
  const own = (fetchImpl: jest.Mock) => ({ ...context(), fetchImpl: fetchImpl as any });

  it("reads the state from the website GraphQL endpoint with the caller's token and never through Kubernetes", async () => {
    const fetchImpl = graphqlAccess({ account: "user-owner", state: "rejected", reason: "Disposable address" });
    expect(await accountAccess(own(fetchImpl))).toEqual({ account: "user-owner", state: "Rejected", reason: "Disposable address" });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://appmana.com/graphql");
    expect(init.method).toBe("POST");
    expect(JSON.parse(String(init.body)).query).toContain("query AccountAccess");
    expect((init.headers as Record<string, string>).authorization).toMatch(/^Bearer e30\./);
    expect(run).not.toHaveBeenCalled();
  });

  it("files the request with RequestAccountAccess mutation and reports each state the website knows", async () => {
    const fetchImpl = graphqlAccess({ account: "user-owner", state: "pending" }, true);
    expect(await requestAccountAccess(own(fetchImpl))).toEqual({ account: "user-owner", state: "Pending", reason: "A moderator has not reviewed this account yet" });
    expect(JSON.parse(String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body)).query).toContain("mutation RequestAccountAccess");
    expect(await accountAccess(own(graphqlAccess({ account: "user-owner", state: "ready" })))).toEqual({ account: "user-owner", state: "Approved", workspace: "ready" });
    expect(await accountAccess(own(graphqlAccess({ account: "user-owner", state: "none" })))).toMatchObject({ state: "NotRequested" });
    expect(await requestAccountAccess(own(graphqlAccess({ account: "user-owner", state: "unverified" }, true)))).toMatchObject({ state: "Unverified", reason: expect.stringContaining("Verify") });
    expect(await accountAccess(own(graphqlAccess({ account: "user-owner", state: "revoked", reason: "Abuse" })))).toEqual({ account: "user-owner", state: "Revoked", reason: "Abuse" });
  });

  it("turns the website's refusals into the CLI's errors", async () => {
    await expect(accountAccess(own(graphqlError("UNAUTHENTICATED", "Authentication required")))).rejects.toMatchObject({ code: "UNAUTHENTICATED" });
    await expect(accountAccess(own(graphqlError("SERVICE_UNAVAILABLE", "Workspace access is unavailable")))).rejects.toMatchObject({ code: "ERROR", message: expect.stringContaining("unavailable") });
    await expect(accountAccess(own(graphqlAccess({ account: "user-owner", state: "frozen" })))).rejects.toThrow("update the CLI");
    await expect(accountAccess(own(jest.fn(async () => { throw new Error("getaddrinfo ENOTFOUND"); })))).rejects.toMatchObject({ code: "NETWORK" });
  });

  it("whoami --remote reports the state beside the Kubernetes identity and survives a failed lookup", async () => {
    const { manualCommands } = jest.requireActual("./manual") as typeof import("./manual");
    const whoami = manualCommands.find((spec) => spec.noun === "whoami")!;
    const fetchImpl = jest.fn(async (_url: string, init?: RequestInit) => {
      const parsed = JSON.parse(String(init?.body ?? "{}"));
      return parsed.query.includes("query AccountAccess")
        ? new Response(JSON.stringify({ data: { accountAccess: { account: "user-owner", state: "pending" } } }), { status: 200 })
        : new Response(JSON.stringify({ data: { createAuthenticationV1SelfSubjectReview: identity } }), { status: 200 });
    });
    const result = await whoami.run({ ...context(), fetchImpl: fetchImpl as any }, parseCommand(whoami, ["--remote"]));
    expect(result).toMatchObject({ sub: "owner", kubernetes: identity.status.userInfo, account: { account: "user-owner", state: "Pending" } });
    expect(await reportAccountAccess(own(graphqlError("SERVICE_UNAVAILABLE", "Workspace access is unavailable")), { request: false })).toEqual({ state: "Unknown", reason: expect.stringContaining("unavailable") });
  });
});

test('sync-access retries the current decision without writing another Kubernetes decision', async () => {
  run.mockResolvedValue({ items: claims() });
  const ctx = context();
  await invoke('sync-access', ctx, ['grace']);
  expect(operations().map(([name]) => name)).toEqual(['accountClaims']);
  expect(ctx.fetchImpl).toHaveBeenCalledWith('https://appmana.com/graphql', expect.objectContaining({
    method: 'POST',
  }));
  expect(JSON.parse((ctx.fetchImpl as any).mock.calls[0][1].body)).toMatchObject({
    variables: { subject: 'grace' },
  });
});

test('sync-access reports an incomplete decision on issuer refusal', async () => {
  run.mockResolvedValue({ items: claims() });
  const ctx = context();
  ctx.fetchImpl = jest.fn(async () =>
    new Response(JSON.stringify({ errors: [{ message: 'Forbidden', extensions: { code: 'FORBIDDEN' } }] }), { status: 200 }),
  );
  await expect(invoke('sync-access', ctx, ['grace'])).rejects.toThrow('Decision recorded, but access was not updated');
});
