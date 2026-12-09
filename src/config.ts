import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { usageError } from "./errors";

export const OUTPUT_FORMATS = ["json", "yaml", "table"] as const;
export type OutputFormat = (typeof OUTPUT_FORMATS)[number];

export type CliConfig = {
  endpoint: string;
  issuer: string;
  clientId: string;
  cluster: string;
  namespace?: string;
  output: OutputFormat;
};

export const DEFAULT_CONFIG: CliConfig = {
  endpoint: "https://appmana.com/graphql",
  issuer: "https://login.appmana.com/realms/appmana",
  clientId: "appmana-cli",
  cluster: "appmana-cluster-03",
  output: "json",
};

type Environment = Record<string, string | undefined>;

/** `$XDG_CONFIG_HOME/appmana`, `%APPDATA%\appmana` on Windows, else `~/.config/appmana`. */
export const configDirectory = (env: Environment = process.env, platform = process.platform): string => {
  if (env.APPMANA_CONFIG_DIR) return env.APPMANA_CONFIG_DIR;
  if (platform === "win32" && env.APPDATA) return join(env.APPDATA, "appmana");
  return join(env.XDG_CONFIG_HOME || join(homedir(), ".config"), "appmana");
};

export const configPath = (env: Environment = process.env) => join(configDirectory(env), "config.yaml");
export const credentialsPath = (env: Environment = process.env) =>
  env.APPMANA_CREDENTIALS_FILE ?? join(configDirectory(env), "credentials.json");

const ENVIRONMENT_OVERRIDES: Partial<Record<keyof CliConfig, string>> = {
  endpoint: "APPMANA_ENDPOINT",
  issuer: "APPMANA_ISSUER",
  clientId: "APPMANA_CLIENT_ID",
  cluster: "APPMANA_CLUSTER",
  namespace: "APPMANA_NAMESPACE",
  output: "APPMANA_OUTPUT",
};

export const readConfigFile = (path: string): Partial<CliConfig> => {
  let text: string;
  try {
    text = readFileSync(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
  const parsed = parse(text);
  if (parsed === null || parsed === undefined) return {};
  if (typeof parsed !== "object" || Array.isArray(parsed)) throw usageError(`${path} must be a mapping`);
  return parsed as Partial<CliConfig>;
};

export const loadConfig = (env: Environment = process.env): CliConfig => {
  const file = readConfigFile(configPath(env));
  const config: CliConfig = { ...DEFAULT_CONFIG, ...file };
  for (const [key, variable] of Object.entries(ENVIRONMENT_OVERRIDES) as [keyof CliConfig, string][]) {
    const value = env[variable];
    if (value) (config as Record<string, string>)[key] = value;
  }
  if (!OUTPUT_FORMATS.includes(config.output)) throw usageError(`output must be one of ${OUTPUT_FORMATS.join(", ")}`);
  return config;
};

export const saveConfigFile = (path: string, config: Partial<CliConfig>): void => {
  mkdirSync(join(path, ".."), { recursive: true, mode: 0o700 });
  writeFileSync(path, stringify(config), { mode: 0o600 });
};

export const CONFIG_KEYS = ["endpoint", "issuer", "clientId", "cluster", "namespace", "output"] as const;
