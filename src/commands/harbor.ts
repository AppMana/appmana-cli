import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { CliError, usageError } from "../errors";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

const HOST = "harbor.appmana.com";

type DockerConfig = { auths?: Record<string, { auth?: string }>; credHelpers?: Record<string, string>; credsStore?: string };

/** Reuse Docker's existing registry login, without printing or persisting credentials. */
export const harborAuthorization = (config: DockerConfig, helper = (name: string, server: string): string =>
  execFileSync(`docker-credential-${name}`, ["get"], { input: server + "\n", encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }),
): string => {
  const helperName = config.credHelpers?.[HOST] ?? config.credsStore;
  if (helperName) {
    if (!/^[a-zA-Z0-9_.-]+$/.test(helperName)) throw usageError("Invalid Docker credential helper name");
    try {
      const value = JSON.parse(helper(helperName, HOST));
      if (typeof value.Username === "string" && typeof value.Secret === "string" && value.Username && value.Secret)
        return "Basic " + Buffer.from(`${value.Username}:${value.Secret}`).toString("base64");
    } catch { /* Never include helper stderr or credential payloads. */ }
    throw new CliError("UNAUTHENTICATED", `Docker credential helper could not supply ${HOST} credentials; run docker login ${HOST}`);
  }
  const auth = config.auths?.[HOST]?.auth ?? config.auths?.[`https://${HOST}`]?.auth;
  if (auth && /^[A-Za-z0-9+/]+=*$/.test(auth) && Buffer.from(auth, "base64").toString().includes(":")) return `Basic ${auth}`;
  throw new CliError("UNAUTHENTICATED", `No saved Harbor credentials; run docker login ${HOST}`);
};

const authorization = (context: CommandContext, parsed: ParsedCommand): string => {
  const directory = String(parsed.values["docker-config"] ?? context.env.DOCKER_CONFIG ?? join(context.env.HOME ?? homedir(), ".docker"));
  let config: DockerConfig;
  try { config = JSON.parse(readFileSync(join(directory, "config.json"), "utf8")); }
  catch { throw new CliError("UNAUTHENTICATED", "Could not read Docker credentials; use --docker-config <directory> or docker login harbor.appmana.com"); }
  return harborAuthorization(config);
};

export const harborGet = async (context: CommandContext, auth: string, path: string): Promise<{ data: unknown; total: number | null }> => {
  let response: Response;
  try {
    response = await (context.fetchImpl ?? fetch)(`https://${HOST}/api/v2.0${path}`, {
      headers: { authorization: auth, accept: "application/json" }, redirect: "error", signal: AbortSignal.timeout(30_000),
    });
  } catch { throw new CliError("NETWORK", "Could not reach Harbor (network, TLS, redirect or timeout failure)"); }
  if (response.status === 401) throw new CliError("UNAUTHENTICATED", "Harbor rejected the saved registry credentials (401); renew docker login harbor.appmana.com");
  if (response.status === 403) throw new CliError("FORBIDDEN", "Harbor credentials do not permit this operation (403)");
  if (response.status >= 500) throw new CliError("NETWORK", `Harbor backend is unavailable (HTTP ${response.status}); this is not an authentication rejection`);
  if (!response.ok) throw new CliError("ERROR", `Harbor returned HTTP ${response.status}`);
  let data: unknown;
  try { data = await response.json(); }
  catch { throw new CliError("NETWORK", "Harbor returned an invalid JSON response"); }
  return { data, total: response.headers.has("x-total-count") ? Number(response.headers.get("x-total-count")) : null };
};

const segment = (value: string): string => {
  if (!value || value === "." || value === ".." || /[\x00-\x1f]/.test(value)) throw usageError("A valid Harbor project or repository name is required");
  return encodeURIComponent(value);
};
const repositoryPath = (value: string): string => {
  const slash = value.indexOf("/");
  if (slash < 1 || slash === value.length - 1) throw usageError("Repository must be <Harbor project>/<repository>");
  // Harbor's API requires nested repository slashes to be double encoded.
  return `/projects/${segment(value.slice(0, slash))}/repositories/${segment(segment(value.slice(slash + 1)))}`;
};
const common = { "docker-config": { type: "string" as const, description: "Directory containing an existing Docker config.json (defaults to DOCKER_CONFIG or ~/.docker)" } };
const list = (verb: string, summary: string, target: string | undefined, path: (args: string[]) => string): CommandSpec => ({
  noun: "harbor", verb, summary, positionals: target ? [{ name: target, required: true }] : [], options: common,
  run: async (context, parsed) => {
    const auth = authorization(context, parsed); const base = path(parsed.positionals); const items: unknown[] = [];
    for (let page = 1; ; page++) {
      const result = await harborGet(context, auth, `${base}${base.includes("?") ? "&" : "?"}page=${page}&page_size=100`);
      if (!Array.isArray(result.data)) throw new CliError("ERROR", "Harbor list response was not an array");
      items.push(...result.data);
      if (result.data.length < 100 || (result.total !== null && items.length >= result.total)) return items;
    }
  },
});
export const harborCommands: CommandSpec[] = [
  { noun: "harbor", verb: "whoami", summary: "Verify the saved Harbor login and backend availability", options: common,
    run: async (context, parsed) => {
      const auth = authorization(context, parsed);
      const username = Buffer.from(auth.slice("Basic ".length), "base64").toString().split(":", 1)[0];
      // Harbor deliberately rejects /users/current for robot security contexts.
      if (username.startsWith("robot$")) {
        await harborGet(context, auth, "/projects?page=1&page_size=1");
        return { registry: HOST, username, accountType: "robot", authenticated: true };
      }
      const { data } = await harborGet(context, auth, "/users/current");
      const user = data as Record<string, unknown>;
      return { registry: HOST, username: user.username, admin: user.sysadmin_flag };
    } },
  list("projects", "List Harbor projects accessible with your saved registry credentials", undefined, () => "/projects"),
  list("repositories", "List all repositories in a Harbor project", "project", ([project]) => `/projects/${segment(project)}/repositories`),
  list("artifacts", "List artifact digests, tags and metadata in a Harbor repository", "project/repository", ([repository]) => `${repositoryPath(repository)}/artifacts?with_tag=true&with_label=true&with_accessory=true`),
  { noun: "harbor", verb: "inspect", summary: "Inspect a Harbor artifact by tag or immutable digest", options: common,
    positionals: [{ name: "project/repository", required: true }, { name: "tag-or-digest", required: true }],
    run: async (context, parsed) => (await harborGet(context, authorization(context, parsed), `${repositoryPath(parsed.positionals[0])}/artifacts/${segment(parsed.positionals[1])}?with_tag=true&with_label=true&with_accessory=true`)).data },
];
