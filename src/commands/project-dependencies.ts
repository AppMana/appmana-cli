import { parse } from "graphql";
import { usageError } from "../errors";
import { parseTarget } from "../target";
import { ensureLinked, githubApproval, githubApprovalWait } from "./github-onboarding";
import { runOperation } from "./manual";
import type { CommandSpec } from "./registry";

const operation = parse(`mutation ProjectDependencies($cluster: String!, $namespace: String!, $name: String!, $action: String!, $repository: String, $binding: String, $installation: String, $revision: String) {
  buildToStreamProjectDependencies(cluster: $cluster, namespace: $namespace, name: $name, action: $action, repository: $repository, binding: $binding, installation: $installation, revision: $revision)
}`);

export const projectDependencies: CommandSpec = {
  noun: "projects", verb: "dependencies",
  summary: "Check pinned Unity Git packages, list approvals, authorize an exact GitHub repository, or revoke project access.",
  positionals: [{ name: "check|list|authorize|revoke", required: true }, { name: "project", required: true }],
  options: {
    "no-browser": { type: "boolean", description: "Print account linking instructions without opening a browser" },
    timeout: { type: "string", description: "Seconds to wait for account linking" },
    repository: { type: "string", description: "Exact GitHub HOST/OWNER/REPO for authorize or revoke" },
    installation: { type: "string", description: "Require the repository to be covered by this GitHub installation ID" },
    binding: { type: "string", description: "Existing workspace binding for authorize" },
    revision: { type: "string", description: "Full source commit for check" },
  },
  run: async (context, { positionals: [action, project], values }) => {
    const approval = action === "authorize";
    const needsRepo = approval || action === "revoke";
    if (!["list", "check", "authorize", "revoke"].includes(action)) throw usageError("Choose check, list, authorize or revoke.");
    if (action === "check" && !/^[a-f0-9]{40}$/.test(String(values.revision))) throw usageError("Supply a full source commit with --revision.");
    if (action !== "check" && values.revision !== undefined) throw usageError("--revision is only valid for check.");
    if (needsRepo !== Boolean(values.repository)) throw usageError("--repository is required for authorize and revoke and applies only to those actions.");
    if (!approval && ["timeout", "no-browser", "installation", "binding"].some(key => values[key] !== undefined)) {
      throw usageError("Approval options apply only to authorize.");
    }
    if (values.installation !== undefined && (values.binding !== undefined || !/^[1-9][0-9]*$/.test(String(values.installation)))) {
      throw usageError("Use either --binding NAME or --installation ID with a positive integer ID.");
    }
    const target = parseTarget(project, context.config, context.global, { requireName: true });
    if (action === "authorize") {
      const show = githubApproval(context, Boolean(values["no-browser"]));
      await githubApprovalWait(context, values)(() => ensureLinked(context, show));
    }
    return runOperation(context, operation, { ...target, action, repository: values.repository, binding: values.binding, installation: values.installation, revision: values.revision });
  },
};
