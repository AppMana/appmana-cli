import { parseArgs, type ParseArgsConfig } from "node:util";
import type { DocumentNode } from "graphql";
import type { CliConfig } from "../config";
import { usageError } from "../errors";
import type { TokenStore } from "../auth/token-store";
import type { FetchLike } from "../auth/device-flow";

export type OptionSpec = {
  type: "string" | "boolean";
  short?: string;
  multiple?: boolean;
  description?: string;
  required?: boolean;
  default?: string | boolean;
  /** Accepted but left out of help. */
  hidden?: boolean;
  /** Name of the operation variable this option feeds, when it differs from the flag. */
  variable?: string;
};

export type PositionalSpec = { name: string; description?: string; required?: boolean };

export type CommandContext = {
  config: CliConfig;
  store: TokenStore;
  env: Record<string, string | undefined>;
  fetchImpl?: FetchLike;
  /** Waits between polls; tests replace it. */
  sleep?: (ms: number) => Promise<void>;
  /** Global flags already parsed by main. */
  global: { cluster?: string; namespace?: string; admin?: boolean; verbose?: boolean; quiet?: boolean; endpoint?: string };
  /** Every generated operation by name, for the generic `operation run` escape hatch. */
  documents: Record<string, DocumentNode>;
  log: (line: string) => void;
};

export type ParsedCommand = { positionals: string[]; values: Record<string, string | boolean | string[] | undefined> };

export type CommandSpec = {
  noun: string;
  aliases?: string[];
  verb: string;
  summary: string;
  positionals?: PositionalSpec[];
  options?: Record<string, OptionSpec>;
  run: (context: CommandContext, parsed: ParsedCommand) => Promise<unknown>;
};

export const GLOBAL_OPTIONS: Record<string, OptionSpec> = {
  endpoint: { type: "string", description: "GraphQL endpoint (default from config)" },
  cluster: { type: "string", short: "c", description: "Kubernetes cluster name" },
  namespace: { type: "string", short: "n", description: "Workspace namespace" },
  output: { type: "string", short: "o", description: "json, yaml or table" },
  admin: { type: "boolean", description: "Ask for the admin role (cluster admin only)" },
  verbose: { type: "boolean", description: "Print GraphQL error details" },
  quiet: { type: "boolean", short: "q", description: "Print only resource names" },
  help: { type: "boolean", short: "h", description: "Show help" },
};

export const parseArgsOptions = (options: Record<string, OptionSpec>): NonNullable<ParseArgsConfig["options"]> =>
  Object.fromEntries(Object.entries(options).map(([name, spec]) => [name, {
    type: spec.type, ...(spec.short ? { short: spec.short } : {}), ...(spec.multiple ? { multiple: true } : {}),
  }]));

export const parseCommand = (spec: CommandSpec, args: string[]): ParsedCommand => {
  let parsed;
  try {
    parsed = parseArgs({
      args, options: parseArgsOptions({ ...GLOBAL_OPTIONS, ...spec.options }), allowPositionals: true, strict: true,
      // Node >=22.16 (the package minimum) supports --no-<boolean>.
      allowNegative: true,
    } as ParseArgsConfig);
  } catch (error) {
    throw usageError(`${spec.noun} ${spec.verb}: ${(error as Error).message}`);
  }
  const values: ParsedCommand["values"] = { ...parsed.values };
  for (const [name, option] of Object.entries(spec.options ?? {})) {
    if (values[name] === undefined && option.default !== undefined) values[name] = option.default;
    if (option.required && values[name] === undefined) throw usageError(`${spec.noun} ${spec.verb}: --${name} is required`);
  }
  const required = (spec.positionals ?? []).filter((positional) => positional.required).length;
  if (parsed.positionals.length < required) {
    throw usageError(`${spec.noun} ${spec.verb} needs ${(spec.positionals ?? []).map((p) => `<${p.name}>`).join(" ")}`);
  }
  if (parsed.positionals.length > (spec.positionals ?? []).length) {
    throw usageError(`${spec.noun} ${spec.verb}: unexpected argument ${parsed.positionals[(spec.positionals ?? []).length]}`);
  }
  return { positionals: parsed.positionals, values };
};

const optionLine = (name: string, spec: OptionSpec) =>
  `  ${spec.short ? `-${spec.short}, ` : "    "}--${name}${spec.type === "string" ? " <value>" : ""}${spec.multiple ? "..." : ""}` +
  `${spec.description ? `  ${spec.description}` : ""}${spec.required ? " (required)" : ""}`;

export const helpFor = (spec: CommandSpec): string => {
  const usage = ["appmana", spec.noun, spec.verb, ...(spec.positionals ?? []).map((p) => (p.required ? `<${p.name}>` : `[${p.name}]`))];
  const lines = [usage.join(" "), "", spec.summary];
  const options = Object.entries(spec.options ?? {}).filter(([, option]) => !option.hidden);
  if (options.length) lines.push("", "Options:", ...options.map(([name, option]) => optionLine(name, option)));
  lines.push("", "Global options:", ...Object.entries(GLOBAL_OPTIONS).map(([name, option]) => optionLine(name, option)));
  return lines.join("\n");
};

export class CommandRegistry {
  private readonly commands = new Map<string, CommandSpec>();
  private readonly nouns = new Map<string, string>();

  add(...specs: CommandSpec[]): this {
    for (const spec of specs) {
      this.commands.set(`${spec.noun} ${spec.verb}`, spec);
      this.nouns.set(spec.noun, spec.noun);
      for (const alias of spec.aliases ?? []) this.nouns.set(alias, spec.noun);
    }
    return this;
  }

  noun(name: string): string | undefined {
    return this.nouns.get(name);
  }

  get(noun: string, verb: string): CommandSpec | undefined {
    const canonical = this.nouns.get(noun);
    return canonical ? this.commands.get(`${canonical} ${verb}`) : undefined;
  }

  list(): CommandSpec[] {
    return [...this.commands.values()];
  }

  verbs(noun: string): string[] {
    const canonical = this.nouns.get(noun);
    return canonical ? this.list().filter((spec) => spec.noun === canonical).map((spec) => spec.verb) : [];
  }
}
