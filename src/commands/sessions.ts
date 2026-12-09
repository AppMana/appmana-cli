import { writeFileSync } from "node:fs";
import { parse } from "graphql";
import { getAccessToken } from "../auth/session";
import { execute } from "../client/executor";
import { CliError, usageError } from "../errors";
import { parseTarget } from "../target";
import type { CommandContext, CommandSpec } from "./registry";

const ERROR_LOG_PATTERN = /(exception|error\b|assert|crash|fatal|nullreference|missingreference|stacktrace|unhandled|failed)/i;

const PROJECT_SESSIONS_QUERY = parse(`
  query ProjectSessions(
    $namespace: String!
    $project: String!
    $cluster: String!
    $artifactId: String
    $start: String!
    $end: String!
    $step: String!
    $scope: String
  ) {
    projectSessions(
      namespace: $namespace
      project: $project
      cluster: $cluster
      artifactId: $artifactId
      start: $start
      end: $end
      step: $step
      scope: $scope
    )
  }
`);

const PROJECT_SESSION_DETAIL_QUERY = parse(`
  query ProjectSessionDetail($namespace: String!, $project: String!, $sessionId: String!) {
    projectSessionDetail(namespace: $namespace, project: $project, sessionId: $sessionId)
  }
`);

const LOG_WINDOW_QUERY = parse(`
  query LogWindow($input: JSON!) {
    logWindow(input: $input)
  }
`);

const RECORDING_AGENT_INSTRUCTIONS_QUERY = parse(`
  query RecordingAgentInstructions($id: String!) {
    recordingAgentInstructions(id: $id)
  }
`);

function websiteOrigin(context: CommandContext): string {
  const endpoint = context.global.endpoint ?? context.config.endpoint;
  return new URL(endpoint).origin;
}

function graphqlEndpoint(context: CommandContext): string {
  return new URL("/graphql", context.global.endpoint ?? context.config.endpoint).toString();
}

async function runGraphql<R, V>(context: CommandContext, document: ReturnType<typeof parse>, variables: V): Promise<R> {
  const token = await getAccessToken({
    config: context.config,
    store: context.store,
    env: context.env,
    fetchImpl: context.fetchImpl,
  });
  return execute<R, V>(document, variables, {
    endpoint: graphqlEndpoint(context),
    token,
    fetchImpl: context.fetchImpl,
    sleep: context.sleep,
  });
}

async function authedFetch(
  context: CommandContext,
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const token = await getAccessToken({
    config: context.config,
    store: context.store,
    env: context.env,
    fetchImpl: context.fetchImpl,
  });
  const fetcher = (context.fetchImpl ?? fetch) as typeof fetch;
  const url = `${websiteOrigin(context)}${path}`;
  const response = await fetcher(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new CliError(
      response.status === 401 ? "UNAUTHENTICATED" : response.status === 403 ? "FORBIDDEN" : "ERROR",
      `HTTP ${response.status} from ${path}${body ? `: ${body.slice(0, 200)}` : ""}`,
    );
  }
  return response;
}

function parseSinceMs(input: string): number {
  const match = /^(\d+)\s*(m|h|d)$/i.exec(input.trim());
  if (!match) throw usageError(`--since must look like 1h, 24h, or 7d (got ${input})`);
  const n = Number(match[1]);
  const unit = match[2].toLowerCase();
  return n * (unit === "m" ? 60_000 : unit === "h" ? 3_600_000 : 86_400_000);
}

export function buildUnifiedSessionLogQuery(namespace: string, project: string, detail: any): {
  query: string;
  start: string;
  end: string;
} {
  const startMs = Math.max(0, Math.floor((detail.startMicros ?? 0) / 1000) - 5_000);
  const endMs = Math.floor(((detail.startMicros ?? 0) + (detail.durationMicros ?? 60_000_000)) / 1000) + 120_000;
  const start = new Date(startMs).toISOString();
  const end = new Date(Math.max(startMs + 1000, endMs)).toISOString();
  if (detail.mode === "WebGL") {
    return {
      query: `{namespace=${JSON.stringify(namespace)},project=${JSON.stringify(project)},source="webgl"} | session_id=${JSON.stringify(detail.sessionId)}`,
      start,
      end,
    };
  }
  if (detail.runtime?.pod) {
    const runtimeNs = detail.runtime.namespace || `${namespace}-runtime`;
    return {
      query: `{namespace=${JSON.stringify(runtimeNs)},pod=${JSON.stringify(detail.runtime.pod)},container="unity"}`,
      start,
      end,
    };
  }
  throw usageError(`session ${detail.sessionId} does not have a recorded runtime pod or WebGL log stream`);
}

export const sessionCommands: CommandSpec[] = [
  {
    noun: "sessions",
    aliases: ["session"],
    verb: "list",
    summary: "List sampled Streaming and WebGL sessions for a project, optionally filtering to failures.",
    positionals: [{ name: "project", required: true, description: "Project target ([cluster/][namespace/]project)" }],
    options: {
      since: { type: "string", default: "24h", description: "Lookback window (e.g. 1h, 24h, 7d)" },
      "errors-only": { type: "boolean", description: "Only show failed sessions" },
      mode: { type: "string", description: "Filter by player mode: Streaming or WebGL" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const sinceMs = parseSinceMs(String(parsed.values.since ?? "24h"));
      const data = await runGraphql<
        { projectSessions: { sessions?: any[] } },
        { namespace: string; project: string; cluster: string; start: string; end: string; step: string }
      >(context, PROJECT_SESSIONS_QUERY, {
        namespace: target.namespace,
        project: target.name!,
        cluster: target.cluster,
        start: String(-sinceMs),
        end: "0",
        step: sinceMs <= 3_600_000 ? "5m" : "60m",
      });
      const body = data.projectSessions ?? {};
      let sessions = Array.isArray(body.sessions) ? body.sessions : [];
      if (parsed.values["errors-only"]) sessions = sessions.filter(s => s.failed);
      if (typeof parsed.values.mode === "string") {
        const want = parsed.values.mode.toLowerCase();
        sessions = sessions.filter(s => String(s.mode ?? "").toLowerCase() === want);
      }
      return {
        namespace: target.namespace,
        project: target.name,
        count: sessions.length,
        sessions: sessions.map(s => ({
          sessionId: s.sessionId ?? null,
          traceId: s.traceId,
          startedAt: s.startedAt,
          mode: s.mode,
          outcome: s.outcome,
          failed: Boolean(s.failed),
          durationSeconds: s.durationSeconds,
          firstFrameSeconds: s.firstFrameSeconds ?? null,
        })),
      };
    },
  },
  {
    noun: "sessions",
    aliases: ["session"],
    verb: "get",
    summary: "Fetch full session detail including phases, frame timing, recordings, and input heatmap.",
    positionals: [
      { name: "project", required: true, description: "Project target ([cluster/][namespace/]project)" },
      { name: "sessionId", required: true, description: "Session ID (from `appmana sessions list`)" },
    ],
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const sessionId = parsed.positionals[1];
      const data = await runGraphql<
        { projectSessionDetail: unknown },
        { namespace: string; project: string; sessionId: string }
      >(context, PROJECT_SESSION_DETAIL_QUERY, {
        namespace: target.namespace,
        project: target.name!,
        sessionId,
      });
      return data.projectSessionDetail;
    },
  },
  {
    noun: "sessions",
    aliases: ["session"],
    verb: "logs",
    summary: "Fetch unified Unity logs for a Streaming or WebGL session, with optional error filtering.",
    positionals: [
      { name: "project", required: true, description: "Project target ([cluster/][namespace/]project)" },
      { name: "sessionId", required: true, description: "Session ID" },
    ],
    options: {
      "errors-only": { type: "boolean", description: "Filter log lines to errors, exceptions, asserts, and crashes" },
      filter: { type: "string", description: "Substring filter applied in Loki" },
      limit: { type: "string", default: "1000", description: "Maximum log lines to fetch (1-5000)" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const sessionId = parsed.positionals[1];
      const detailData = await runGraphql<
        {
          projectSessionDetail: {
            mode?: string;
            sessionId?: string;
            startMicros?: number;
            durationMicros?: number;
            runtime?: { pod?: string; namespace?: string };
          };
        },
        { namespace: string; project: string; sessionId: string }
      >(context, PROJECT_SESSION_DETAIL_QUERY, {
        namespace: target.namespace,
        project: target.name!,
        sessionId,
      });
      const detail = detailData.projectSessionDetail;
      const logQuery = buildUnifiedSessionLogQuery(target.namespace, target.name!, detail);
      const limit = Math.max(1, Math.min(5000, Number(parsed.values.limit ?? 1000) || 1000));
      const logData = await runGraphql<
        { logWindow: { entries?: { timestamp: string; line: string }[] } },
        { input: Record<string, unknown> }
      >(context, LOG_WINDOW_QUERY, {
        input: {
          query: logQuery.query,
          ...(typeof parsed.values.filter === "string" && parsed.values.filter ? { filter: parsed.values.filter } : {}),
          start: logQuery.start,
          end: logQuery.end,
          direction: "initial",
          anchor: "start",
          limit,
        },
      });
      const window = logData.logWindow ?? {};
      let entries = Array.isArray(window.entries) ? window.entries : [];
      if (parsed.values["errors-only"]) {
        entries = entries.filter(entry => ERROR_LOG_PATTERN.test(entry.line));
      }
      return {
        sessionId,
        mode: detail.mode,
        query: logQuery.query,
        count: entries.length,
        entries: entries.map(entry => ({ timestamp: entry.timestamp, line: entry.line })),
      };
    },
  },
  {
    noun: "sessions",
    aliases: ["session"],
    verb: "download-trace",
    summary: "Download a session's recorded input trace ZIP (or MP4 video with --video) for Unity replay.",
    positionals: [{ name: "recordingId", required: true, description: "Recording UUID" }],
    options: {
      out: { type: "string", description: "Output file path (defaults to recording-<id>.zip or .mp4)" },
      video: { type: "boolean", description: "Download capture.mp4 instead of the input trace ZIP" },
    },
    run: async (context, parsed) => {
      const recordingId = parsed.positionals[0];
      const isVideo = Boolean(parsed.values.video);
      const query = isVideo ? "?file=capture.mp4" : "?format=zip";
      const response = await authedFetch(context, `/api/recordings/${encodeURIComponent(recordingId)}${query}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      const outPath = typeof parsed.values.out === "string" && parsed.values.out
        ? parsed.values.out
        : `recording-${recordingId}.${isVideo ? "mp4" : "zip"}`;
      writeFileSync(outPath, bytes);
      return { recordingId, file: outPath, bytes: bytes.length, kind: isVideo ? "video" : "inputs" };
    },
  },
  {
    noun: "sessions",
    aliases: ["session"],
    verb: "agent-instructions",
    summary: "Print plain-text Unity replay and test-creation instructions for a recorded input trace.",
    positionals: [{ name: "recordingId", required: true, description: "Recording UUID" }],
    run: async (context, parsed) => {
      const recordingId = parsed.positionals[0];
      const data = await runGraphql<{ recordingAgentInstructions: string }, { id: string }>(
        context,
        RECORDING_AGENT_INSTRUCTIONS_QUERY,
        { id: recordingId },
      );
      return { recordingId, instructions: data.recordingAgentInstructions };
    },
  },
];
