import { CliError, usageError } from "../errors";
import { parseTarget } from "../target";
import { runOperation } from "./manual";
import { resolveWorkspaceNamespaceRole } from "./operation-table";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

const LOG_COLLECTION_GRACE_MS = 120_000;
const CLOCK_SKEW_MS = 60_000;

type RawCondition = {
  type?: string | null;
  status?: string | null;
  reason?: string | null;
  message?: string | null;
  lastTransitionTime?: string | null;
};

type RawBuildRequest = {
  metadata?: {
    name?: string | null;
    namespace?: string | null;
    uid?: string | null;
    creationTimestamp?: string | null;
  } | null;
  spec?: {
    projectRef?: { name?: string | null } | null;
    reason?: string | null;
    revision?: string | null;
    targets?: { linux?: boolean | null; windows?: boolean | null; webgl?: boolean | null } | null;
  } | null;
  status?: {
    phase?: string | null;
    startedAt?: string | null;
    completedAt?: string | null;
    artifactRefs?: Array<{ name?: string | null } | null> | null;
    conditions?: Array<RawCondition | null> | null;
    pipelineRuns?: Array<{ name?: string | null; namespace?: string | null; uid?: string | null } | null> | null;
  } | null;
};

type RawPipelineRun = {
  metadata?: {
    name?: string | null;
    uid?: string | null;
    labels?: Record<string, string> | null;
  } | null;
  status?: {
    startTime?: string | null;
    completionTime?: string | null;
    conditions?: Array<RawCondition | null> | null;
    childReferences?: Array<{
      kind?: string | null;
      name?: string | null;
      pipelineTaskName?: string | null;
    } | null> | null;
  } | null;
};

type RawTaskStep = {
  name?: string | null;
  container?: string | null;
  waiting?: { reason?: string | null; message?: string | null } | null;
  running?: { startedAt?: string | null } | null;
  terminated?: {
    exitCode?: number | null;
    reason?: string | null;
    startedAt?: string | null;
    finishedAt?: string | null;
  } | null;
};

type RawTaskRun = {
  metadata?: {
    name?: string | null;
    uid?: string | null;
    ownerReferences?: Array<{ kind?: string | null; uid?: string | null } | null> | null;
  } | null;
  spec?: { taskRef?: { name?: string | null } | null } | null;
  status?: {
    podName?: string | null;
    startTime?: string | null;
    completionTime?: string | null;
    conditions?: Array<RawCondition | null> | null;
    steps?: Array<RawTaskStep | null> | null;
  } | null;
};

type RawLogEntry = {
  timestamp: string;
  line: string;
  labels: Array<{ name: string; value: string }>;
};

export type BuildTaskSummary = {
  task: string;
  taskRun: string;
  podName: string | null;
  status: string;
  message: string | null;
  startTime: string | null;
  completionTime: string | null;
  failedStep: {
    name: string;
    container: string;
    exitCode: number | null;
    reason: string | null;
  } | null;
};

export type BuildPipelineSummary = {
  name: string;
  namespace: string;
  target: string | null;
  status: string;
  message: string | null;
  startTime: string | null;
  completionTime: string | null;
  tasks: BuildTaskSummary[];
};

export type BuildRequestSummary = {
  name: string;
  namespace: string;
  project: string | null;
  revision: string | null;
  reason: string | null;
  targets: string[];
  phase: string;
  startedAt: string | null;
  completedAt: string | null;
  artifactRefs: string[];
  conditions: Array<{
    type: string;
    status: string;
    reason: string | null;
    message: string | null;
    lastTransitionTime: string | null;
  }>;
  pipelineRuns: BuildPipelineSummary[];
};

export type BuildLogEntry = {
  time: string;
  timestamp: string;
  target: string | null;
  task: string | null;
  pod: string | null;
  container: string | null;
  line: string;
};

const parseSeconds = (raw: unknown, flag: string, allowZero = false): number => {
  const value = Number(raw);
  if (!Number.isFinite(value) || (allowZero ? value < 0 : value <= 0)) {
    throw usageError(`${flag} must be a ${allowZero ? "non-negative" : "positive"} number of seconds`);
  }
  return value;
};

const parseLimit = (raw: unknown): number => {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 5000) {
    throw usageError("--limit must be an integer between 1 and 5000");
  }
  return value;
};

const validateToken = (raw: unknown, flag: string): string | undefined => {
  if (raw === undefined) return undefined;
  const value = String(raw).trim();
  if (!/^[a-z0-9]([-a-z0-9._]*[a-z0-9])?$/i.test(value)) {
    throw usageError(`invalid ${flag} value ${JSON.stringify(value)}`);
  }
  return value;
};

export const escapeLogqlRegex = (value: string): string =>
  value.replace(/[\\.+*?^$()[\]{}|]/g, "\\$&");

export const buildPodLogQuery = (
  buildNamespace: string,
  pods: string[],
  container?: string,
  grep?: string,
): string => {
  const podSelector = pods.length === 1
    ? `pod=${JSON.stringify(pods[0])}`
    : `pod=~${JSON.stringify(`^(${pods.map(escapeLogqlRegex).join("|")})$`)}`;
  const containerSelector = container ? `,container=${JSON.stringify(container)}` : "";
  const filter = grep ? ` |= ${JSON.stringify(grep)}` : "";
  return `{namespace=${JSON.stringify(buildNamespace)},${podSelector}${containerSelector}}${filter}`;
};

const formatNanoTimestampIso = (timestamp: string): string => {
  if (/^\d+$/.test(timestamp)) {
    return new Date(Number(BigInt(timestamp) / 1_000_000n)).toISOString();
  }
  const parsed = Date.parse(timestamp);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : timestamp;
};

const inferTargetFromName = (name: string | null | undefined): string | null => {
  if (!name) return null;
  for (const target of ["linux", "windows", "webgl"]) {
    if (new RegExp(`-${target}(-\\d+)?$`, "i").test(name)) return target;
  }
  return null;
};

const conditionStatus = (conditions: Array<RawCondition | null> | null | undefined, wantedType: string): RawCondition | undefined =>
  (conditions ?? []).find((c): c is RawCondition => Boolean(c && c.type === wantedType));

const summarizeTaskRun = (tr: RawTaskRun, pipelineTaskName?: string | null): BuildTaskSummary => {
  const succeeded = conditionStatus(tr.status?.conditions, "Succeeded");
  const status = succeeded?.reason
    ?? (succeeded?.status === "True" ? "Succeeded" : succeeded?.status === "False" ? "Failed" : "Running");
  const failedRaw = (tr.status?.steps ?? []).find(
    (step): step is RawTaskStep =>
      Boolean(step?.terminated && typeof step.terminated.exitCode === "number" && step.terminated.exitCode !== 0),
  );
  return {
    task: pipelineTaskName || tr.spec?.taskRef?.name || tr.metadata?.name || "task",
    taskRun: tr.metadata?.name ?? "",
    podName: tr.status?.podName ?? null,
    status,
    message: succeeded?.message ?? null,
    startTime: tr.status?.startTime ?? null,
    completionTime: tr.status?.completionTime ?? null,
    failedStep: failedRaw
      ? {
          name: failedRaw.name ?? "",
          container: failedRaw.container ?? (failedRaw.name ? `step-${failedRaw.name}` : ""),
          exitCode: failedRaw.terminated?.exitCode ?? null,
          reason: failedRaw.terminated?.reason ?? null,
        }
      : null,
  };
};

export const summarizeBuildRequest = (
  request: RawBuildRequest,
  buildNamespace: string,
  pipelineRuns: RawPipelineRun[],
  taskRuns: RawTaskRun[],
): BuildRequestSummary => {
  const targets = (["linux", "windows", "webgl"] as const).filter((t) => Boolean(request.spec?.targets?.[t]));
  const taskRunByName = new Map<string, RawTaskRun>();
  const taskRunsByOwnerUid = new Map<string, RawTaskRun[]>();
  for (const tr of taskRuns) {
    if (tr.metadata?.name) taskRunByName.set(tr.metadata.name, tr);
    const ownerUid = tr.metadata?.ownerReferences?.find((o) => o?.kind === "PipelineRun")?.uid;
    if (ownerUid) {
      taskRunsByOwnerUid.set(ownerUid, [...(taskRunsByOwnerUid.get(ownerUid) ?? []), tr]);
    }
  }

  const prSummaries: BuildPipelineSummary[] = pipelineRuns.map((pr) => {
    const prName = pr.metadata?.name ?? "";
    const prUid = pr.metadata?.uid ?? "";
    const succeeded = conditionStatus(pr.status?.conditions, "Succeeded");
    const status = succeeded?.reason
      ?? (succeeded?.status === "True" ? "Succeeded" : succeeded?.status === "False" ? "Failed" : "Running");
    const childRefs = (pr.status?.childReferences ?? []).filter(
      (ref): ref is { kind?: string | null; name: string; pipelineTaskName?: string | null } =>
        Boolean(ref?.name && (!ref.kind || ref.kind === "TaskRun")),
    );
    const seenTaskRuns = new Set<string>();
    const tasks: BuildTaskSummary[] = [];
    for (const ref of childRefs) {
      const tr = taskRunByName.get(ref.name);
      seenTaskRuns.add(ref.name);
      if (tr) tasks.push(summarizeTaskRun(tr, ref.pipelineTaskName));
      else {
        tasks.push({
          task: ref.pipelineTaskName || ref.name,
          taskRun: ref.name,
          podName: null,
          status: "Pending",
          message: null,
          startTime: null,
          completionTime: null,
          failedStep: null,
        });
      }
    }
    for (const tr of taskRunsByOwnerUid.get(prUid) ?? []) {
      if (tr.metadata?.name && !seenTaskRuns.has(tr.metadata.name)) {
        tasks.push(summarizeTaskRun(tr));
      }
    }
    return {
      name: prName,
      namespace: buildNamespace,
      target: pr.metadata?.labels?.["build.appmana.com/target"] ?? inferTargetFromName(prName),
      status,
      message: succeeded?.message ?? null,
      startTime: pr.status?.startTime ?? null,
      completionTime: pr.status?.completionTime ?? null,
      tasks,
    };
  });

  // Include status.pipelineRuns stubs if Tekton PipelineRuns haven't appeared in list yet
  const knownPrNames = new Set(prSummaries.map((p) => p.name));
  for (const stub of request.status?.pipelineRuns ?? []) {
    if (stub?.name && !knownPrNames.has(stub.name)) {
      prSummaries.push({
        name: stub.name,
        namespace: stub.namespace || buildNamespace,
        target: inferTargetFromName(stub.name),
        status: "Pending",
        message: null,
        startTime: null,
        completionTime: null,
        tasks: [],
      });
    }
  }

  return {
    name: request.metadata?.name ?? "",
    namespace: request.metadata?.namespace ?? "",
    project: request.spec?.projectRef?.name ?? null,
    revision: request.spec?.revision ?? null,
    reason: request.spec?.reason ?? null,
    targets,
    phase: request.status?.phase ?? "Pending",
    startedAt: request.status?.startedAt ?? null,
    completedAt: request.status?.completedAt ?? null,
    artifactRefs: (request.status?.artifactRefs ?? [])
      .map((ref) => ref?.name)
      .filter((name): name is string => Boolean(name)),
    conditions: (request.status?.conditions ?? [])
      .filter((c): c is RawCondition => Boolean(c?.type && c?.status))
      .map((c) => ({
        type: c.type!,
        status: c.status!,
        reason: c.reason ?? null,
        message: c.message ?? null,
        lastTransitionTime: c.lastTransitionTime ?? null,
      })),
    pipelineRuns: prSummaries,
  };
};

const fetchBuildState = async (
  context: CommandContext,
  cluster: string,
  namespace: string,
  name: string,
  filters?: { target?: string; task?: string },
) => {
  const request = (await runOperation(context, context.documents.cliReadBuildNamespacedBuildRequest, {
    cluster,
    namespace,
    name,
  })) as RawBuildRequest | null;
  if (!request?.metadata?.name) {
    throw new CliError("ERROR", `BuildRequest ${namespace}/${name} was not found`);
  }
  const buildNamespace = request.status?.pipelineRuns?.find((p) => p?.namespace)?.namespace
    ?? resolveWorkspaceNamespaceRole(namespace, "build", false)!;
  const uid = request.metadata.uid;
  if (!uid) {
    return { request, buildNamespace, pipelineRuns: [] as RawPipelineRun[], taskRuns: [] as RawTaskRun[] };
  }
  const prSelectors = [`build.appmana.com/request-uid=${uid}`];
  const trSelectors = [`build.appmana.com/request-uid=${uid}`];
  if (filters?.target) {
    prSelectors.push(`build.appmana.com/target=${filters.target}`);
    trSelectors.push(`build.appmana.com/target=${filters.target}`);
  }
  if (filters?.task) {
    trSelectors.push(`tekton.dev/pipelineTask=${filters.task}`);
  }
  const [prList, trList] = await Promise.all([
    runOperation(context, context.documents.getPipelineRuns, {
      cluster,
      namespace: buildNamespace,
      labelSelector: prSelectors.join(","),
    }) as Promise<{ items?: RawPipelineRun[] } | null>,
    runOperation(context, context.documents.getTaskRuns, {
      cluster,
      namespace: buildNamespace,
      labelSelector: trSelectors.join(","),
    }) as Promise<{ items?: RawTaskRun[] } | null>,
  ]);
  return {
    request,
    buildNamespace,
    pipelineRuns: prList?.items ?? [],
    taskRuns: trList?.items ?? [],
  };
};

const isTerminalPhase = (phase: string | null | undefined): boolean =>
  phase === "Ready" || phase === "Succeeded" || phase === "Failed";

const formatWatchProgress = (summary: BuildRequestSummary): string => {
  const readyCond = summary.conditions.find((c) => c.type === "Ready");
  const condPart = readyCond?.reason ? ` (${readyCond.reason})` : "";
  const prParts = summary.pipelineRuns.map((pr) => {
    const activeTasks = pr.tasks
      .filter((t) => t.status !== "Succeeded")
      .map((t) => `${t.task}:${t.status}`)
      .join(",");
    return `${pr.target ?? pr.name}=${pr.status}${activeTasks ? `[${activeTasks}]` : ""}`;
  });
  return `${summary.name} phase=${summary.phase}${condPart}${prParts.length ? ` | ${prParts.join(" ")}` : ""}`;
};

const formatFailureError = (summary: BuildRequestSummary): string => {
  const readyCond = summary.conditions.find((c) => c.type === "Ready");
  const details: string[] = [];
  for (const pr of summary.pipelineRuns) {
    for (const task of pr.tasks) {
      if (task.failedStep) {
        details.push(
          `${pr.target ?? pr.name}/${task.task} (${task.failedStep.container} exit ${task.failedStep.exitCode ?? "?"})`,
        );
      } else if (task.status === "Failed") {
        details.push(`${pr.target ?? pr.name}/${task.task}${task.message ? `: ${task.message}` : ""}`);
      }
    }
  }
  const headline = readyCond?.message || readyCond?.reason || "build failed";
  const stepText = details.length ? ` [${details.join("; ")}]` : "";
  return `BuildRequest ${summary.namespace}/${summary.name} failed: ${headline}${stepText}. Run \`appmana build-requests logs ${summary.namespace}/${summary.name}\` for step logs.`;
};

const watchBuildRequest = async (context: CommandContext, parsed: ParsedCommand): Promise<BuildRequestSummary> => {
  const target = parseTarget(
    parsed.positionals[0],
    { cluster: context.config.cluster, namespace: context.config.namespace },
    { cluster: context.global.cluster, namespace: context.global.namespace },
    { requireName: true, requireNamespace: true },
  );
  const once = Boolean(parsed.values.once);
  const timeoutSec = parseSeconds(parsed.values.timeout, "--timeout", true);
  const intervalMs = parseSeconds(parsed.values.interval, "--interval", false) * 1000;
  const sleep = context.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const deadline = Date.now() + timeoutSec * 1000;
  let lastProgress = "";

  for (;;) {
    const { request, buildNamespace, pipelineRuns, taskRuns } = await fetchBuildState(
      context,
      target.cluster,
      target.namespace!,
      target.name!,
    );
    const summary = summarizeBuildRequest(request, buildNamespace, pipelineRuns, taskRuns);
    if (once || timeoutSec === 0) return summary;

    const progress = formatWatchProgress(summary);
    if (progress !== lastProgress && !context.global.quiet) {
      context.log(progress);
      lastProgress = progress;
    }

    if (summary.phase === "Ready" || summary.phase === "Succeeded") {
      return summary;
    }
    if (summary.phase === "Failed") {
      throw new CliError("ERROR", formatFailureError(summary), summary);
    }
    if (Date.now() >= deadline) {
      throw new CliError(
        "ERROR",
        `Timed out after ${timeoutSec}s waiting for BuildRequest ${target.namespace}/${target.name} (phase=${summary.phase})`,
        summary,
      );
    }
    await sleep(intervalMs);
  }
};

const logsBuildRequest = async (context: CommandContext, parsed: ParsedCommand): Promise<BuildLogEntry[]> => {
  const target = parseTarget(
    parsed.positionals[0],
    { cluster: context.config.cluster, namespace: context.config.namespace },
    { cluster: context.global.cluster, namespace: context.global.namespace },
    { requireName: true, requireNamespace: true },
  );
  const targetFilter = validateToken(parsed.values.target, "--target");
  const taskFilter = validateToken(parsed.values.task, "--task");
  const containerArg = validateToken(parsed.values.container, "--container");
  const grep = parsed.values.grep !== undefined ? String(parsed.values.grep) : undefined;
  const limit = parseLimit(parsed.values.limit);
  const follow = Boolean(parsed.values.follow);
  const intervalMs = parseSeconds(parsed.values.interval, "--interval", false) * 1000;
  const timeoutSec = parseSeconds(parsed.values.timeout, "--timeout", false);
  const sleep = context.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const deadline = Date.now() + timeoutSec * 1000;

  const collected: BuildLogEntry[] = [];
  const seen = new Set<string>();
  let cursorStartNs: bigint | undefined;

  for (;;) {
    const { request, buildNamespace, pipelineRuns, taskRuns } = await fetchBuildState(
      context,
      target.cluster,
      target.namespace!,
      target.name!,
      { target: targetFilter, task: taskFilter },
    );
    const summary = summarizeBuildRequest(request, buildNamespace, pipelineRuns, taskRuns);

    // Map podName -> { target, task } and resolve container step shorthand (e.g. "unity" -> "step-unity")
    const podMeta = new Map<string, { target: string | null; task: string | null }>();
    for (const pr of summary.pipelineRuns) {
      if (targetFilter && pr.target && pr.target !== targetFilter) continue;
      for (const t of pr.tasks) {
        if (taskFilter && t.task !== taskFilter) continue;
        if (t.podName) podMeta.set(t.podName, { target: pr.target, task: t.task });
      }
    }
    // Include any TaskRuns whose PipelineRun wasn't matched via childReferences yet
    for (const tr of taskRuns) {
      const podName = tr.status?.podName;
      if (podName && !podMeta.has(podName)) {
        podMeta.set(podName, { target: targetFilter ?? null, task: taskFilter ?? tr.spec?.taskRef?.name ?? null });
      }
    }

    const pods = [...podMeta.keys()].sort();
    let resolvedContainer = containerArg;
    if (containerArg && !containerArg.startsWith("step-")) {
      for (const tr of taskRuns) {
        const matchedStep = (tr.status?.steps ?? []).find((s) => s?.name === containerArg && s.container);
        if (matchedStep?.container) {
          resolvedContainer = matchedStep.container;
          break;
        }
      }
    }

    const terminal = isTerminalPhase(summary.phase);

    if (pods.length > 0) {
      const candidateStarts = [
        request.status?.startedAt,
        request.metadata?.creationTimestamp,
        ...taskRuns.map((tr) => tr.status?.startTime),
      ]
        .map((t) => (t ? Date.parse(t) : NaN))
        .filter((ms) => Number.isFinite(ms));
      const baseStartMs = (candidateStarts.length ? Math.min(...candidateStarts) : Date.now() - 300_000) - CLOCK_SKEW_MS;

      const candidateEnds = [
        request.status?.completedAt,
        ...taskRuns.map((tr) => tr.status?.completionTime),
      ]
        .map((t) => (t ? Date.parse(t) : NaN))
        .filter((ms) => Number.isFinite(ms));
      const nowMs = Date.now();
      const rawEndMs = terminal && candidateEnds.length
        ? Math.max(...candidateEnds) + LOG_COLLECTION_GRACE_MS
        : nowMs + 5_000;
      const endMs = Math.max(rawEndMs, baseStartMs + 5_000);
      const endNs = BigInt(endMs) * 1_000_000n;

      let startParam = new Date(baseStartMs).toISOString();
      if (cursorStartNs !== undefined && cursorStartNs + 1_000_000n < endNs) {
        startParam = cursorStartNs.toString();
      }
      const endParam = new Date(endMs).toISOString();
      const query = buildPodLogQuery(buildNamespace, pods, resolvedContainer, grep);

      const rawEntries = (await runOperation(context, context.documents.queryLogs, {
        query,
        start: startParam,
        end: endParam,
        limit,
      })) as RawLogEntry[];

      for (const entry of rawEntries ?? []) {
        const labelMap: Record<string, string> = {};
        for (const label of entry.labels ?? []) labelMap[label.name] = label.value;
        const pod = labelMap.pod ?? null;
        const container = labelMap.container ?? null;
        const dedupeKey = `${entry.timestamp}\0${pod ?? ""}\0${container ?? ""}\0${entry.line}`;
        if (seen.has(dedupeKey)) continue;
        seen.add(dedupeKey);
        if (/^\d+$/.test(entry.timestamp)) {
          const tsNs = BigInt(entry.timestamp);
          if (cursorStartNs === undefined || tsNs > cursorStartNs) cursorStartNs = tsNs;
        }
        const meta = pod ? podMeta.get(pod) : undefined;
        const formatted: BuildLogEntry = {
          time: formatNanoTimestampIso(entry.timestamp),
          timestamp: entry.timestamp,
          target: meta?.target ?? labelMap.target ?? null,
          task: meta?.task ?? null,
          pod,
          container,
          line: entry.line,
        };
        collected.push(formatted);
        if (follow && !context.global.quiet) {
          const prefix = [formatted.target, formatted.task ?? formatted.pod, formatted.container]
            .filter(Boolean)
            .join("/");
          context.log(`${formatted.time}${prefix ? ` [${prefix}]` : ""} ${formatted.line}`);
        }
      }
    }

    if (!follow || terminal) {
      return collected;
    }
    if (Date.now() >= deadline) {
      throw new CliError(
        "ERROR",
        `Timed out after ${timeoutSec}s following logs for BuildRequest ${target.namespace}/${target.name}`,
      );
    }
    await sleep(intervalMs);
  }
};

export const buildRequestCommands: CommandSpec[] = [
  {
    noun: "build-requests",
    verb: "watch",
    summary: "Summarize and watch a BuildRequest's phase, conditions, and Tekton PipelineRuns without managedFields noise.",
    positionals: [{ name: "target", required: true, description: "BuildRequest name, namespace/name, or cluster/namespace/name" }],
    options: {
      once: { type: "boolean", description: "Print the current summary immediately without waiting for completion" },
      timeout: { type: "string", default: "1800", description: "Seconds to wait for Ready/Failed before timing out (0 returns immediately)" },
      interval: { type: "string", default: "3", description: "Poll interval in seconds" },
    },
    run: watchBuildRequest,
  },
  {
    noun: "build-requests",
    verb: "logs",
    summary: "Fetch or follow Loki build step logs for a BuildRequest without manual LogQL or timestamp math.",
    positionals: [{ name: "target", required: true, description: "BuildRequest name, namespace/name, or cluster/namespace/name" }],
    options: {
      target: { type: "string", description: "Filter by target platform (linux, windows, webgl)" },
      task: { type: "string", description: "Filter by Tekton pipeline task name (e.g. do-clone-repo, do-build)" },
      container: { type: "string", description: "Filter by step or container name (e.g. unity or step-unity)" },
      grep: { type: "string", description: "Substring filter applied in LogQL" },
      limit: { type: "string", default: "1000", description: "Maximum log lines per query (1..5000)" },
      follow: { type: "boolean", short: "f", description: "Stream new log lines until the BuildRequest finishes" },
      interval: { type: "string", default: "3", description: "Follow poll interval in seconds" },
      timeout: { type: "string", default: "1800", description: "Maximum seconds to follow before timing out" },
    },
    run: logsBuildRequest,
  },
];
