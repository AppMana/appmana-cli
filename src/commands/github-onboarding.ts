import { spawn } from "node:child_process";
import { parse } from "graphql";
import { CliError, usageError } from "../errors";
import { runOperation } from "./manual";
import type { CommandContext } from "./registry";

const githubInstall = "https://github.com/apps/appmana-build-source-managed/installations/new";
const linkAccount = "https://appmana.com/api/auth/account?section=linked-accounts&returnUri=%2Fdashboard";
const githubIdentity = parse("query GitHubEnrollmentIdentity { sourceIdentityStatus(provider: github) { linked accountRef } }");
const enroll = parse(`mutation AuthorizeLfsRepository($cluster: String!, $namespace: String!, $repository: String!) {
  buildToStreamEnrollSourceRepository(cluster: $cluster, namespace: $namespace, repository: $repository, permission: "write")
}`);

// Open only fixed platform destinations. The printed link also works over SSH.
function openApproval(url: string) {
  const [program, args] = process.platform === "darwin" ? ["open", [url]] as const :
    process.platform === "win32" ? ["rundll32.exe", ["url.dll,FileProtocolHandler", url]] as const : ["xdg-open", [url]] as const;
  const child = spawn(program, [...args], { detached: true, stdio: "ignore" });
  child.on("error", () => {});
  child.unref();
}

export function githubApproval(context: CommandContext, noBrowser: boolean) {
  const shown = new Set<string>();
  return (url: string, message: string) => {
    if (shown.has(url)) return;
    shown.add(url);
    context.log(`${message}\n${url}\nWaiting for approval. Leave this command running.`);
    if (!noBrowser && process.stderr.isTTY && !context.env.CI && !context.env.SSH_CONNECTION) openApproval(url);
  };
}

export async function linkedGitHubAccount(context: CommandContext, show?: ReturnType<typeof githubApproval>): Promise<string | undefined> {
  const identity = await runOperation(context, githubIdentity, {}) as { linked: boolean; accountRef?: string | null };
  if (!identity.linked && show) show(linkAccount, "Link the GitHub account that has access to the repository.");
  const login = identity.accountRef?.trim();
  return identity.linked && login ? login : undefined;
}

export async function ensureLinked(context: CommandContext, show: ReturnType<typeof githubApproval>) {
  const identity = await runOperation(context, githubIdentity, {}) as { linked: boolean };
  if (!identity.linked) show(linkAccount, "Link the GitHub account that has access to the repository.");
  return identity.linked;
}

export async function authorizeRepository(context: CommandContext, target: { cluster: string; namespace: string; repository: string },
  show: ReturnType<typeof githubApproval>) {
  if (!await ensureLinked(context, show)) return false;
  try {
    await runOperation(context, enroll, target);
    return true;
  } catch (error) {
    // Older brokers report an unavailable authorization service when an installation is missing.
    if (!approvalNeeded(error)) throw error;
    show(githubInstall, `Check GitHub write access and select ${target.repository} for the AppMana GitHub App. You can select multiple repositories in the same approval.`);
    return false;
  }
}

export function approvalNeeded(error: unknown) {
  return error instanceof CliError && /linked GitHub account must have access|Repository authorization is unavailable/.test(error.message);
}

export function githubApprovalWait(context: CommandContext, values: { timeout?: unknown }) {
  const seconds = Number(values.timeout ?? 600);
  if (!Number.isFinite(seconds) || seconds < 0) throw usageError("Use a nonnegative --timeout in seconds.");
  const deadline = Date.now() + seconds * 1000;
  return async (check: () => Promise<boolean>) => {
    while (!await check()) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) throw new CliError("FORBIDDEN", "Timed out waiting for GitHub approval. Run the command again to resume.");
      await (context.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms))))(Math.min(10_000, remaining));
    }
  };
}
