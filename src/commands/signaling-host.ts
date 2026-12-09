import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { hostname } from "node:os";
import { join } from "node:path";
import { configDirectory } from "../config";
import { CliError, usageError } from "../errors";
import { parseTarget } from "../target";
import { runOperation } from "./manual";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

const API_VERSION = "build.appmana.com/v1alpha1";

type Condition = { status?: string; reason?: string; message?: string };
type Request = {
  metadata?: { name?: string; generation?: string | number };
  spec?: { deploymentRef?: { name?: string } };
  status?: {
    observedGeneration?: string | number; phase?: string; conditions?: Condition[];
    artifactId?: string; credential?: string; credentialId?: string; signalingAddress?: string;
    deploymentRef?: { name?: string; uid?: string };
  };
};

const label = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** One request per deployment and machine, so provisioning again on the same machine reuses its credential. */
export const requestNameFor = (deployment: string, machine: string = hostname()): string =>
  `${label(deployment).slice(0, 40)}-${label(machine)}`.slice(0, 63).replace(/-+$/, "");

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const waitForCredential = async (context: CommandContext, variables: { cluster: string; namespace: string; name: string },
  options: { timeoutMs: number; intervalMs: number }): Promise<Request> => {
  const started = Date.now();
  for (;;) {
    const request = (await runOperation(context, context.documents.cliReadBuildNamespacedSignalingHostCredential, variables)) as Request;
    const status = request.status ?? {};
    const caughtUp = Number(status.observedGeneration ?? 0) >= Number(request.metadata?.generation ?? 0);
    if (caughtUp && status.phase === "Ready" && status.credential && status.artifactId) return request;
    const problem = (status.conditions ?? []).find((condition) => condition.status === "False" && condition.message);
    if (caughtUp && status.phase === "Failed") {
      throw new CliError("ERROR", `the operator refused ${variables.namespace}/${variables.name}${problem ? ` (${problem.reason}): ${problem.message}` : ""}`);
    }
    if (Date.now() - started >= options.timeoutMs) {
      throw new CliError("ERROR", `timed out waiting for a signaling host credential for ${variables.namespace}/${variables.name}${problem ? `: ${problem.message}` : ""}`);
    }
    await sleep(options.intervalMs);
  }
};

/** Writes the credential readable by this user only, replacing any earlier one atomically. */
const writeCredential = (path: string, directory: string, credential: string) => {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const temporary = `${path}.${process.pid}.tmp`;
  writeFileSync(temporary, credential + "\n", { mode: 0o600 });
  renameSync(temporary, path);
};

const target = (context: CommandContext, positional: string | undefined) => parseTarget(
  positional,
  { cluster: context.config.cluster, namespace: context.config.namespace },
  { cluster: context.global.cluster, namespace: context.global.namespace },
  { requireNamespace: true },
);

const provision = async (context: CommandContext, parsed: ParsedCommand) => {
  const { cluster, namespace, name: deployment } = target(context, parsed.positionals[0]);
  if (!deployment) throw usageError("name the StreamingDeployment to host for");
  const name = String(parsed.values.name ?? requestNameFor(deployment));
  const listed = (await runOperation(context, context.documents.cliListBuildNamespacedSignalingHostCredential, { cluster, namespace })) as { items?: Request[] };
  const existing = (listed.items ?? []).find((item) => item.metadata?.name === name);
  if (existing && existing.spec?.deploymentRef?.name !== deployment) {
    throw usageError(`signaling host credential ${namespace}/${name} is for deployment ${existing.spec?.deploymentRef?.name}; pass another --name`);
  }
  if (!existing) {
    // Created with the user's own login: RBAC on the namespace decides who may host for its deployments.
    await runOperation(context, context.documents.cliCreateBuildNamespacedSignalingHostCredential, {
      cluster, namespace,
      input: { apiVersion: API_VERSION, kind: "SignalingHostCredential", metadata: { name, namespace }, spec: { deploymentRef: { name: deployment } } },
    });
  }
  const ready = await waitForCredential(context, { cluster, namespace, name }, {
    timeoutMs: Number(parsed.values.timeout) * 1000, intervalMs: Number(parsed.values["poll-interval"]) * 1000,
  });
  const status = ready.status!;
  const directory = join(configDirectory(context.env), "signaling-host", namespace);
  const credentialFile = parsed.values.out !== undefined ? String(parsed.values.out) : join(directory, `${name}.credential`);
  writeCredential(credentialFile, parsed.values.out !== undefined ? join(credentialFile, "..") : directory, status.credential!);
  return {
    request: `${namespace}/${name}`,
    cluster,
    deployment,
    artifactId: status.artifactId,
    credentialId: status.credentialId,
    signalingAddress: status.signalingAddress,
    credentialFile,
    unity: {
      env: { APPMANA_SIGNALING_CREDENTIAL_FILE: credentialFile },
      args: [`AppSettings:artifactId=${status.artifactId}`, `AppSettings:targetUrl=${status.signalingAddress}`],
    },
  };
};

const revoke = async (context: CommandContext, parsed: ParsedCommand) => {
  const { cluster, namespace, name } = target(context, parsed.positionals[0]);
  if (!name) throw usageError("name the signaling host credential to revoke");
  // Deleting the request revokes its credential at signaling.
  await runOperation(context, context.documents.cliDeleteBuildNamespacedSignalingHostCredential, { cluster, namespace, name });
  return { revoked: `${namespace}/${name}` };
};

export const signalingHostCommands: CommandSpec[] = [
  {
    noun: "signaling-host-credentials", verb: "provision",
    summary: "Get a credential to stream a StreamingDeployment from your own Unity editor or player, and save it for this user only.",
    positionals: [{ name: "deployment", description: "StreamingDeployment name, namespace/name or cluster/namespace/name" }],
    options: {
      name: { type: "string", description: "Request name (default: the deployment and this machine's name)" },
      out: { type: "string", description: "Credential file (default: <config>/signaling-host/<namespace>/<name>.credential)" },
      timeout: { type: "string", description: "Seconds to wait for the operator", default: "120" },
      "poll-interval": { type: "string", default: "2", hidden: true },
    },
    run: provision,
  },
  {
    noun: "signaling-host-credentials", verb: "revoke",
    summary: "Revoke a signaling host credential you provisioned.",
    positionals: [{ name: "target", description: "Request name, namespace/name or cluster/namespace/name" }],
    options: {},
    run: revoke,
  },
];
