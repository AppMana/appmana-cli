import { DEFAULT_CONFIG } from "../config";
import { buildRequestCommands } from "./build-requests";
import { runOperation } from "./manual";
import { parseCommand, type CommandContext } from "./registry";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

const run = runOperation as jest.Mock;

const makeDocuments = () => ({
  cliReadBuildNamespacedBuildRequest: "readBuildRequest" as any,
  getPipelineRuns: "getPipelineRuns" as any,
  getTaskRuns: "getTaskRuns" as any,
  queryLogs: "queryLogs" as any,
});

const makeContext = (
  logs: string[] = [],
  overrides: Partial<CommandContext["global"]> = {},
  sleep: (ms: number) => Promise<void> = async () => {},
): CommandContext => ({
  config: { ...DEFAULT_CONFIG, namespace: "user-00000000-0000-4000-8000-000000000001" },
  store: {} as any,
  env: {},
  global: overrides,
  documents: makeDocuments(),
  sleep,
  log: (line) => logs.push(line),
});

const spec = (verb: string) => {
  const found = buildRequestCommands.find((c) => c.noun === "build-requests" && c.verb === verb);
  if (!found) throw new Error(`missing command build-requests ${verb}`);
  return found;
};

describe("build-requests watch and logs commands", () => {
  beforeEach(() => {
    run.mockReset();
  });

  it("summarizes a BuildRequest cleanly without managedFields or kopf state on --once", async () => {
    const watch = spec("watch");
    run.mockImplementation(async (_ctx, doc) => {
      if (doc === "readBuildRequest") {
        return {
          metadata: {
            name: "games-example-source-310853b9acd2",
            namespace: "user-00000000-0000-4000-8000-000000000001",
            uid: "req-uid-1",
            creationTimestamp: "2026-12-01T00:08:00Z",
            managedFields: [{ manager: "kopf", fieldsV1: { big: "noise" } }],
          },
          spec: {
            projectRef: { name: "games-example" },
            reason: "source-event",
            revision: "310853b9acd2",
            targets: { linux: false, windows: false, webgl: true },
          },
          status: {
            phase: "Failed",
            startedAt: "2026-12-01T00:08:01Z",
            completedAt: "2026-12-01T00:11:05Z",
            kopf: { progress: { noisy: true } },
            artifactRefs: [],
            conditions: [
              {
                type: "Ready",
                status: "False",
                reason: "PipelineFailed",
                message: "Target webgl pipeline failed",
                lastTransitionTime: "2026-12-01T00:11:05Z",
                observedGeneration: 1,
              },
            ],
            pipelineRuns: [
              {
                name: "games-example-source-310853b9acd2-webgl-1",
                namespace: "user-00000000-0000-4000-8000-000000000001-build",
                uid: "pr-uid-1",
              },
            ],
          },
        };
      }
      if (doc === "getPipelineRuns") {
        return {
          items: [
            {
              metadata: {
                name: "games-example-source-310853b9acd2-webgl-1",
                uid: "pr-uid-1",
                labels: { "build.appmana.com/target": "webgl" },
              },
              status: {
                startTime: "2026-12-01T00:08:02Z",
                completionTime: "2026-12-01T00:11:05Z",
                conditions: [{ type: "Succeeded", status: "False", reason: "Failed", message: "Tasks Completed: 2 (Failed: 1)" }],
                childReferences: [
                  { kind: "TaskRun", name: "tr-clone", pipelineTaskName: "do-clone-repo" },
                  { kind: "TaskRun", name: "tr-build", pipelineTaskName: "do-build" },
                ],
              },
            },
          ],
        };
      }
      if (doc === "getTaskRuns") {
        return {
          items: [
            {
              metadata: { name: "tr-clone", uid: "t1", ownerReferences: [{ kind: "PipelineRun", uid: "pr-uid-1" }] },
              status: {
                podName: "tr-clone-pod",
                startTime: "2026-12-01T00:08:03Z",
                completionTime: "2026-12-01T00:08:55Z",
                conditions: [{ type: "Succeeded", status: "True", reason: "Succeeded" }],
                steps: [{ name: "clone", container: "step-clone", terminated: { exitCode: 0, reason: "Completed" } }],
              },
            },
            {
              metadata: { name: "tr-build", uid: "t2", ownerReferences: [{ kind: "PipelineRun", uid: "pr-uid-1" }] },
              status: {
                podName: "tr-build-pod",
                startTime: "2026-12-01T00:08:56Z",
                completionTime: "2026-12-01T00:11:04Z",
                conditions: [{ type: "Succeeded", status: "False", reason: "Failed", message: "step-unity exited 1" }],
                steps: [{ name: "unity", container: "step-unity", terminated: { exitCode: 1, reason: "Error" } }],
              },
            },
          ],
        };
      }
      throw new Error(`unexpected doc ${String(doc)}`);
    });

    const summary = (await watch.run(
      makeContext(),
      parseCommand(watch, ["games-example-source-310853b9acd2", "--once"]),
    )) as any;

    expect(summary).toMatchObject({
      name: "games-example-source-310853b9acd2",
      namespace: "user-00000000-0000-4000-8000-000000000001",
      project: "games-example",
      revision: "310853b9acd2",
      targets: ["webgl"],
      phase: "Failed",
      conditions: [
        {
          type: "Ready",
          status: "False",
          reason: "PipelineFailed",
          message: "Target webgl pipeline failed",
        },
      ],
      pipelineRuns: [
        {
          name: "games-example-source-310853b9acd2-webgl-1",
          target: "webgl",
          status: "Failed",
          tasks: [
            { task: "do-clone-repo", status: "Succeeded", podName: "tr-clone-pod", failedStep: null },
            {
              task: "do-build",
              status: "Failed",
              podName: "tr-build-pod",
              failedStep: { name: "unity", container: "step-unity", exitCode: 1, reason: "Error" },
            },
          ],
        },
      ],
    });
    expect(JSON.stringify(summary)).not.toContain("managedFields");
    expect(JSON.stringify(summary)).not.toContain("kopf");
  });

  it("polls until Ready and logs concise transitions, or throws with step details on Failed", async () => {
    const watch = spec("watch");
    let reads = 0;
    run.mockImplementation(async (_ctx, doc) => {
      if (doc === "readBuildRequest") {
        reads += 1;
        return {
          metadata: { name: "games-example-manual-1", namespace: "user-00000000-0000-4000-8000-000000000001", uid: "req-2" },
          spec: { projectRef: { name: "games-example" }, revision: "main", targets: { webgl: true } },
          status: reads < 3
            ? {
                phase: "Reconciling",
                conditions: [{ type: "Ready", status: "False", reason: "PipelinesRunning", message: "Running" }],
                pipelineRuns: [{ name: "pr-webgl", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "pr-2" }],
              }
            : {
                phase: "Ready",
                artifactRefs: [{ name: "games-example-webgl-abc" }],
                conditions: [{ type: "Ready", status: "True", reason: "Succeeded", message: "Built" }],
                pipelineRuns: [{ name: "pr-webgl", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "pr-2" }],
              },
        };
      }
      return { items: [] };
    });

    const logs: string[] = [];
    const result = (await watch.run(makeContext(logs), parseCommand(watch, ["games-example-manual-1", "--interval", "1"]))) as any;
    expect(result.phase).toBe("Ready");
    expect(result.artifactRefs).toEqual(["games-example-webgl-abc"]);
    expect(logs.length).toBeGreaterThanOrEqual(2);

    // Failed BuildRequest without --once throws CliError with logs hint
    run.mockImplementation(async (_ctx, doc) => {
      if (doc === "readBuildRequest") {
        return {
          metadata: { name: "games-example-fail", namespace: "user-00000000-0000-4000-8000-000000000001", uid: "req-fail" },
          spec: { projectRef: { name: "games-example" }, revision: "bad", targets: { webgl: true } },
          status: {
            phase: "Failed",
            conditions: [{ type: "Ready", status: "False", reason: "PipelineFailed", message: "WebGL build failed" }],
            pipelineRuns: [{ name: "pr-fail", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "prf" }],
          },
        };
      }
      if (doc === "getPipelineRuns") {
        return {
          items: [{
            metadata: { name: "pr-fail", uid: "prf", labels: { "build.appmana.com/target": "webgl" } },
            status: { childReferences: [{ kind: "TaskRun", name: "tr-build", pipelineTaskName: "do-build" }] },
          }],
        };
      }
      return {
        items: [{
          metadata: { name: "tr-build", uid: "trf", ownerReferences: [{ kind: "PipelineRun", uid: "prf" }] },
          status: {
            podName: "tr-build-pod",
            conditions: [{ type: "Succeeded", status: "False", reason: "Failed" }],
            steps: [{ name: "unity", container: "step-unity", terminated: { exitCode: 1, reason: "Error" } }],
          },
        }],
      };
    });

    await expect(watch.run(makeContext(), parseCommand(watch, ["games-example-fail"]))).rejects.toMatchObject({
      exitCode: 1,
      message: expect.stringMatching(/do-build.*step-unity.*appmana build-requests logs/i),
    });
  });

  it("queries Loki logs with auto-resolved pod selector, step container mapping, and timestamps", async () => {
    const logsCmd = spec("logs");
    run.mockImplementation(async (_ctx, doc) => {
      if (doc === "readBuildRequest") {
        return {
          metadata: {
            name: "games-example-source-310853b9acd2",
            namespace: "user-00000000-0000-4000-8000-000000000001",
            uid: "req-uid-1",
            creationTimestamp: "2026-12-01T00:08:00Z",
          },
          spec: { projectRef: { name: "games-example" } },
          status: {
            phase: "Failed",
            startedAt: "2026-12-01T00:08:01Z",
            completedAt: "2026-12-01T00:11:05Z",
            pipelineRuns: [{ name: "pr-webgl", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "pr-uid-1" }],
          },
        };
      }
      if (doc === "getPipelineRuns") {
        return {
          items: [{
            metadata: { name: "pr-webgl", uid: "pr-uid-1", labels: { "build.appmana.com/target": "webgl" } },
            status: {
              childReferences: [
                { kind: "TaskRun", name: "tr-clone", pipelineTaskName: "do-clone-repo" },
                { kind: "TaskRun", name: "tr-build", pipelineTaskName: "do-build" },
              ],
            },
          }],
        };
      }
      if (doc === "getTaskRuns") {
        return {
          items: [
            {
              metadata: { name: "tr-build", uid: "t2", ownerReferences: [{ kind: "PipelineRun", uid: "pr-uid-1" }] },
              status: {
                podName: "tr-build-pod",
                startTime: "2026-12-01T00:08:56Z",
                completionTime: "2026-12-01T00:10:44Z",
                steps: [{ name: "unity", container: "step-unity" }],
              },
            },
          ],
        };
      }
      if (doc === "queryLogs") {
        return [
          {
            timestamp: "1764547800000000000",
            line: "CompilerError: Assets/Golf.cs(12,5): error CS1002",
            labels: [
              { name: "namespace", value: "user-00000000-0000-4000-8000-000000000001-build" },
              { name: "pod", value: "tr-build-pod" },
              { name: "container", value: "step-unity" },
            ],
          },
        ];
      }
      throw new Error(`unexpected doc ${String(doc)}`);
    });

    const entries = (await logsCmd.run(
      makeContext(),
      parseCommand(logsCmd, [
        "games-example-source-310853b9acd2",
        "--target", "webgl",
        "--task", "do-build",
        "--container", "unity",
        "--grep", "CS1002",
        "--limit", "250",
      ]),
    )) as any[];

    const logCall = run.mock.calls.find((call) => call[1] === "queryLogs")!;
    expect(logCall[2]).toMatchObject({
      query: '{namespace="user-00000000-0000-4000-8000-000000000001-build",pod="tr-build-pod",container="step-unity"} |= "CS1002"',
      limit: 250,
    });
    expect(Date.parse(logCall[2].start)).toBeLessThan(Date.parse("2026-12-01T00:08:01Z"));
    expect(Date.parse(logCall[2].end)).toBeGreaterThan(Date.parse("2026-12-01T00:11:05Z"));

    expect(entries).toEqual([
      {
        time: "2025-12-01T00:10:00.000Z",
        timestamp: "1764547800000000000",
        target: "webgl",
        task: "do-build",
        pod: "tr-build-pod",
        container: "step-unity",
        line: "CompilerError: Assets/Golf.cs(12,5): error CS1002",
      },
    ]);
  });

  it("follows running build logs across polls and deduplicates lines until terminal", async () => {
    const logsCmd = spec("logs");
    let poll = 0;
    run.mockImplementation(async (_ctx, doc) => {
      if (doc === "readBuildRequest") {
        poll += 1;
        return {
          metadata: { name: "games-example-live", namespace: "user-00000000-0000-4000-8000-000000000001", uid: "req-live", creationTimestamp: "2026-12-01T00:12:00Z" },
          spec: { projectRef: { name: "games-example" } },
          status: poll < 3
            ? { phase: "Reconciling", startedAt: "2026-12-01T00:12:01Z", pipelineRuns: [{ name: "pr-live", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "pr-live-uid" }] }
            : { phase: "Ready", startedAt: "2026-12-01T00:12:01Z", completedAt: "2026-12-01T00:13:00Z", pipelineRuns: [{ name: "pr-live", namespace: "user-00000000-0000-4000-8000-000000000001-build", uid: "pr-live-uid" }] },
        };
      }
      if (doc === "getPipelineRuns") {
        return {
          items: poll === 1 ? [] : [{
            metadata: { name: "pr-live", uid: "pr-live-uid", labels: { "build.appmana.com/target": "webgl" } },
            status: { childReferences: [{ kind: "TaskRun", name: "tr-live", pipelineTaskName: "do-clone-repo" }] },
          }],
        };
      }
      if (doc === "getTaskRuns") {
        return {
          items: poll === 1 ? [] : [{
            metadata: { name: "tr-live", uid: "trl", ownerReferences: [{ kind: "PipelineRun", uid: "pr-live-uid" }] },
            status: { podName: "tr-live-pod", startTime: "2026-12-01T00:12:05Z" },
          }],
        };
      }
      if (doc === "queryLogs") {
        return poll === 2
          ? [{ timestamp: "1764547925000000000", line: "Cloning...", labels: [{ name: "pod", value: "tr-live-pod" }, { name: "container", value: "step-clone" }] }]
          : [
              { timestamp: "1764547925000000000", line: "Cloning...", labels: [{ name: "pod", value: "tr-live-pod" }, { name: "container", value: "step-clone" }] },
              { timestamp: "1764547930000000000", line: "Done.", labels: [{ name: "pod", value: "tr-live-pod" }, { name: "container", value: "step-clone" }] },
            ];
      }
      return { items: [] };
    });

    const streamed: string[] = [];
    const entries = (await logsCmd.run(
      makeContext(streamed),
      parseCommand(logsCmd, ["games-example-live", "--follow", "--interval", "1"]),
    )) as any[];

    expect(entries.map((e) => e.line)).toEqual(["Cloning...", "Done."]);
    expect(streamed.filter((line) => line.includes("Cloning..."))).toHaveLength(1);
    expect(streamed.filter((line) => line.includes("Done."))).toHaveLength(1);
  });
});
