import { parse } from "graphql";
import { usageError } from "../errors";
import { parseTarget } from "../target";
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
    repository: { type: "string", description: "Exact GitHub HOST/OWNER/REPO for authorize or revoke" },
    installation: { type: "string", description: "Require the repository to be covered by this GitHub installation ID" },
    binding: { type: "string", description: "Existing workspace binding for authorize" },
    revision: { type: "string", description: "Full source commit for check" },
  },
  run: async (context, { positionals: [action, project], values }) => {
    if (!["list", "check", "authorize", "revoke"].includes(action) ||
        (action === "check" ? !/^[a-f0-9]{40}$/.test(String(values.revision)) : !!values.revision) ||
        (["authorize", "revoke"].includes(action) !== Boolean(values.repository)) || ((values.binding || values.installation) && action !== "authorize") ||
        (values.installation && (!/^[1-9][0-9]*$/.test(String(values.installation)) || values.binding))) {
      throw usageError("Use check PROJECT --revision SHA, list PROJECT, authorize PROJECT --repository HOST/OWNER/REPO [--binding NAME | --installation ID], or revoke PROJECT --repository HOST/OWNER/REPO.");
    }
    const target = parseTarget(project, context.config, context.global, { requireName: true });
    return runOperation(context, operation, { ...target, action, repository: values.repository, binding: values.binding, installation: values.installation, revision: values.revision });
  },
};
