import type { GeneratedArgument, GeneratedCommand } from "../__generated__/commands";
import { usageError } from "../errors";
import { parseTarget } from "../target";
import { readInput, runOperation } from "./manual";
import type { CommandContext, CommandSpec, OptionSpec, ParsedCommand } from "./registry";

/** Kubernetes list arguments that scripts rarely need; still accepted, just not advertised. */
const QUIET_FLAGS = new Set([
  "pretty", "allowWatchBookmarks", "sendInitialEvents", "resourceVersionMatch", "watch", "timeoutSeconds",
  "orphanDependents", "ignoreStoreReadErrorWithClusterBreakingPotential", "continue",
]);
const SHORT_FLAGS: Record<string, string> = { labelSelector: "l" };
const GLOBAL_FLAG_NAMES = new Set(["endpoint", "cluster", "namespace", "output", "admin", "verbose", "quiet", "help"]);

export const flagName = (argument: string) => argument.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

export const optionFor = (argument: GeneratedArgument): OptionSpec => ({
  type: argument.type.replace(/!$/, "") === "Boolean" ? "boolean" : "string",
  ...(SHORT_FLAGS[argument.name] ? { short: SHORT_FLAGS[argument.name] } : {}),
  ...(argument.description ? { description: argument.description } : {}),
  ...(QUIET_FLAGS.has(argument.name) ? { hidden: true } : {}),
  variable: argument.name,
});

/** Coerce one flag value to the GraphQL scalar the operation declares. */
export const coerce = (value: string | boolean | string[] | undefined, type: string): unknown => {
  if (value === undefined) return undefined;
  const scalar = type.replace(/[!\[\]]/g, "");
  if (scalar === "Int" || scalar === "Float") {
    const number = Number(value);
    if (!Number.isFinite(number)) throw usageError(`${value} is not a number`);
    if (scalar === "Int" && (!Number.isInteger(number) || number < -2147483648 || number > 2147483647)) {
      throw usageError(`${value} is not a GraphQL 32-bit integer`);
    }
    return number;
  }
  if (scalar === "Boolean") return value === true || value === "true";
  if (scalar === "JSON") return typeof value === "string" ? readInput(value, undefined) : value;
  return value;
};

const projectOf = (item: unknown): string | undefined =>
  (item as { spec?: { projectRef?: { name?: string } } })?.spec?.projectRef?.name;

const withApiVersionAndKind = (input: unknown, kind: string): unknown =>
  typeof input === "object" && input !== null && !Array.isArray(input)
    ? { apiVersion: "build.appmana.com/v1alpha1", kind, ...(input as Record<string, unknown>) }
    : input;

export const commandFromGenerated = (command: GeneratedCommand): CommandSpec => {
  const needsName = command.arguments.some((argument) => argument.role === "name");
  const needsInput = command.arguments.some((argument) => argument.role === "input" && argument.required);
  const isCreate = command.verb === "create";
  const options: Record<string, OptionSpec> = {};
  for (const argument of command.arguments) {
    if (argument.role !== "flag") continue;
    const name = flagName(argument.name);
    if (GLOBAL_FLAG_NAMES.has(name)) continue;
    options[name] = optionFor(argument);
  }
  if (command.arguments.some((argument) => argument.role === "input")) {
    const what = command.verb === "patch" ? "merge patch" : needsInput || isCreate ? "object" : "options";
    const inputType = command.arguments.find(argument => argument.role === "input")!.type;
    options.input = { type: "string", description: `The ${what} as JSON (${inputType}); inspect object fields with appmana schema input <type>` };
    options["from-file"] = { type: "string", short: "f", description: `Read the ${what} from a JSON or YAML file, or - for stdin` };
  }
  if (command.scope === "namespaced" && command.verb === "list") {
    options["all-namespaces"] = { type: "boolean", short: "A", description: "List across every namespace" };
  }
  if (command.projectFilter) options.project = { type: "string", description: "Only objects whose spec.projectRef names this project" };
  const verbSuffix = command.subresource ? ` (${command.subresource})` : command.collection ? " (collection)" : "";
  return {
    noun: command.noun,
    aliases: command.aliases,
    verb: command.verb + (command.subresource ? `-${command.subresource}` : command.collection ? "-all" : ""),
    summary: `${command.summary}${verbSuffix}`,
    positionals: needsName || (isCreate && command.scope !== "cluster") ? [{ name: "target", required: needsName }] : command.scope === "namespaced" ? [{ name: "target" }] : [],
    options,
    run: async (context: CommandContext, parsed: ParsedCommand) => {
      const target = parseTarget(
        parsed.positionals[0],
        { cluster: context.config.cluster, namespace: context.config.namespace ?? context.global.namespace },
        { cluster: context.global.cluster, namespace: context.global.namespace },
        { requireName: needsName, requireNamespace: command.scope === "namespaced" },
      );
      const variables: Record<string, unknown> = {};
      for (const argument of command.arguments) {
        switch (argument.role) {
          case "cluster": variables.cluster = target.cluster; break;
          case "namespace": variables.namespace = target.namespace; break;
          case "name": variables.name = target.name; break;
          case "input": {
            const raw = parsed.values.input as string | undefined;
            const file = parsed.values["from-file"] as string | undefined;
            if (raw === undefined && file === undefined) {
              if (argument.required) throw usageError(`${command.noun} ${command.verb}: --input <json> or --from-file <path> is required`);
              break;
            }
            const input = readInput(raw, file);
            variables.input = isCreate || command.verb === "replace" ? withApiVersionAndKind(input, command.kind) : input;
            break;
          }
          default: {
            const value = coerce(parsed.values[flagName(argument.name)], argument.type);
            if (value !== undefined) variables[argument.name] = value;
          }
        }
      }
      if (parsed.values["all-namespaces"]) {
        throw usageError(`use \`appmana ${command.noun} list -A\` through the all-namespaces command: appmana ${command.noun} list-all`);
      }
      const result = await runOperation(context, context.documents[command.operation], variables);
      const project = parsed.values.project as string | undefined;
      if (project && typeof result === "object" && result && Array.isArray((result as { items?: unknown[] }).items)) {
        return { ...(result as object), items: (result as { items: unknown[] }).items.filter((item) => projectOf(item) === project) };
      }
      return result;
    },
  };
};

/**
 * One command per generated field. `list` across all namespaces and the
 * namespaced `list` share a noun, so the all-namespaces form is exposed as
 * `list-all` and `list -A` forwards to it.
 */
export const generatedCommandSpecs = (commands: GeneratedCommand[]): CommandSpec[] => {
  const specs = new Map<string, CommandSpec>();
  for (const command of commands) {
    if (["WorkspaceMember", "WorkspaceAccess"].includes(command.kind)) continue;
    const spec = commandFromGenerated(command);
    if (command.scope === "all-namespaces") spec.verb = "list-all";
    specs.set(`${spec.noun} ${spec.verb}`, spec);
  }
  for (const spec of specs.values()) {
    const all = specs.get(`${spec.noun} list-all`);
    if (spec.verb === "list" && all) {
      const namespaced = spec.run;
      spec.run = (context, parsed) => parsed.values["all-namespaces"]
        ? all.run(context, { ...parsed, values: { ...parsed.values, "all-namespaces": undefined } })
        : namespaced(context, parsed);
    }
  }
  return [...specs.values()];
};
