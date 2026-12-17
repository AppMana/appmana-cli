import type { GeneratedArgument, WebsiteOperation } from "../__generated__/commands";
import { usageError } from "../errors";
import { parseTarget } from "../target";
import { coerce, flagName, optionFor } from "./generated";
import { readInput, runOperation } from "./manual";
import type { CommandContext, CommandSpec, OptionSpec, ParsedCommand } from "./registry";

/**
 * Hand-written website operations exposed as nouns and verbs. Only the
 * naming lives here; each operation's variables become flags from the
 * generated record, and variables named cluster, namespace, name or project
 * are filled from the target specifier.
 */
export type NamespaceRole = "build" | "runtime";

export type OperationCommand = {
  operation: string;
  noun: string;
  verb: string;
  aliases?: string[];
  summary: string;
  /** Variables the target specifier supplies: the name segment maps to this variable. */
  nameVariable?: string;
  /** Route workspace control namespaces (e.g. user-<uuid>) to their -build or -runtime sibling. */
  namespaceRole?: NamespaceRole;
  /** Optional label key populated by `--project <name>` onto `labelSelector`. */
  projectLabel?: string;
};

/**
 * Resolve a workspace control namespace to its `-build` or `-runtime` sibling
 * while preserving explicit non-workspace namespaces (such as `appmana`) and
 * already-suffixed namespaces (`-build`, `-runtime`, `-sandbox`).
 */
export const resolveWorkspaceNamespaceRole = (
  namespace: string | undefined,
  role: NamespaceRole,
  explicitNamespace = false,
): string | undefined => {
  if (!namespace) return namespace;
  if (
    namespace.endsWith("-build")
    || namespace.endsWith("-runtime")
    || namespace.endsWith("-sandbox")
    || namespace === "appmana"
    || namespace === "appmana-system"
  ) {
    return namespace;
  }
  if (!explicitNamespace || /^(user|team|org)-/i.test(namespace)) {
    return `${namespace}-${role}`;
  }
  return namespace;
};

export const OPERATION_COMMANDS: OperationCommand[] = [
  { operation: "createBuildProjectResources", noun: "projects", verb: "create", summary: "Create a project's BuildProject, StreamingDeployment and SourceCredentialBinding together." },
  { operation: "submitBuild", noun: "build-requests", verb: "submit", summary: "Build a project's revision for the targets flagged (--windows, --linux, --webgl), as the website's Build button does.", nameVariable: "project" },
  { operation: "submitBuild", noun: "projects", verb: "build", summary: "Submit a project build using the website's build operation.", nameVariable: "project" },
  { operation: "getWebglBuilds", noun: "projects", verb: "webgl-builds", summary: "A project's WebGL URLs with the build each plays, and the completed WebGL builds to choose from.", nameVariable: "project" },
  { operation: "selectWebglBuild", noun: "projects", verb: "select-webgl", summary: "Choose the published build a WebGL URL plays: --artifact or --publication pins one, --latest follows new builds. Applies to the project's own URL, or to one link with --link, where --latest plays the same build as the project's own URL.", nameVariable: "project" },
  { operation: "requestCandidateBuild", noun: "legacy-migrations", verb: "build-candidate", summary: "Trigger the candidate build for a migrated project.", nameVariable: "project" },
  { operation: "legacyRuntimeReleases", noun: "legacy-releases", verb: "list", summary: "Legacy Unity runtime HelmReleases left from the migration, with their pods and the StreamingDeployments now serving their projects (admin)." },
  { operation: "retireLegacyRuntimeRelease", noun: "legacy-releases", verb: "retire", summary: "Delete one legacy Unity runtime HelmRelease; operator-managed, GitOps-managed and other-chart releases are refused (admin).", nameVariable: "name" },
  { operation: "queryLogs", noun: "logs", verb: "query", summary: "Query build and runtime logs through the authorized Loki gateway." },
  { operation: "moderationQueue", noun: "moderation", verb: "queue", summary: "Entitlement requests awaiting review." },
  { operation: "workspaceModerationQueue", noun: "moderation", verb: "list", summary: "A workspace's moderation requests.", nameVariable: "namespace" },
  { operation: "reviewEntitlement", noun: "moderation", verb: "review", summary: "Approve or deny an entitlement request.", nameVariable: "name" },
  { operation: "requestEntitlement", noun: "moderation", verb: "request", summary: "Ask for an entitlement change." },
  { operation: "adminWorkspaces", noun: "workspaces", verb: "list", summary: "Every workspace with its quota and usage (admin)." },
  { operation: "updateWorkspaceQuota", noun: "workspaces", verb: "quota", summary: "Override a workspace's quota (admin).", nameVariable: "namespace" },
  { operation: "getWorkspaceMemberIdentity", noun: "users", verb: "get", summary: "Resolve a user by id.", nameVariable: "id" },
  { operation: "getBuilderVersions", noun: "builder-versions", verb: "list", summary: "Unity builder versions available on a cluster." },
  { operation: "createBuilderVersion", noun: "builder-versions", verb: "create", summary: "Register a Unity builder version." },
  { operation: "deleteBuilderVersion", noun: "builder-versions", verb: "delete", summary: "Remove a Unity builder version.", nameVariable: "name" },
  { operation: "getBuildRequests", noun: "build-requests", verb: "history", summary: "BuildRequests as the website's builds page lists them." },
  { operation: "getPipelineRuns", noun: "pipeline-runs", verb: "list", summary: "Tekton PipelineRuns of a project's build namespace.", namespaceRole: "build", projectLabel: "build.appmana.com/project" },
  { operation: "getTaskRuns", noun: "task-runs", verb: "list", summary: "Tekton TaskRuns of a project's build namespace.", namespaceRole: "build", projectLabel: "build.appmana.com/project" },
  { operation: "getPods", noun: "pods", verb: "list", summary: "Runtime pods as the deployment page shows them.", namespaceRole: "runtime" },
];

const TARGET_ROLES = new Set(["cluster", "namespace"]);

export const operationCommand = (entry: OperationCommand, operation: WebsiteOperation): CommandSpec => {
  const json = new Set(operation.variables.filter(variable => variable.json).map(variable => variable.name));
  const targetVariables = operation.variables.filter((variable) => TARGET_ROLES.has(variable.name) || variable.name === entry.nameVariable);
  const flags = operation.variables.filter((variable) => !targetVariables.includes(variable));
  const options: Record<string, OptionSpec> = {};
  for (const variable of flags) {
    const name = flagName(variable.name);
    options[name] = json.has(variable.name)
      ? { type: "string", description: `${variable.name} as JSON or @path to a JSON/YAML file (${variable.type})${variable.required ? "" : " (optional)"}; inspect object fields with appmana schema input <type>`, variable: variable.name, required: variable.required }
      : { ...optionFor(variable), ...(variable.required ? { required: true } : {}) };
  }
  if (entry.projectLabel && !options.project) {
    options.project = { type: "string", description: `Filter by ${entry.projectLabel} label` };
  }
  const needsName = !!entry.nameVariable && targetVariables.some((variable) => variable.name === entry.nameVariable);
  const needsNamespace = targetVariables.some((variable) => variable.name === "namespace" && variable.required);
  return {
    noun: entry.noun, verb: entry.verb, aliases: entry.aliases, summary: entry.summary,
    positionals: needsName ? [{ name: entry.nameVariable === "namespace" ? "namespace" : "target", required: true }] : [],
    options,
    run: async (context: CommandContext, parsed: ParsedCommand) => {
      const target = parseTarget(
        entry.nameVariable === "namespace" && parsed.positionals[0]
          ? `${parsed.positionals[0]}/_` : parsed.positionals[0],
        { cluster: context.config.cluster, namespace: context.config.namespace },
        { cluster: context.global.cluster, namespace: context.global.namespace },
        { requireName: needsName && entry.nameVariable !== "namespace", requireNamespace: needsNamespace },
      );
      const explicitNamespace = Boolean(context.global.namespace || parsed.positionals[0]?.includes("/"));
      const resolvedNamespace = entry.namespaceRole
        ? resolveWorkspaceNamespaceRole(target.namespace, entry.namespaceRole, explicitNamespace)
        : target.namespace;
      const variables: Record<string, unknown> = {};
      for (const variable of targetVariables) {
        variables[variable.name] = variable.name === "cluster" ? target.cluster : variable.name === "namespace" ? resolvedNamespace : target.name;
      }
      for (const variable of flags) {
        const raw = parsed.values[flagName(variable.name)];
        if (raw === undefined) continue;
        variables[variable.name] = json.has(variable.name) ? readJsonFlag(String(raw)) : coerce(raw, variable.type);
      }
      if (entry.projectLabel && parsed.values.project !== undefined) {
        const project = String(parsed.values.project).trim();
        if (!/^[a-z0-9]([-a-z0-9]*[a-z0-9])?$/i.test(project)) {
          throw usageError(`invalid --project name ${JSON.stringify(project)}`);
        }
        const selector = `${entry.projectLabel}=${project}`;
        variables.labelSelector = typeof variables.labelSelector === "string" && variables.labelSelector.trim()
          ? `${variables.labelSelector.trim()},${selector}`
          : selector;
      }
      return runOperation(context, context.documents[entry.operation], variables);
    },
  };
};

/** `@path` reads a file; anything else is parsed as JSON. */
const readJsonFlag = (value: string): unknown => value.startsWith("@") ? readInput(undefined, value.slice(1)) : readInput(value, undefined);

export const operationCommandSpecs = (operations: WebsiteOperation[]): CommandSpec[] => {
  const byName = new Map(operations.map((operation) => [operation.name, operation]));
  return OPERATION_COMMANDS.flatMap((entry) => {
    const operation = byName.get(entry.operation);
    if (!operation) throw usageError(`operation table names ${entry.operation}, which the website no longer defines`);
    return [operationCommand(entry, operation)];
  });
};

export const argumentSummary = (argument: GeneratedArgument) => `${argument.name}: ${argument.type}`;
