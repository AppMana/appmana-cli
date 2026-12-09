import { parse } from "graphql";
import { execute, rootField } from "./executor";

const document = parse("query Ping($cluster: String!) { ping(cluster: $cluster) }");
const json = (status: number, body: unknown) => ({ ok: status < 400, status, json: async () => body }) as unknown as Response;
const options = (fetchImpl: jest.Mock, extra: Record<string, unknown> = {}) =>
  ({ endpoint: "https://appmana.com/graphql", token: "cli-token", fetchImpl, sleep: async () => {}, ...extra }) as any;

describe("GraphQL executor", () => {
  it("posts the printed document with the bearer token and never an Origin", async () => {
    const fetchImpl = jest.fn(async () => json(200, { data: { ping: "pong" } }));
    await expect(execute(document, { cluster: "c" }, options(fetchImpl, { admin: true }))).resolves.toEqual({ ping: "pong" });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://appmana.com/graphql");
    expect(init.headers).toEqual({
      "content-type": "application/json", accept: "application/json", authorization: "Bearer cli-token", "user-agent": "appmana-cli", admin: "true",
    });
    expect(JSON.parse(String(init.body))).toEqual({ query: expect.stringContaining("query Ping"), variables: { cluster: "c" } });
  });

  it("waits out the website's schema rebuild", async () => {
    const responses = [json(503, { error: "schema not ready" }), json(503, { error: "schema not ready" }), json(200, { data: { ping: "pong" } })];
    const fetchImpl = jest.fn(async () => responses.shift()!);
    await expect(execute(document, {}, options(fetchImpl))).resolves.toEqual({ ping: "pong" });
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it("does not replay a mutation after an ambiguous HTTP 503", async () => {
    const mutation = parse("mutation Publish { publish }");
    const fetchImpl = jest.fn(async () => json(503, { error: "unavailable" }));
    await expect(execute(mutation, {}, options(fetchImpl))).rejects.toMatchObject({ code: "NETWORK" });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it.each([
    [401, {}, 3, /appmana login/],
    [403, {}, 4, /refused/],
    [200, { errors: [{ message: "nope", extensions: { code: "FORBIDDEN" } }] }, 4, /nope/],
    [200, { errors: [{ message: "bad", extensions: { code: "BAD_USER_INPUT" } }] }, 2, /bad/],
    [200, { errors: [{ message: "expired", extensions: { code: "UNAUTHENTICATED" } }] }, 3, /expired/],
    [200, { errors: [{ message: "boom" }] }, 1, /boom/],
    [
      200,
      {
        errors: [{
          message: "Upstream HTTP Error: 422, Could not invoke operation POST /apis/build.appmana.com/v1alpha1/namespaces/{args.namespace}/projectsettingssyncs",
          extensions: {
            code: "DOWNSTREAM_SERVICE_ERROR",
            response: {
              status: 422,
              body: {
                kind: "Status",
                status: "Failure",
                reason: "Invalid",
                code: 422,
                message: 'ProjectSettingsSync.build.appmana.com "games-example" is invalid: Denied by policy',
              },
            },
          },
        }],
      },
      2,
      /ProjectSettingsSync\.build\.appmana\.com "games-example" is invalid: Denied by policy/,
    ],
    [
      200,
      {
        errors: [{
          message: "Upstream HTTP Error: 403, Could not invoke operation POST /apis/build.appmana.com/v1alpha1/namespaces/{args.namespace}/projectsettingssyncs",
          extensions: {
            code: "DOWNSTREAM_SERVICE_ERROR",
            response: {
              status: 403,
              body: {
                kind: "Status",
                status: "Failure",
                reason: "Forbidden",
                code: 403,
                message: "Git settings enrollment requires workspace administration",
              },
            },
          },
        }],
      },
      4,
      /Git settings enrollment requires workspace administration/,
    ],
    [500, { error: "x" }, 6, /answered 500/],
  ])("maps HTTP %i with %j to exit code %i", async (status, body, exitCode, message) => {
    const fetchImpl = jest.fn(async () => json(status, body));
    await expect(execute(document, {}, options(fetchImpl))).rejects.toMatchObject({ exitCode, message: expect.stringMatching(message) });
  });

  it("reports unreachable endpoints as network failures", async () => {
    const fetchImpl = jest.fn(async () => { throw new TypeError("fetch failed"); });
    await expect(execute(document, {}, options(fetchImpl))).rejects.toMatchObject({ exitCode: 6 });
  });

  it("unwraps a single root field", () => {
    expect(rootField({ listBuildProjects: { items: [] } })).toEqual({ items: [] });
    expect(rootField({ a: 1, b: 2 })).toEqual({ a: 1, b: 2 });
    expect(rootField(null)).toBeNull();
  });
});
