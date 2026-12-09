import { authorizeRepository, githubApproval, linkedGitHubAccount } from "./github-onboarding";
import { execFileSync } from "node:child_process";
import { CliError, usageError } from "../errors";
import { parseGitHubRemote, repositoryUrl, type GitHubRepository } from "../git/github-repository";
import { parseTarget } from "../target";
import { runOperation } from "./manual";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

const API_VERSION = "build.appmana.com/v1alpha1";
const LFS_CONFIG = ".lfsconfig";

const parseRepositoryScope = (scope: string | undefined): GitHubRepository | undefined => {
  if (!scope) return undefined;
  const trimmed = scope.trim().replace(/\/+$/, "");
  try {
    return parseGitHubRemote(trimmed);
  } catch {
    const match = /^([a-z0-9-]+)\/([a-z0-9._-]+)$/i.exec(trimmed);
    const name = match?.[2].replace(/\.git$/i, "");
    if (!match || !name || name === "." || name === "..") return undefined;
    return { owner: match[1], repository: name };
  }
};

const sameRepository = (candidate: string | undefined, wanted: GitHubRepository): boolean => {
  const parsed = parseRepositoryScope(candidate);
  return Boolean(
    parsed
      && parsed.owner.toLowerCase() === wanted.owner.toLowerCase()
      && parsed.repository.toLowerCase() === wanted.repository.toLowerCase(),
  );
};

/** The name the operator derives for a repository's LfsRepository: a DNS label from owner and repository. */
export const lfsRepositoryNameFor = ({ owner, repository }: GitHubRepository): string =>
  `${owner}-${repository}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 63).replace(/-+$/, "");

export const lfsUrlOf = (contents: string): string | undefined =>
  /\[lfs\][^[]*?^\s*url\s*=\s*(\S+)/ms.exec(contents)?.[1];

export const redactLfsUrl = (url: string): string => url.replace(/^([a-z]+:\/\/[^:@/]+:)[^@]*@/i, "$1***@");

type GitResult = { status: number; stdout: string; stderr: string };

const git = (cwd: string, args: string[]): GitResult => {
  try {
    const stdout = execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    return { status: 0, stdout: stdout.trimEnd(), stderr: "" };
  } catch (error) {
    const failure = error as { status?: number | null; stdout?: string; stderr?: string; message?: string };
    if (typeof failure.status !== "number") throw new CliError("ERROR", `git ${args[0]}: ${failure.message ?? String(error)}`);
    return { status: failure.status, stdout: String(failure.stdout ?? "").trimEnd(), stderr: String(failure.stderr ?? "").trim() };
  }
};

const mustGit = (cwd: string, args: string[]): string => {
  const result = git(cwd, args);
  if (result.status !== 0) throw new CliError("ERROR", `git ${args.join(" ")} failed: ${result.stderr || result.stdout}`);
  return result.stdout;
};

export type IntegrationAction = "unchanged" | "fast-forwarded" | "merged";

/**
 * Bring the operator's `.lfsconfig` commit on `<remote>/<branch>` into the
 * checkout's current branch. An identical committed file is left alone, a
 * branch that is merely behind is fast-forwarded, and anything else is merged,
 * including a remote root the local history does not share (an empty
 * repository the operator initialised). The remote `.lfsconfig` wins over a
 * committed legacy one; every other conflict aborts the merge untouched.
 */
export const integrateRemoteLfsConfig = (cwd: string, remote: string, branch: string): { action: IntegrationAction; contents: string } => {
  mustGit(cwd, ["fetch", "--quiet", remote, branch]);
  if (git(cwd, ["cat-file", "-e", `FETCH_HEAD:${LFS_CONFIG}`]).status !== 0) {
    throw new CliError("ERROR", `${remote}/${branch} carries no ${LFS_CONFIG}; the operator has not committed it yet`);
  }
  const remoteBlob = mustGit(cwd, ["rev-parse", `FETCH_HEAD:${LFS_CONFIG}`]);
  const contents = mustGit(cwd, ["show", `FETCH_HEAD:${LFS_CONFIG}`]) + "\n";
  const localBlob = git(cwd, ["rev-parse", "--verify", "--quiet", `HEAD:${LFS_CONFIG}`]);
  if (localBlob.status === 0 && localBlob.stdout === remoteBlob) return { action: "unchanged", contents };
  const unborn = git(cwd, ["rev-parse", "--verify", "--quiet", "HEAD"]).status !== 0;
  if (unborn || git(cwd, ["merge-base", "--is-ancestor", "HEAD", "FETCH_HEAD"]).status === 0) {
    mustGit(cwd, ["merge", "--quiet", "--ff-only", "FETCH_HEAD"]);
    return { action: "fast-forwarded", contents };
  }
  const dirty = mustGit(cwd, ["status", "--porcelain", "--", LFS_CONFIG]);
  if (dirty) throw new CliError("ERROR", `${LFS_CONFIG} has uncommitted changes; commit or discard them first`);
  const unrelated = git(cwd, ["merge-base", "HEAD", "FETCH_HEAD"]).status !== 0;
  const merge = git(cwd, [
    "merge", "--quiet", "--no-ff", "--no-commit", ...(unrelated ? ["--allow-unrelated-histories"] : []),
    "-m", `Merge ${remote}/${branch}: AppMana Git LFS configuration`, "FETCH_HEAD",
  ]);
  if (merge.status !== 0) {
    const conflicts = mustGit(cwd, ["diff", "--name-only", "--diff-filter=U"]).split("\n").filter(Boolean);
    if (conflicts.length !== 1 || conflicts[0] !== LFS_CONFIG) {
      git(cwd, ["merge", "--abort"]);
      throw new CliError("ERROR", `merging ${remote}/${branch} conflicts in ${conflicts.join(", ") || "the working tree"}; resolve it and run this again`);
    }
    mustGit(cwd, ["checkout", "FETCH_HEAD", "--", LFS_CONFIG]);
    mustGit(cwd, ["add", "--", LFS_CONFIG]);
  }
  mustGit(cwd, ["commit", "--quiet", "--no-edit"]);
  return { action: "merged", contents };
};

/** An LFS endpoint without credentials, case-folded where URLs are case-insensitive. */
const endpointOf = (url: string): string => {
  const parsed = new URL(url.trim());
  return `${parsed.protocol}//${parsed.host.toLowerCase()}${parsed.pathname.replace(/\/+$/, "")}`;
};

/**
 * Git config keys git-lfs prefers over a committed `.lfsconfig` that name a
 * different endpoint than `committed`. A stale one sends pushes to storage
 * no clone reads from.
 */
export const conflictingLfsOverrides = (cwd: string, remote: string, committed: string): { key: string; value: string; origin: string }[] => {
  const wanted = endpointOf(committed);
  const conflicts: { key: string; value: string; origin: string }[] = [];
  for (const key of ["lfs.url", "lfs.pushurl", `remote.${remote}.lfsurl`, `remote.${remote}.lfspushurl`]) {
    const result = git(cwd, ["config", "--show-origin", "--get-all", key]);
    if (result.status !== 0) continue;
    for (const line of result.stdout.split("\n").filter(Boolean)) {
      const separator = line.indexOf("\t");
      const origin = line.slice(0, separator).replace(/^file:/, "");
      const value = line.slice(separator + 1);
      let same = false;
      try {
        same = endpointOf(value) === wanted;
      } catch {
        same = false;
      }
      if (!same) conflicts.push({ key, value, origin });
    }
  }
  return conflicts;
};

const refuseLfsOverrides = (cwd: string, remote: string, committed: string) => {
  const conflicts = conflictingLfsOverrides(cwd, remote, committed);
  if (conflicts.length === 0) return;
  const local = (origin: string) => origin === ".git/config" || origin.endsWith("/.git/config");
  throw new CliError(
    "ERROR",
    `git config overrides the committed Git LFS endpoint ${committed}, so git-lfs would push objects elsewhere: `
      + conflicts.map(({ key, value, origin }) => `${key} = ${redactLfsUrl(value)} (${origin})`).join("; ")
      + ". Remove them with: "
      + conflicts.map(({ key, origin }) => (local(origin) ? `git config --unset-all ${key}` : `git config --file ${origin} --unset-all ${key}`)).join(" && "),
  );
};

type Condition = { type?: string; status?: string; reason?: string; message?: string };
type LfsRepository = {
  metadata: { name: string; namespace?: string; generation?: string | number };
  spec: { source?: { provider?: string; revision?: string; git?: { repository?: string }; credentialBindingRef?: { name: string } }; unlimited?: boolean };
  status?: {
    observedGeneration?: string | number; phase?: string; conditions?: Condition[];
    lfsConfiguration?: { managed?: boolean; unlimited?: boolean; repository?: string; revision?: string; commitUrl?: string; url?: string };
  };
};
type Binding = {
  metadata?: { name?: string; deletionTimestamp?: string | null; annotations?: Record<string, string> | null };
  spec?: { provider?: string; accountRef?: string; repositoryScope?: string };
  status?: { phase?: string; conditions?: Condition[] };
};

const blocker = (resource: LfsRepository): Condition | undefined =>
  (resource.status?.conditions ?? []).find((condition) => condition.status === "False" && condition.message);

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const waitForProvisioning = async (
  context: CommandContext, variables: { cluster: string; namespace: string; name: string }, branch: string,
  options: { timeoutMs: number; intervalMs: number; repository: string; noBrowser: boolean },
): Promise<LfsRepository> => {
  const started = Date.now();
  let last: LfsRepository | undefined;
  const show = githubApproval(context, options.noBrowser);
  let authorized = false;
  let nextCheck = 0;
  for (;;) {
    last = (await runOperation(context, context.documents.cliReadBuildNamespacedLfsRepository, variables)) as LfsRepository;
    const status = last.status ?? {};
    const caughtUp = Number(status.observedGeneration ?? 0) >= Number(last.metadata.generation ?? 0);
    const lfs = status.lfsConfiguration;
    // Ready means the committed endpoint serves every LFS object of the
    // branch's history; a configured but unverified or relocating repository is not done.
    if (caughtUp && status.phase === "Ready" && lfs?.managed && lfs.unlimited && lfs.revision === branch) return last;
    const problem = blocker(last);
    const sourceDenied = problem && /platform-approved workspace grant|linked GitHub account, repository permissions|GitHub App installation does not cover/.test(problem.message ?? "");
    if (sourceDenied && !authorized && Date.now() >= nextCheck) {
      authorized = await authorizeRepository(context, { cluster: variables.cluster, namespace: variables.namespace, repository: options.repository }, show);
      nextCheck = Date.now() + 10_000;
      if (authorized) context.log("GitHub access confirmed. Waiting for the operator to commit .lfsconfig.");
    }
    if (!sourceDenied && status.phase === "Failed" && problem && problem.reason !== "DependencyNotReady") {
      throw new CliError("ERROR", `the operator reports ${variables.namespace}/${variables.name} failed (${problem.reason}): ${problem.message}`);
    }
    if (Date.now() - started >= options.timeoutMs) {
      if (sourceDenied && !authorized) throw new CliError("FORBIDDEN", `Timed out waiting for GitHub access to ${options.repository}. Run lfs provision again to resume.`);
      throw new CliError("ERROR", `timed out waiting for the operator to configure LFS on ${variables.namespace}/${variables.name}` + (problem ? `: ${problem.message}` : ""));
    }
    if (problem && !sourceDenied) context.log(`waiting: ${problem.message}`);
    await (context.sleep ?? sleep)(Math.min(options.intervalMs, Math.max(0, started + options.timeoutMs - Date.now())));
  }
};

const scopeOwnerOf = (scope: string | undefined): string | undefined => parseRepositoryScope(scope)?.owner;

/**
 * Enrollment records organization/owner grants as `owner.casefold()`. Normalize
 * any accountRef that names the repository owner case-insensitively to lowercase
 * while preserving distinct linked personal logins.
 */
const normalizeAccountRef = (accountRef: string, repository: GitHubRepository): string => {
  const trimmed = accountRef.trim();
  return trimmed.toLowerCase() === repository.owner.toLowerCase()
    ? repository.owner.toLowerCase()
    : trimmed;
};

/**
 * Select the GitHub login the workspace already binds, falling back to the
 * caller's linked GitHub login on appmana.com. Never guesses `repository.owner`:
 * an organization name is not a linked GitHub login unless `sourceIdentityStatus`
 * or a non-placeholder workspace binding explicitly binds it.
 */
const defaultGitHubAccount = async (
  context: CommandContext,
  github: Binding[],
  show: ReturnType<typeof githubApproval>,
): Promise<string> => {
  const healthy = github.filter((item) => !item.metadata?.deletionTimestamp && item.status?.phase !== "Failed");
  const active = healthy.some((item) => item.status?.phase === "Ready")
    ? healthy.filter((item) => item.status?.phase === "Ready")
    : healthy;
  const nonPlaceholder = active
    .map((item) => ({
      ref: item.spec!.accountRef!.trim(),
      scopeOwner: scopeOwnerOf(item.spec?.repositoryScope),
      legacyImport: Boolean(item.metadata?.annotations?.["build.appmana.com/import-bundle-id"]),
    }))
    .filter(({ ref, scopeOwner, legacyImport }) => {
      if (!ref) return false;
      const lowerRef = ref.toLowerCase();
      const lowerOwner = scopeOwner?.toLowerCase();
      if (lowerOwner && lowerRef === `github-${lowerOwner}`) return false;
      if (legacyImport && lowerOwner && lowerRef === lowerOwner) return false;
      return true;
    });
  // A binding whose accountRef differs from its repositoryScope owner (e.g.
  // octocat on AppMana/*) is unambiguously a bound personal login, never
  // a copied org name. Prefer those over org-equal refs when present.
  const crossOwner = nonPlaceholder.filter(
    ({ ref, scopeOwner }) => scopeOwner !== undefined && ref.toLowerCase() !== scopeOwner.toLowerCase(),
  );
  const pool = crossOwner.length > 0 ? crossOwner : nonPlaceholder;
  const counts = new Map<string, { canonical: string; count: number }>();
  for (const { ref } of pool) {
    const key = ref.toLowerCase();
    const entry = counts.get(key);
    if (entry) entry.count += 1;
    else counts.set(key, { canonical: ref, count: 1 });
  }
  if (counts.size === 1) return [...counts.values()][0].canonical;

  const linked = await linkedGitHubAccount(context, counts.size === 0 ? show : undefined);
  if (linked) {
    return counts.get(linked.toLowerCase())?.canonical ?? linked;
  }
  if (counts.size > 1) {
    const sorted = [...counts.values()].sort((a, b) => b.count - a.count);
    if (sorted[0].count > sorted[1].count) return sorted[0].canonical;
    throw usageError("Workspace binds multiple GitHub accounts; pass --account <login>.");
  }
  throw new CliError("FORBIDDEN", "Workspace has no linked GitHub account; link GitHub on appmana.com or pass --account <login>.");
};

/** The workspace's GitHub binding for this repository, or a new one for the account the workspace already uses. */
const bindingFor = async (
  context: CommandContext,
  cluster: string,
  namespace: string,
  repository: GitHubRepository,
  name: string,
  account: string | undefined,
  show: ReturnType<typeof githubApproval>,
  preferredBindingName?: string,
): Promise<string> => {
  const listed = (await runOperation(context, context.documents.cliListBuildNamespacedSourceCredentialBinding, { cluster, namespace })) as { items?: Binding[] };
  const github = (listed.items ?? []).filter((item) => item.spec?.provider === "github" && item.spec.accountRef);
  const bindingName = preferredBindingName ?? `${name}-source`;
  const matching = github.filter((item) => item.metadata?.name && sameRepository(item.spec?.repositoryScope, repository));
  if (account === undefined) {
    const healthyExisting = matching.find((item) => item.status?.phase !== "Failed");
    if (healthyExisting) return healthyExisting.metadata!.name!;
  } else {
    const normalizedExplicit = normalizeAccountRef(account, repository);
    const exactExisting = matching.find(
      (item) => item.spec?.accountRef === normalizedExplicit && item.status?.phase !== "Failed",
    );
    if (exactExisting) return exactExisting.metadata!.name!;
  }
  const resolvedAccount = normalizeAccountRef(account ?? await defaultGitHubAccount(context, github, show), repository);
  const repairable = matching.find((item) => item.metadata?.name === bindingName) ?? matching[0]
    ?? github.find((item) => item.metadata?.name === bindingName && sameRepository(item.spec?.repositoryScope, repository));
  if (repairable?.metadata?.name) {
    if (repairable.spec?.accountRef !== resolvedAccount) {
      await runOperation(context, context.documents.cliPatchBuildNamespacedSourceCredentialBinding, {
        cluster, namespace, name: repairable.metadata.name, input: { spec: { accountRef: resolvedAccount } },
      });
    }
    return repairable.metadata.name;
  }
  await runOperation(context, context.documents.createSourceCredentialBinding, {
    cluster, namespace,
    input: { apiVersion: API_VERSION, kind: "SourceCredentialBinding", metadata: { name: bindingName, namespace }, spec: { provider: "github", accountRef: resolvedAccount, repositoryScope: repositoryUrl(repository) } },
  });
  return bindingName;
};

const provision = async (context: CommandContext, parsed: ParsedCommand) => {
  const cwd = String(parsed.values.path ?? process.cwd());
  const remote = String(parsed.values.remote);
  const root = git(cwd, ["rev-parse", "--show-toplevel"]);
  if (root.status !== 0) throw usageError(`${cwd} is not inside a Git checkout`);
  const remoteUrl = git(cwd, ["remote", "get-url", remote]);
  if (remoteUrl.status !== 0) throw usageError(`remote ${remote} is not configured; add the GitHub remote first or pass --remote`);
  const repository = parseGitHubRemote(remoteUrl.stdout);
  const head = git(cwd, ["symbolic-ref", "--quiet", "--short", "HEAD"]);
  if (parsed.values.revision === undefined && head.status !== 0) throw usageError("HEAD is detached; check out the branch to publish or pass --revision");
  const branch = String(parsed.values.revision ?? head.stdout);
  const target = parseTarget(
    parsed.positionals[0],
    { cluster: context.config.cluster, namespace: context.config.namespace },
    { cluster: context.global.cluster, namespace: context.global.namespace },
    { requireNamespace: true },
  );
  const { cluster, namespace } = target;
  const noBrowser = Boolean(parsed.values["no-browser"]);
  const show = githubApproval(context, noBrowser);
  const explicitAccount = parsed.values.account !== undefined ? String(parsed.values.account) : undefined;
  // Provisioning LFS creates an LfsRepository: no project, build, runtime or route.
  const listed = (await runOperation(context, context.documents.cliListBuildNamespacedLfsRepository, { cluster, namespace })) as { items?: LfsRepository[] };
  const repositories = listed.items ?? [];
  const named = target.name ? repositories.find((item) => item.metadata.name === target.name) : undefined;
  if (named && !sameRepository(named.spec.source?.git?.repository, repository)) {
    const tracked = named.spec.source?.git?.repository;
    throw usageError(`LFS repository ${namespace}/${named.metadata.name} tracks ${tracked ? `${parseGitHubRemote(tracked).owner}/${parseGitHubRemote(tracked).repository}` : "another source"}, not ${repository.owner}/${repository.repository}`);
  }
  const existing = named ?? repositories.find((candidate) => sameRepository(candidate.spec.source?.git?.repository, repository));
  let name: string;
  let created = false;
  if (!existing) {
    name = target.name ?? lfsRepositoryNameFor(repository);
    const bindingName = await bindingFor(context, cluster, namespace, repository, name, explicitAccount, show);
    await runOperation(context, context.documents.cliCreateBuildNamespacedLfsRepository, {
      cluster, namespace,
      input: {
        apiVersion: API_VERSION, kind: "LfsRepository", metadata: { name, namespace },
        spec: { source: { provider: "git", git: { repository: repositoryUrl(repository) }, revision: branch, credentialBindingRef: { name: bindingName } }, unlimited: true },
      },
    });
    created = true;
  } else {
    name = existing.metadata.name;
    const currentBinding = existing.spec.source?.credentialBindingRef?.name;
    const desiredBinding = explicitAccount !== undefined || existing.status?.phase === "Failed"
      ? await bindingFor(context, cluster, namespace, repository, name, explicitAccount, show, currentBinding)
      : currentBinding;
    const needsBindingUpdate = Boolean(desiredBinding && desiredBinding !== currentBinding);
    if (existing.spec.unlimited !== true || existing.spec.source?.revision !== branch || needsBindingUpdate) {
      await runOperation(context, context.documents.cliPatchBuildNamespacedLfsRepository, {
        cluster, namespace, name,
        input: {
          spec: {
            unlimited: true,
            source: {
              revision: branch,
              ...(needsBindingUpdate ? { credentialBindingRef: { name: desiredBinding } } : {}),
            },
          },
        },
      });
    }
  }
  const ready = await waitForProvisioning(context, { cluster, namespace, name }, branch, {
    repository: `${repository.owner}/${repository.repository}`, noBrowser,
    timeoutMs: Number(parsed.values.timeout) * 1000, intervalMs: Number(parsed.values["poll-interval"]) * 1000,
  });
  const lfs = ready.status!.lfsConfiguration!;
  const checkout = parsed.values["skip-merge"] ? { action: "skipped" as const } : (() => {
    const result = integrateRemoteLfsConfig(cwd, remote, branch);
    const url = lfsUrlOf(result.contents);
    return { action: result.action, path: LFS_CONFIG, url: url ? redactLfsUrl(url) : undefined };
  })();
  if (lfs.url) refuseLfsOverrides(cwd, remote, lfs.url);
  return {
    lfsRepository: `${namespace}/${name}`,
    cluster,
    repository: `${repository.owner}/${repository.repository}`,
    revision: branch,
    created,
    lfs: { url: lfs.url, commitUrl: lfs.commitUrl },
    checkout,
  };
};

export const lfsCommands: CommandSpec[] = [
  {
    noun: "lfs", verb: "provision",
    summary: "Provision AppMana Git LFS for the GitHub repository this checkout pushes to and commit its .lfsconfig here.",
    positionals: [{ name: "target", description: "LfsRepository name, namespace/name or cluster/namespace/name; defaults to the one for this repository in your namespace" }],
    options: {
      remote: { type: "string", description: "Git remote that points at GitHub", default: "origin" },
      revision: { type: "string", description: "Branch the operator commits .lfsconfig to (default: the checked-out branch)" },
      account: { type: "string", description: "GitHub login for the binding (defaults to the login your workspace already binds)" },
      timeout: { type: "string", description: "Seconds to wait for the operator", default: "600" },
      "no-browser": { type: "boolean", description: "Print approval links without opening a browser" },
      "skip-merge": { type: "boolean", description: "Do not fetch and merge the operator's commit into this checkout" },
      path: { type: "string", description: "Checkout directory (default: the current directory)" },
      "poll-interval": { type: "string", default: "5", hidden: true },
    },
    run: provision,
  },
];
