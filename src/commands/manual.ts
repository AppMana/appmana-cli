import { DEFAULT_DEVICE_SCOPE } from "../auth/device-flow";
import { readFileSync } from "node:fs";
import { parse as parseGraphQL } from "graphql";
import { credentialSummary, deviceLogin, decodeClaims, getAccessToken } from "../auth/session";
import { execute, rootField } from "../client/executor";
import { CONFIG_KEYS, configPath, readConfigFile, saveConfigFile, type CliConfig } from "../config";
import { usageError } from "../errors";
import type { CommandContext, CommandSpec } from "./registry";
export { unityCommands } from "./unity";

export const readInput = (value: string | undefined, file: string | undefined): unknown => {
  if (value !== undefined && file !== undefined) throw usageError("use either --input or --from-file, not both");
  if (value === undefined && file === undefined) throw usageError("--input <json> or --from-file <path> is required");
  const text = file !== undefined ? (file === "-" ? readFileSync(0, "utf8") : readFileSync(file, "utf8")) : value!;
  try {
    return JSON.parse(text);
  } catch {
    // Accept YAML documents from files; the operator writes YAML manifests.
    return (require("yaml") as typeof import("yaml")).parse(text);
  }
};

export const runOperation = async (context: CommandContext, document: Parameters<typeof execute>[0], variables: unknown) => {
  const token = await getAccessToken({ config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl });
  return rootField(await execute(document, variables, {
    endpoint: context.global.endpoint ?? context.config.endpoint, token, admin: context.global.admin, fetchImpl: context.fetchImpl, sleep: context.sleep,
  }));
};

/** Until the generated client lands this mirrors the website's `kubernetesIdentity` mutation. */
const identityDocument = parseGraphQL(`mutation kubernetesIdentity($cluster: String!) {
  createAuthenticationV1SelfSubjectReview(cluster: $cluster, input: {apiVersion: "authentication.k8s.io/v1", kind: "SelfSubjectReview"}) {
    status { userInfo { username groups } }
  }
}`);

export const manualCommands: CommandSpec[] = [
  {
    noun: "login", verb: "", summary: "Log in with the device grant and store the token for this user only.",
    options: { scope: { type: "string", description: "OAuth scopes to request", default: DEFAULT_DEVICE_SCOPE } },
    run: async (context, parsed) => {
      const credentials = await deviceLogin({
        config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl,
        scope: String(parsed.values.scope), log: context.log,
      });
      return credentialSummary(credentials, context.store.path);
    },
  },
  {
    noun: "logout", verb: "", summary: "Forget the stored token.",
    run: async (context) => { context.store.clear(); return { loggedOut: true }; },
  },
  {
    noun: "whoami", verb: "", summary: "Show the identity the CLI presents; --remote asks the cluster who it exchanged you into.",
    options: { remote: { type: "boolean", description: "Verify through the website and Kubernetes" } },
    run: async (context, parsed) => {
      const token = await getAccessToken({ config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl });
      const claims = decodeClaims(token);
      const local = { sub: claims.sub, email: claims.email, client: claims.azp, audience: claims.aud, expiresAt: claims.exp ? new Date(claims.exp * 1000).toISOString() : undefined };
      if (!parsed.values.remote) return local;
      const cluster = context.global.cluster ?? context.config.cluster;
      const remote = await runOperation(context, identityDocument, { cluster });
      // Required here because the moderation commands run their operations through this module.
      const { reportAccountAccess } = require("./moderation") as typeof import("./moderation");
      return { ...local, cluster, kubernetes: (remote as any)?.status?.userInfo, account: await reportAccountAccess(context, { request: false }) };
    },
  },
  {
    noun: "config", verb: "view", summary: "Show the effective configuration and where it comes from.",
    run: async (context) => ({ path: configPath(context.env), effective: context.config }),
  },
  {
    noun: "config", verb: "get", summary: "Print one configuration value.",
    positionals: [{ name: "key", required: true }],
    run: async (context, parsed) => {
      const key = parsed.positionals[0] as keyof CliConfig;
      if (!CONFIG_KEYS.includes(key)) throw usageError(`unknown key ${key}; one of ${CONFIG_KEYS.join(", ")}`);
      return context.config[key] ?? null;
    },
  },
  {
    noun: "config", verb: "set", summary: "Persist one configuration value (endpoint, issuer, clientId, cluster, namespace, output).",
    positionals: [{ name: "key", required: true }, { name: "value", required: true }],
    run: async (context, parsed) => {
      const [key, value] = parsed.positionals as [keyof CliConfig, string];
      if (!CONFIG_KEYS.includes(key)) throw usageError(`unknown key ${key}; one of ${CONFIG_KEYS.join(", ")}`);
      const path = configPath(context.env);
      const next = { ...readConfigFile(path), [key]: value };
      saveConfigFile(path, next);
      return { path, [key]: value };
    },
  },
  {
    noun: "graphql", verb: "", summary: "Run a GraphQL document from a file with your token.",
    options: {
      file: { type: "string", short: "f", description: "Path to a .graphql document, or - for stdin", required: true },
      variables: { type: "string", description: "Variables as JSON" },
    },
    run: async (context, parsed) => {
      const file = String(parsed.values.file);
      const document = parseGraphQL(file === "-" ? readFileSync(0, "utf8") : readFileSync(file, "utf8"));
      return runOperation(context, document, parsed.values.variables ? JSON.parse(String(parsed.values.variables)) : {});
    },
  },
  {
    noun: "operation", verb: "run", summary: "Run any generated website operation by name.",
    positionals: [{ name: "name", required: true }],
    options: { variables: { type: "string", description: "Variables as JSON" } },
    run: async (context, parsed) => {
      const name = parsed.positionals[0];
      const document = context.documents[name];
      if (!document) throw usageError(`unknown operation ${name}; run \`appmana operation list\``);
      return runOperation(context, document, parsed.values.variables ? JSON.parse(String(parsed.values.variables)) : {});
    },
  },
  {
    noun: "operation", verb: "list", summary: "List the generated website operations.",
    run: async (context) => Object.keys(context.documents).sort(),
  },
];
