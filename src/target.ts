import { usageError } from "./errors";

export type Target = { cluster: string; namespace: string; name?: string };

export type TargetDefaults = { cluster: string; namespace?: string };
export type TargetFlags = { cluster?: string; namespace?: string };

/**
 * Resolve `cluster/namespace/name`, `namespace/name`, or `name` against the
 * configured defaults. Explicit `-c`/`-n` flags win over defaults; a segment
 * that contradicts an explicit flag is a usage error rather than a silent
 * choice between two intents.
 */
export const parseTarget = (
  spec: string | undefined,
  defaults: TargetDefaults,
  flags: TargetFlags = {},
  options: { requireName?: boolean; requireNamespace?: boolean } = {},
): Target => {
  const segments = spec ? spec.split("/") : [];
  if (segments.some((segment) => !segment) || segments.length > 3) {
    throw usageError(`target ${JSON.stringify(spec)} must be name, namespace/name, or cluster/namespace/name`);
  }
  const [cluster, namespace, name] =
    segments.length === 3 ? segments :
    segments.length === 2 ? [undefined, ...segments] :
    [undefined, undefined, segments[0]];
  if (cluster && flags.cluster && cluster !== flags.cluster) {
    throw usageError(`target names cluster ${cluster} but --cluster is ${flags.cluster}`);
  }
  if (namespace && flags.namespace && namespace !== flags.namespace) {
    throw usageError(`target names namespace ${namespace} but --namespace is ${flags.namespace}`);
  }
  const resolvedNamespace = namespace ?? flags.namespace ?? defaults.namespace;
  if (!resolvedNamespace && options.requireNamespace !== false) {
    throw usageError("no namespace: log in so your personal namespace applies, pass namespace/name or --namespace, or set one with `appmana config set namespace`");
  }
  if (options.requireName && !name) throw usageError("a resource name is required");
  return { cluster: cluster ?? flags.cluster ?? defaults.cluster, namespace: resolvedNamespace ?? "", ...(name ? { name } : {}) };
};

/** `kind/name` as kubectl prints it; anything without a slash is not one. */
export const splitKindPath = (value: string): { kind: string; name: string } | undefined => {
  const index = value.indexOf("/");
  if (index <= 0 || index === value.length - 1) return undefined;
  return { kind: value.slice(0, index), name: value.slice(index + 1) };
};
