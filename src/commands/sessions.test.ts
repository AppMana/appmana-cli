import { buildUnifiedSessionLogQuery, sessionCommands } from "./sessions";
import { CommandRegistry, parseCommand } from "./registry";

test("builds unified Loki log queries for WebGL and Streaming sessions", () => {
  const startMicros = Date.parse("2026-12-01T10:00:00.000Z") * 1000;
  const webgl = buildUnifiedSessionLogQuery("user-1", "games-example", {
    sessionId: "webgl-abc",
    mode: "WebGL",
    startMicros,
    durationMicros: 10_000_000,
  });
  expect(webgl.query).toBe('{namespace="user-1",project="games-example",source="webgl"} | session_id="webgl-abc"');

  const streaming = buildUnifiedSessionLogQuery("user-1", "games-example", {
    sessionId: "stream-1",
    mode: "Streaming",
    startMicros,
    durationMicros: 10_000_000,
    runtime: { pod: "games-example-unity-xyz", namespace: "user-1-runtime" },
  });
  expect(streaming.query).toBe('{namespace="user-1-runtime",pod="games-example-unity-xyz",container="unity"}');
});

test("sessions logs, list, and agent-instructions query /graphql and filter Unity errors", async () => {
  const registry = new CommandRegistry().add(...sessionCommands);
  const logsSpec = registry.get("sessions", "logs")!;
  const listSpec = registry.get("sessions", "list")!;
  const instructionsSpec = registry.get("sessions", "agent-instructions")!;

  const calls: Array<{ url: string; query: string; variables: any }> = [];
  const fetchImpl = async (url: string, init?: RequestInit) => {
    const parsed = JSON.parse(String(init?.body ?? "{}"));
    calls.push({ url, query: parsed.query, variables: parsed.variables });
    if (parsed.query.includes("query ProjectSessionDetail")) {
      return new Response(
        JSON.stringify({
          data: {
            projectSessionDetail: {
              status: "ready",
              sessionId: "webgl-abc",
              mode: "WebGL",
              startMicros: Date.parse("2026-12-01T10:00:00.000Z") * 1000,
              durationMicros: 10_000_000,
            },
          },
        }),
        { status: 200 },
      );
    }
    if (parsed.query.includes("query LogWindow")) {
      return new Response(
        JSON.stringify({
          data: {
            logWindow: {
              entries: [
                { timestamp: "1", line: "Unity initialized cleanly" },
                { timestamp: "2", line: "NullReferenceException: Object reference not set" },
              ],
            },
          },
        }),
        { status: 200 },
      );
    }
    if (parsed.query.includes("query ProjectSessions")) {
      return new Response(
        JSON.stringify({
          data: {
            projectSessions: {
              sessions: [
                { sessionId: "s1", traceId: "t1", startedAt: "2026-12-01T10:00:00Z", mode: "WebGL", outcome: "ok", failed: false, durationSeconds: 12 },
                { sessionId: "s2", traceId: "t2", startedAt: "2026-12-01T10:05:00Z", mode: "Streaming", outcome: "error", failed: true, durationSeconds: 4 },
              ],
            },
          },
        }),
        { status: 200 },
      );
    }
    if (parsed.query.includes("query RecordingAgentInstructions")) {
      return new Response(
        JSON.stringify({
          data: {
            recordingAgentInstructions: "# AppMana Session Input Trace",
          },
        }),
        { status: 200 },
      );
    }
    throw new Error(`Unexpected GraphQL operation: ${parsed.query}`);
  };

  const ctx = {
    config: {
      endpoint: "https://appmana.com/graphql",
      issuer: "https://login.appmana.com/realms/appmana",
      clientId: "cli",
      cluster: "appmana-cluster-03",
      namespace: "user-1",
      output: "json" as const,
    },
    store: { path: "/tmp/none", load: () => undefined, save: () => {}, clear: () => {} } as any,
    env: { APPMANA_TOKEN: "test-token" },
    fetchImpl: fetchImpl as any,
    sleep: async () => {},
    global: {},
    documents: {},
    log: () => {},
  };

  const result = (await logsSpec.run(ctx, parseCommand(logsSpec, ["games-example", "webgl-abc", "--errors-only"]))) as any;
  expect(calls.slice(0, 2).map((c) => c.url)).toEqual(["https://appmana.com/graphql", "https://appmana.com/graphql"]);
  expect(result.count).toBe(1);
  expect(result.entries[0].line).toContain("NullReferenceException");

  const listed = (await listSpec.run(ctx, parseCommand(listSpec, ["games-example", "--errors-only"]))) as any;
  expect(listed.count).toBe(1);
  expect(listed.sessions[0].sessionId).toBe("s2");

  const instructions = (await instructionsSpec.run(
    ctx,
    parseCommand(instructionsSpec, ["11111111-2222-3333-4444-555555555555"]),
  )) as any;
  expect(instructions).toEqual({
    recordingId: "11111111-2222-3333-4444-555555555555",
    instructions: "# AppMana Session Input Trace",
  });
});
