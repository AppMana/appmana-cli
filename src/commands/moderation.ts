import { parse } from "graphql";
import { getAccessToken } from "../auth/session";
import { execute } from "../client/executor";
import { CliError, usageError } from "../errors";
import { runOperation } from "./manual";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

/**
 * Account moderation. An account's request for cluster access is its WorkspaceClaim `user-<sub>`; the operator
 * provisions a workspace only while the latest entry of `status.moderation.decisions` is Approved. Every command
 * runs as the logged-in user, and Kubernetes admission decides who may record a decision and which one.
 */
const STATES = ["Pending", "Approved", "Rejected", "Revoked"] as const;
type Outcome = "Approved" | "Rejected" | "Revoked";
type State = (typeof STATES)[number];
type Decision = { outcome: Outcome; reviewer: string; reason: string; observedGeneration: number | string };
type Claim = {
  metadata?: { name?: string; namespace?: string; uid?: string; resourceVersion?: string; generation?: number | string; creationTimestamp?: string };
  spec?: { principal?: string; requester?: unknown };
  status?: {
    requester?: { email?: string | null; emailVerified?: boolean | null; accountCreatedAt?: string | null } | null;
    namespaces?: { control?: string } | null;
    conditions?: ({ type?: string; status?: string; message?: string } | null)[] | null;
    moderation?: { decisions?: (Decision | null)[] | null } | null;
  } | null;
};

export type AccountAccess = { account: string; state: State | "NotRequested" | "Unverified"; reason?: string; workspace?: "ready" | "provisioning" };

const cluster = (context: CommandContext) => context.global.cluster ?? context.config.cluster;
const decisionsOf = (claim: Claim) => (claim.status?.moderation?.decisions ?? []).filter((decision): decision is Decision => Boolean(decision));
const subjectOf = (principal: string) => principal.slice(principal.lastIndexOf(principal.includes("#") ? "#" : ":") + 1);

/** The latest decision decides; a workspace provisioned before moderation is approved without one. */
const moderationOf = (claim: Claim): { state: State; reason?: string } => {
  const latest = decisionsOf(claim).at(-1);
  if (latest) return { state: latest.outcome, reason: latest.reason };
  const approved = claim.status?.conditions?.find((condition) => condition?.type === "Approved");
  if (approved ? approved.status === "True" : Boolean(claim.status?.namespaces?.control)) return { state: "Approved", reason: approved?.message };
  return { state: "Pending" };
};

/** The email, whether it is verified and the account's age are what the realm attested when the claim was filed. */
const row = (claim: Claim) => {
  const requester = claim.status?.requester;
  return {
    account: claim.metadata?.name, email: requester?.email ?? undefined, emailVerified: requester ? requester.emailVerified === true : undefined,
    registered: requester?.accountCreatedAt ?? undefined, subject: subjectOf(claim.spec?.principal ?? ""),
    ...moderationOf(claim), requested: claim.metadata?.creationTimestamp, decisions: decisionsOf(claim).length,
  };
};

const listClaims = async (context: CommandContext): Promise<Claim[]> => {
  const list = (await runOperation(context, context.documents.accountClaims, { cluster: cluster(context) })) as { items?: (Claim | null)[] };
  return (list?.items ?? []).filter((claim): claim is Claim => Boolean(claim))
    .sort((a, b) => String(a.metadata?.creationTimestamp).localeCompare(String(b.metadata?.creationTimestamp)));
};

/** An account is named by its claim (`user-<sub>`), its subject or its email. */
const findClaim = (claims: Claim[], account: string): Claim => {
  const matches = claims.filter((claim) => claim.metadata?.name === account || claim.metadata?.name === `user-${account}`
    || claim.status?.requester?.email?.toLowerCase() === account.toLowerCase());
  if (!matches.length) throw usageError(`no account ${account}; run \`appmana accounts list --state all\``);
  if (matches.length > 1) throw usageError(`${matches.length} accounts match ${account}: ${matches.map((claim) => claim.metadata?.name).join(", ")}; name one by its claim`);
  return matches[0];
};

const kubernetesUsername = async (context: CommandContext): Promise<string> => {
  const review = (await runOperation(context, context.documents.kubernetesIdentity, { cluster: cluster(context) })) as { status?: { userInfo?: { username?: string } } };
  const username = review?.status?.userInfo?.username;
  if (!username) throw new CliError("ERROR", "could not identify the authenticated Kubernetes user");
  return username;
};

const SYNC_ACCOUNT_ELIGIBILITY_MUTATION = parse(`
  mutation SyncAccountEligibility($subject: String!) {
    syncAccountEligibility(subject: $subject)
  }
`);

const ACCOUNT_ACCESS_QUERY = parse(`
  query AccountAccess {
    accountAccess {
      account
      state
      reason
      claim
      namespace
    }
  }
`);

const REQUEST_ACCOUNT_ACCESS_MUTATION = parse(`
  mutation RequestAccountAccess {
    requestAccountAccess {
      account
      state
      reason
      claim
      namespace
    }
  }
`);

const graphqlEndpoint = (context: CommandContext) =>
  new URL("/graphql", context.global.endpoint ?? context.config.endpoint).toString();

const syncEligibility = async (context: CommandContext, claim: Claim) => {
  const token = await getAccessToken({ config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl });
  try {
    const data = await execute<{ syncAccountEligibility: boolean }, { subject: string }>(
      SYNC_ACCOUNT_ELIGIBILITY_MUTATION,
      { subject: subjectOf(claim.spec?.principal ?? "") },
      { endpoint: graphqlEndpoint(context), token, fetchImpl: context.fetchImpl, sleep: context.sleep },
    );
    if (!data?.syncAccountEligibility) throw new Error("Access decision was not applied");
  } catch (error) {
    if (error instanceof CliError && error.code === "UNAUTHENTICATED") throw error;
    throw new CliError(
      "ERROR",
      "Decision recorded, but access was not updated. Run `appmana accounts sync-access <account>` to retry the current decision.",
    );
  }
};

const decide = (outcome: Outcome) => async (context: CommandContext, parsed: ParsedCommand) => {
  const stated = typeof parsed.values.reason === "string" ? parsed.values.reason.trim() : "";
  if (!stated && outcome !== "Approved") throw usageError(`accounts ${outcome === "Rejected" ? "reject" : "revoke"}: --reason is required`);
  const claim = findClaim(await listClaims(context), parsed.positionals[0]);
  const reviewer = await kubernetesUsername(context);
  const updated = (await runOperation(context, context.documents.decideAccountClaim, {
    cluster: cluster(context), namespace: claim.metadata?.namespace, name: claim.metadata?.name,
    input: {
      // A concurrent decision changes the resourceVersion and fails this one instead of being overwritten.
      metadata: { uid: claim.metadata?.uid, resourceVersion: claim.metadata?.resourceVersion },
      status: { moderation: { decisions: [
        ...decisionsOf(claim), { outcome, reviewer, reason: stated || "Approved", observedGeneration: claim.metadata?.generation },
      ] } },
    },
  })) as Claim;
  await syncEligibility(context, updated);
  return row(updated);
};

const WEBSITE_STATES: Record<string, Pick<AccountAccess, "state" | "reason" | "workspace">> = {
  ready: { state: "Approved", workspace: "ready" },
  provisioning: { state: "Approved", workspace: "provisioning" },
  pending: { state: "Pending", reason: "A moderator has not reviewed this account yet" },
  rejected: { state: "Rejected" },
  revoked: { state: "Revoked" },
  unverified: { state: "Unverified", reason: "Verify the email address at the issuer, run `appmana login`, then `appmana accounts request-access`" },
  none: { state: "NotRequested", reason: "No access request is on file; run `appmana accounts request-access`" },
};

/**
 * The logged-in account's own access, from the website. Filing needs the realm's attestation of the account's
 * email, which only the website's token exchange can obtain, so this is not a Kubernetes operation.
 */
const ownAccess = async (context: CommandContext, requestAccess: boolean): Promise<AccountAccess> => {
  const token = await getAccessToken({ config: context.config, store: context.store, env: context.env, fetchImpl: context.fetchImpl });
  type AccessPayload = { account?: string; state?: string; reason?: string | null };
  let body: AccessPayload | undefined;
  if (requestAccess) {
    const data = await execute<{ requestAccountAccess: AccessPayload }, Record<string, never>>(
      REQUEST_ACCOUNT_ACCESS_MUTATION,
      {},
      { endpoint: graphqlEndpoint(context), token, fetchImpl: context.fetchImpl, sleep: context.sleep },
    );
    body = data.requestAccountAccess;
  } else {
    const data = await execute<{ accountAccess: AccessPayload }, Record<string, never>>(
      ACCOUNT_ACCESS_QUERY,
      {},
      { endpoint: graphqlEndpoint(context), token, fetchImpl: context.fetchImpl, sleep: context.sleep },
    );
    body = data.accountAccess;
  }
  const known = WEBSITE_STATES[body?.state ?? ""];
  if (!known || !body?.account) throw new CliError("ERROR", "the website reported an account state this CLI does not know; update the CLI");
  return { account: body.account, ...known, ...(body.reason ? { reason: body.reason } : {}) };
};

/** The moderation state of the logged-in account; reads only. */
export const accountAccess = (context: CommandContext): Promise<AccountAccess> => ownAccess(context, false);

/** Files the logged-in account's request for access, once; a moderator decides it. */
export const requestAccountAccess = (context: CommandContext): Promise<AccountAccess> => ownAccess(context, true);

const decision = (verb: string, outcome: Outcome, summary: string, reasonRequired: boolean): CommandSpec => ({
  noun: "accounts", aliases: ["account"], verb, summary,
  positionals: [{ name: "account", description: "Claim name (user-<sub>), subject or email", required: true }],
  options: { reason: { type: "string", description: `Why${reasonRequired ? "" : " (default: Approved)"}; the account sees it when rejected or revoked` } },
  run: decide(outcome),
});

/**
 * The account's moderation state for a command that reports it beside its own result; with `request`, the
 * account also files its request. A failure here never fails the command that reports it.
 */
export const reportAccountAccess = async (context: CommandContext, options: { request: boolean }): Promise<AccountAccess | { state: "Unknown"; reason: string }> => {
  try {
    return await (options.request ? requestAccountAccess(context) : accountAccess(context));
  } catch (error) {
    return { state: "Unknown", reason: (error as Error).message };
  }
};

export const accountModerationCommands: CommandSpec[] = [
  { noun: 'accounts', verb: 'sync-access', summary: 'Apply the currently recorded access decision after an interrupted approval.',
    positionals: [{ name: 'account', required: true }],
    run: async (context, parsed) => {
      const claim = findClaim(await listClaims(context), parsed.positionals[0]);
      await syncEligibility(context, claim);
      return row(claim);
    },
  },
  {
    noun: "accounts", aliases: ["account"], verb: "list",
    summary: "Accounts and their moderation state (moderators only); pending ones by default.",
    options: { state: { type: "string", description: "pending, approved, rejected, revoked or all", default: "pending" } },
    run: async (context, parsed) => {
      const wanted = String(parsed.values.state).toLowerCase();
      if (wanted !== "all" && !STATES.some((state) => state.toLowerCase() === wanted)) {
        throw usageError(`accounts list: --state is one of ${STATES.map((state) => state.toLowerCase()).join(", ")} or all`);
      }
      return (await listClaims(context)).map(row).filter((account) => wanted === "all" || account.state.toLowerCase() === wanted);
    },
  },
  decision("approve", "Approved", "Approve an account: the operator provisions its workspace (moderators only).", false),
  decision("reject", "Rejected", "Reject a pending account with a reason (moderators only).", true),
  decision("revoke", "Revoked", "Revoke an approved account: new builds and deployments are blocked, nothing is deleted (moderators only).", true),
  {
    noun: "accounts", aliases: ["account"], verb: "status",
    summary: "The moderation state of your own account.",
    run: async (context) => accountAccess(context),
  },
  {
    noun: "accounts", aliases: ["account"], verb: "request-access",
    summary: "Ask for cluster access for your own account; needs a verified email, and a moderator decides unless the account predates moderation.",
    run: async (context) => requestAccountAccess(context),
  },
];
