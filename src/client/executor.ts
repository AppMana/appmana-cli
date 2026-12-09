import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { getOperationAST, print, type DocumentNode } from "graphql";
import { CliError, type ExitCodeName } from "../errors";
import type { FetchLike } from "../auth/device-flow";

export type ExecuteOptions = {
  endpoint: string;
  token: string;
  admin?: boolean;
  fetchImpl?: FetchLike;
  sleep?: (ms: number) => Promise<void>;
  userAgent?: string;
};

export type GraphQLErrorShape = { message: string; path?: (string | number)[]; extensions?: { code?: string; [key: string]: unknown } };
export type GraphQLResult<R> = { data?: R | null; errors?: GraphQLErrorShape[] };

const CODE_EXITS: Record<string, ExitCodeName> = {
  UNAUTHENTICATED: "UNAUTHENTICATED",
  FORBIDDEN: "FORBIDDEN",
  BAD_USER_INPUT: "USAGE",
  GRAPHQL_VALIDATION_FAILED: "USAGE",
};

const extractKubernetesStatusError = (first: GraphQLErrorShape): { exit: ExitCodeName; message: string } | undefined => {
  const response = first.extensions?.response;
  if (typeof response !== "object" || response === null) return undefined;
  const { status: rawStatus, body } = response as { status?: unknown; body?: unknown };
  if (typeof body !== "object" || body === null) return undefined;
  const statusBody = body as { kind?: unknown; message?: unknown; code?: unknown };
  if (statusBody.kind !== "Status" || typeof statusBody.message !== "string" || !statusBody.message.trim()) return undefined;
  const status = typeof rawStatus === "number" ? rawStatus : typeof statusBody.code === "number" ? statusBody.code : undefined;
  const exit: ExitCodeName =
    status === 401 ? "UNAUTHENTICATED"
      : status === 403 ? "FORBIDDEN"
        : status === 400 || status === 409 || status === 422 ? "USAGE"
          : CODE_EXITS[first.extensions?.code ?? ""] ?? "ERROR";
  const detail = statusBody.message.trim();
  const message = /^Upstream HTTP Error:\s*\d+/i.test(first.message) ? detail : first.message;
  return { exit, message };
};

const NOT_READY_ATTEMPTS = 6;

/** Execute one operation against the website with the caller's single token; never sets Origin. */
export const execute = async <R, V>(
  document: TypedDocumentNode<R, V> | DocumentNode,
  variables: V,
  options: ExecuteOptions,
): Promise<R> => {
  const fetchImpl = options.fetchImpl ?? fetch;
  const sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const body = JSON.stringify({ query: print(document), variables });
  const mayRetry = getOperationAST(document)?.operation === "query";
  for (let attempt = 1; ; attempt++) {
    let response: Response;
    try {
      response = await fetchImpl(options.endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          authorization: `Bearer ${options.token}`,
          "user-agent": options.userAgent ?? "appmana-cli",
          ...(options.admin ? { admin: "true" } : {}),
        },
        body,
      });
    } catch (error) {
      throw new CliError("NETWORK", `could not reach ${options.endpoint}: ${(error as Error).message}`);
    }
    if (response.status === 503 && mayRetry && attempt < NOT_READY_ATTEMPTS) {
      // The website answers 503 while its stitched schema is being rebuilt.
      // Queries can be repeated. A mutation may already have committed before
      // an intermediary returned 503, so never replay writes automatically.
      await sleep(attempt * 1000);
      continue;
    }
    if (response.status === 401) throw new CliError("UNAUTHENTICATED", "the website rejected the token; run `appmana login`");
    if (response.status === 403) throw new CliError("FORBIDDEN", `the website refused the request (${response.status})`);
    let result: GraphQLResult<R>;
    try {
      result = (await response.json()) as GraphQLResult<R>;
    } catch {
      throw new CliError("NETWORK", `${options.endpoint} answered ${response.status} without a GraphQL response`);
    }
    if (!response.ok && !result.errors) throw new CliError("NETWORK", `${options.endpoint} answered ${response.status}`);
    if (result.errors?.length) {
      const [first] = result.errors;
      const kubeError = extractKubernetesStatusError(first);
      if (kubeError) {
        throw new CliError(kubeError.exit, kubeError.message, { errors: result.errors, data: result.data });
      }
      const code = first.extensions?.code;
      throw new CliError(CODE_EXITS[code ?? ""] ?? "ERROR", first.message, { errors: result.errors, data: result.data });
    }
    if (result.data === undefined || result.data === null) throw new CliError("ERROR", "the response carried no data");
    return result.data;
  }
};

/** Unwrap the single root field of an operation's data for output. */
export const rootField = (data: unknown): unknown => {
  if (typeof data !== "object" || data === null) return data;
  const entries = Object.entries(data as Record<string, unknown>);
  return entries.length === 1 ? entries[0][1] : data;
};
