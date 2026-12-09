import { generatedCommands, websiteOperations } from "../__generated__/commands";
import { DEFAULT_CONFIG } from "../config";
import { coerce, generatedCommandSpecs } from "./generated";
import { runOperation } from "./manual";
import { operationCommandSpecs } from "./operation-table";
import { parseCommand, type CommandContext } from "./registry";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

const run = runOperation as jest.Mock;
const context = (global: Partial<CommandContext["global"]> = {}): CommandContext => ({
  config: { ...DEFAULT_CONFIG, namespace: "ws" }, store: {} as any, env: {}, global, documents: { any: {} as any }, log: () => {},
});
const specs = generatedCommandSpecs(generatedCommands);
const spec = (noun: string, verb: string) => specs.find((candidate) => candidate.noun === noun && candidate.verb === verb)!;

describe("generated CRD commands", () => {
  beforeEach(() => run.mockReset().mockResolvedValue({ items: [{ spec: { projectRef: { name: "lbxx" } } }, { spec: { projectRef: { name: "other" } } }] }));

  it("fills namespace, name and cluster from the target and coerces the remaining flags", async () => {
    const patch = spec("streaming-deployments", "patch");
    await patch.run(context(), parseCommand(patch, ["c2/team/lbxx", "--input", '{"spec":{"scaling":{"maxReplicas":1}}}', "--dry-run", "All", "--force"]));
    expect(run.mock.calls[0][2]).toEqual({
      cluster: "c2", namespace: "team", name: "lbxx", input: { spec: { scaling: { maxReplicas: 1 } } }, dryRun: "All", force: true,
    });
  });

  it("fills apiVersion and kind on created objects and lists with a project filter", async () => {
    const create = spec("build-requests", "create");
    await create.run(context({ cluster: "c" }), parseCommand(create, ["--input", '{"metadata":{"name":"r"}}']));
    expect(run.mock.calls[0][2]).toMatchObject({ cluster: "c", namespace: "ws", input: { apiVersion: "build.appmana.com/v1alpha1", kind: "BuildRequest", metadata: { name: "r" } } });
    const list = spec("build-requests", "list");
    const result = await list.run(context(), parseCommand(list, ["--project", "lbxx", "-l", "a=b"]));
    expect(run.mock.calls[1][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "ws", labelSelector: "a=b" });
    expect((result as any).items).toHaveLength(1);
  });

  it("forwards list -A to the all-namespaces field and keeps cluster-scoped kinds namespace-free", async () => {
    const list = spec("build-projects", "list");
    await list.run(context(), parseCommand(list, ["-A"]));
    expect(run.mock.calls[0][1]).toBe(context().documents.any === undefined ? undefined : run.mock.calls[0][1]);
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster });
    const routes = spec("artifact-routes", "list");
    await routes.run(context({ namespace: undefined }), parseCommand(routes, []));
    expect(run.mock.calls[1][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster });
  });

  it("requires a name and an input where the field does", () => {
    const get = spec("build-projects", "get");
    expect(() => parseCommand(get, [])).toThrow(/needs <target>/);
    const replace = spec("build-projects", "replace");
    expect(replace.run(context(), parseCommand(replace, ["lbxx"]))).rejects.toThrow(/--input <json> or --from-file/);
  });
});

describe("website operation commands", () => {
  beforeEach(() => run.mockReset().mockResolvedValue({}));

  it("maps log flags onto the operation's variables", async () => {
    const logs = operationCommandSpecs(websiteOperations).find((candidate) => candidate.noun === "logs")!;
    await logs.run(context(), parseCommand(logs, ["--query", '{namespace="ws"}', "--start", "2026-09-12T00:00:00Z", "--end", "2026-09-12T01:00:00Z", "--limit", "10"]));
    expect(run.mock.calls[0][2]).toEqual({ query: '{namespace="ws"}', start: "2026-09-12T00:00:00Z", end: "2026-09-12T01:00:00Z", limit: 10 });
  });

  it("offers no command for the retired SQL watch lookup tables", () => {
    const nouns = new Set(operationCommandSpecs(websiteOperations).map((candidate) => candidate.noun));
    for (const retired of ["custom-urls", "artifact-info", "metadata"]) expect(nouns.has(retired)).toBe(false);
  });

  it("submits a build from the Build button's minimal fields", async () => {
    const submit = operationCommandSpecs(websiteOperations).find((candidate) => candidate.noun === "build-requests" && candidate.verb === "submit")!;
    await submit.run(context(), parseCommand(submit, ["user-alice/examplegame", "--revision", "main", "--webgl"]));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "user-alice", project: "examplegame", revision: "main", webgl: true });
    expect(() => parseCommand(submit, ["user-alice/examplegame"])).toThrow(/--revision/);
    await submit.run(context(), parseCommand(submit, ["game", "--revision", "main", "--windows", "--no-linux", "--no-webgl"]));
    expect(run.mock.calls[1][2]).toMatchObject({ windows: true, linux: false, webgl: false });
  });

  it.each(["1.5", "2147483648", "-2147483649"])("rejects invalid GraphQL Int %s locally", value => {
    expect(() => coerce(value, "Int!")).toThrow(/32-bit integer/);
  });

  it("derives typed object inputs and required flags from the schema", async () => {
    const add = operationCommandSpecs(websiteOperations).find(s => s.noun === "builder-versions" && s.verb === "create")!;
    expect(() => parseCommand(add, ["--name", "unity"])).toThrow(/--spec is required/);
    await add.run(context({ namespace: "ws" }), parseCommand(add, ["--name", "unity", "--spec", '{"version":"6000.0.1f1"}']));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, name: "unity", spec: { version: "6000.0.1f1" } });
  });

  it("uses namespace defaults for history without a dummy positional target", async () => {
    const history = operationCommandSpecs(websiteOperations).find(s => s.noun === "build-requests" && s.verb === "history")!;
    await history.run(context({ namespace: "other" }), parseCommand(history, []));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "other" });
    expect(() => parseCommand(history, ["ignored-name"])).toThrow(/unexpected argument/);
  });

  it("lists and retires legacy runtime releases by namespace/name", async () => {
    const specs = operationCommandSpecs(websiteOperations);
    const documents = { legacyRuntimeReleases: "list" as any, retireLegacyRuntimeRelease: "retire" as any };
    const withDocuments = (global: Partial<CommandContext["global"]> = {}) => ({ ...context(global), documents });
    const list = specs.find(s => s.noun === "legacy-releases" && s.verb === "list")!;
    expect(list.positionals).toEqual([]);
    await list.run(withDocuments({ cluster: "c2" }), parseCommand(list, []));
    expect(run.mock.calls[0][2]).toEqual({ cluster: "c2" });
    const retire = specs.find(s => s.noun === "legacy-releases" && s.verb === "retire")!;
    expect(() => parseCommand(retire, [])).toThrow(/needs <target>/);
    await retire.run(withDocuments(), parseCommand(retire, ["appmana/legacygame"]));
    expect(run.mock.calls[1][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "appmana", name: "legacygame" });
    await retire.run(withDocuments(), parseCommand(retire, ["c2/user-1/towerdefense-unity-deployment"]));
    expect(run.mock.calls[2][2]).toEqual({ cluster: "c2", namespace: "user-1", name: "towerdefense-unity-deployment" });
    expect(run.mock.calls.map(call => call[1])).toEqual(["list", "retire", "retire"]);
  });

  it("resolves a namespace target as a namespace, not a discarded resource name", async () => {
    const list = operationCommandSpecs(websiteOperations).find(s => s.noun === "moderation" && s.verb === "list")!;
    await list.run(context(), parseCommand(list, ["team"]));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "team" });
    await list.run(context(), parseCommand(list, ["c2/team"]));
    expect(run.mock.calls[1][2]).toEqual({ cluster: "c2", namespace: "team" });
    await expect(list.run(context({ namespace: "different" }), parseCommand(list, ["team"]))).rejects.toThrow(/--namespace/);
  });

  it("routes pipeline-runs, task-runs, and pods list from workspace control namespaces to -build/-runtime and supports --project", async () => {
    const specs = operationCommandSpecs(websiteOperations);
    const pipelineRuns = specs.find(s => s.noun === "pipeline-runs" && s.verb === "list")!;
    const taskRuns = specs.find(s => s.noun === "task-runs" && s.verb === "list")!;
    const pods = specs.find(s => s.noun === "pods" && s.verb === "list")!;

    await pipelineRuns.run(context(), parseCommand(pipelineRuns, []));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "ws-build" });

    await pipelineRuns.run(
      context({ namespace: "user-00000000-0000-4000-8000-000000000001" }),
      parseCommand(pipelineRuns, ["--project", "games-example", "--label-selector", "tekton.dev/pipeline=unity-webgl"]),
    );
    expect(run.mock.calls[1][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "user-00000000-0000-4000-8000-000000000001-build",
      labelSelector: "tekton.dev/pipeline=unity-webgl,build.appmana.com/project=games-example",
    });

    await taskRuns.run(
      context({ namespace: "user-00000000-0000-4000-8000-000000000001-build" }),
      parseCommand(taskRuns, ["--project", "games-example"]),
    );
    expect(run.mock.calls[2][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "user-00000000-0000-4000-8000-000000000001-build",
      labelSelector: "build.appmana.com/project=games-example",
    });

    await pipelineRuns.run(context({ namespace: "appmana" }), parseCommand(pipelineRuns, []));
    expect(run.mock.calls[3][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "appmana" });

    await pods.run(context({ namespace: "user-00000000-0000-4000-8000-000000000001" }), parseCommand(pods, []));
    expect(run.mock.calls[4][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "user-00000000-0000-4000-8000-000000000001-runtime",
    });
  });
});
