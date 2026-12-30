import { membershipCommands } from "./commands/membership";
import { parseArgs } from "node:util";
import type { DocumentNode } from "graphql";
import { TokenStore } from "./auth/token-store";
import { personalNamespace } from "./auth/session";
import { documents as generatedDocuments, generatedCommands, websiteOperations } from "./__generated__/commands";
import { buildRequestCommands } from "./commands/build-requests";
import { generatedCommandSpecs } from "./commands/generated";
import { accountCommands } from "./commands/account";
import { accountModerationCommands } from "./commands/moderation";
import { harborCommands } from "./commands/harbor";
import { lfsCommands } from "./commands/lfs";
import { signalingHostCommands } from "./commands/signaling-host";
import { manualCommands } from "./commands/manual";
import { operationCommandSpecs } from "./commands/operation-table";
import { projectCommands } from "./commands/projects";
import { projectInitCommands } from "./commands/project-init";
import { projectDependencies } from "./commands/project-dependencies";
import { projectSettingsSyncCommands } from "./commands/project-settings-sync";
import { schemaCommands } from "./commands/schema";
import { sessionCommands } from "./commands/sessions";
import { unityCommands } from "./commands/unity";
import { CommandRegistry, GLOBAL_OPTIONS, helpFor, parseArgsOptions, parseCommand, type CommandContext, type CommandSpec } from "./commands/registry";
import { credentialsPath, loadConfig, OUTPUT_FORMATS, type OutputFormat } from "./config";
import { CliError, EXIT_CODES } from "./errors";
import { format } from "./output";
import { splitKindPath } from "./target";

/** Verbs a caller may put first, kubectl style: `appmana get build-projects/lbxx`. */
const GENERIC_VERBS = new Set(["get", "list", "create", "patch", "replace", "delete", "describe", "watch"]);

export type MainOptions = {
  registry?: CommandRegistry;
  documents?: Record<string, DocumentNode>;
  env?: Record<string, string | undefined>;
  stdout?: (text: string) => void;
  stderr?: (text: string) => void;
  fetchImpl?: CommandContext["fetchImpl"];
  sleep?: CommandContext["sleep"];
};

export const defaultRegistry = (extra: CommandSpec[] = []): CommandRegistry =>
  new CommandRegistry().add(projectDependencies, ...manualCommands, ...accountCommands, ...membershipCommands, ...accountModerationCommands, ...lfsCommands, ...signalingHostCommands, ...harborCommands, ...unityCommands, ...sessionCommands, ...generatedCommandSpecs(generatedCommands), ...operationCommandSpecs(websiteOperations), ...buildRequestCommands, ...projectCommands, ...projectInitCommands, ...projectSettingsSyncCommands, ...schemaCommands, ...extra);
export const defaultDocuments = generatedDocuments;

const VERB_ORDER = ["list", "list-all", "get", "get-status", "watch", "logs", "create", "replace", "replace-status", "patch", "patch-status", "delete", "delete-all"];
const sortVerbs = (verbs: string[]) => [...verbs].sort((a, b) => {
  const [ia, ib] = [VERB_ORDER.indexOf(a), VERB_ORDER.indexOf(b)];
  if (ia === -1 && ib === -1) return 0;
  if (ia === -1 || ib === -1) return ia === -1 ? 1 : -1;
  return ia - ib;
});

const overview = (registry: CommandRegistry): string => {
  const byNoun = new Map<string, string[]>();
  for (const spec of registry.list()) byNoun.set(spec.noun, [...(byNoun.get(spec.noun) ?? []), spec.verb || "(no verb)"]);
  const width = Math.max(...[...byNoun.keys()].map((noun) => noun.length)) + 2;
  const rows = [...byNoun.entries()].sort().map(([noun, verbs]) => `  ${noun.padEnd(width)}${sortVerbs(verbs.filter((v) => v !== "(no verb)")).join(", ")}`);
  return [
    "Usage: appmana <noun> <verb> [target] [options]",
    "       appmana <verb> <noun>[/<name>] [options]   (kubectl style)",
    "       appmana login | logout | whoami | config | graphql | account create",
    "       appmana accounts list | approve | reject | revoke | status | request-access",
    "",
    "Targets: name, namespace/name, or cluster/namespace/name; defaults come from config.",
    "",
    "Commands:", ...rows,
    "",
    "Global options:",
    ...Object.entries(GLOBAL_OPTIONS).map(([name, option]) => `  ${option.short ? `-${option.short}, ` : "    "}--${name}  ${option.description ?? ""}`),
  ].join("\n");
};

/** Reorder `verb noun[/name]` into `noun verb [name]`; anything else is returned untouched. */
export const normalizeInvocation = (args: string[], registry: CommandRegistry): string[] => {
  const parsed = parseArgs({ args, options: parseArgsOptions(GLOBAL_OPTIONS), allowPositionals: true, strict: false, tokens: true });
  const words = parsed.tokens.filter(token => token.kind === "positional");
  const [first, second] = words;
  if (!first || !second || !GENERIC_VERBS.has(first.value)) return args;
  const path = splitKindPath(second.value);
  const noun = registry.noun(path?.kind ?? second.value);
  if (!noun) return args;
  return args.flatMap((arg, index) => index === first.index
    ? [noun, first.value, ...(path ? [path.name] : [])]
    : index === second.index ? [] : [arg]);
};

export const main = async (argv: string[], options: MainOptions = {}): Promise<number> => {
  const stdout = options.stdout ?? ((text) => process.stdout.write(text + "\n"));
  const stderr = options.stderr ?? ((text) => process.stderr.write(text + "\n"));
  const env = options.env ?? process.env;
  const registry = options.registry ?? defaultRegistry();
  try {
    // Normalize verb-first invocations after any leading global options.
    // Keep the original options: dropping a leading namespace/endpoint could
    // silently send a mutation to the wrong workspace or API.
    const args = normalizeInvocation(argv, registry);
    const globalParse = parseArgs({ args, options: parseArgsOptions(GLOBAL_OPTIONS), allowPositionals: true, strict: false, tokens: true });
    const [noun, ...positionals] = globalParse.positionals;
    if (!noun) {
      stdout(overview(registry));
      return globalParse.values.help ? EXIT_CODES.OK : EXIT_CODES.USAGE;
    }
    const canonical = registry.noun(noun);
    if (!canonical) throw new CliError("USAGE", `unknown command ${noun}\n\n${overview(registry)}`);
    const verbless = registry.get(canonical, "");
    if (!verbless && globalParse.values.help && positionals.length === 0) {
      stdout([
        `Usage: appmana ${canonical} <verb> [options]`, "",
        ...registry.list().filter(command => command.noun === canonical)
          .map(command => `  ${command.verb}  ${command.summary}`),
        "", `Run appmana ${canonical} <verb> --help for arguments and options.`,
      ].join("\n"));
      return EXIT_CODES.OK;
    }
    const spec = verbless ?? (positionals[0] !== undefined ? registry.get(canonical, positionals[0]) : undefined);
    if (!spec) {
      throw new CliError("USAGE", `${canonical} needs a verb: ${registry.verbs(canonical).join(", ")}`);
    }
    // Strip only the command words, not global options before/between them.
    const commandIndices = new Set(globalParse.tokens.filter(token => token.kind === "positional")
      .slice(0, verbless ? 1 : 2).map(token => token.index));
    const commandArgs = args.filter((_, index) => !commandIndices.has(index));
    if (commandArgs.includes("--help") || commandArgs.includes("-h")) {
      stdout(helpFor(spec));
      return EXIT_CODES.OK;
    }
    const parsed = parseCommand(spec, commandArgs);
    const config = loadConfig(env);
    const store = new TokenStore(credentialsPath(env));
    if (!config.namespace) config.namespace = personalNamespace({ config, store, env });
    const output = (parsed.values.output as OutputFormat | undefined) ?? config.output;
    if (!OUTPUT_FORMATS.includes(output)) throw new CliError("USAGE", `--output must be one of ${OUTPUT_FORMATS.join(", ")}`);
    const context: CommandContext = {
      config,
      store,
      env,
      fetchImpl: options.fetchImpl,
      sleep: options.sleep,
      global: {
        cluster: parsed.values.cluster as string | undefined,
        namespace: parsed.values.namespace as string | undefined,
        endpoint: parsed.values.endpoint as string | undefined,
        admin: parsed.values.admin === true,
        verbose: parsed.values.verbose === true,
        quiet: parsed.values.quiet === true,
      },
      documents: options.documents ?? defaultDocuments,
      log: stderr,
    };
    const result = await spec.run(context, parsed);
    const text = format(result, output, { quiet: context.global.quiet });
    if (text) stdout(text);
    return EXIT_CODES.OK;
  } catch (error) {
    if (error instanceof CliError) {
      stderr(`appmana: ${error.message}`);
      if (error.details && (argv.includes("--verbose") || env.APPMANA_VERBOSE)) stderr(JSON.stringify(error.details, null, 2));
      return error.exitCode;
    }
    stderr(`appmana: ${error instanceof Error ? error.message : String(error)}`);
    return EXIT_CODES.ERROR;
  }
};
