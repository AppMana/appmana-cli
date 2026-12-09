import { approvalNeeded, authorizeRepository, ensureLinked, githubApproval } from "./github-onboarding";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep, isAbsolute } from "node:path";
import { parse } from "graphql";
import { parseAllDocuments, stringify } from "yaml";
import { CliError, usageError } from "../errors";
import { parseTarget } from "../target";
import { parseGitHubRemote, repositoryUrl } from "../git/github-repository";
import { runOperation } from "./manual";
import type { CommandSpec } from "./registry";
import { settingsStatusDocument, configureSettingsDocument } from "./project-settings-sync";

const file = ".appmana/settings.yaml";
const version = "build.appmana.com/v1alpha1";

const resourceName = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const create = parse(`
  mutation RegisterGitProject($cluster: String!, $buildProject: JSON!, $streamingDeployment: JSON!, $sourceCredentialBinding: JSON!) {
    buildToStreamCreateProjectResources(cluster: $cluster, buildProject: $buildProject, streamingDeployment: $streamingDeployment,
      sourceCredentialBinding: $sourceCredentialBinding, resume: true)
  }
`);


function command(program: string, args: string[], cwd: string, failure: string) {
  try {
    return execFileSync(program, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 20_000,
      env: { ...process.env, GH_PROMPT_DISABLED: "1", GH_NO_UPDATE_NOTIFIER: "1", GIT_TERMINAL_PROMPT: "0" } }).trim();
  } catch { throw usageError(failure); }
}

function checkout(directory: string, remote: string) {
  const git = (args: string[], error: string) => command("git", args, directory, error);
  const root = git(["rev-parse", "--show-toplevel"], "Run this command from a Git checkout.");
  const branch = git(["symbolic-ref", "--quiet", "--short", "HEAD"], "Check out the branch AppMana should track first.");
  const url = git(["remote", "get-url", "--", remote], "The selected Git remote does not exist.");
  const repository = parseGitHubRemote(url);
  return { root, branch, repository };
}

type Settings = { kind: string; apiVersion: string; metadata: { name: string }; spec: Record<string, unknown> };

export function projectTemplate(name: string, path: string, target: string) {
  if (!resourceName.test(name)) throw usageError("Use a lowercase project name with letters, numbers or hyphens, up to 63 characters.");
  if (!["linux", "windows", "webgl"].includes(target)) throw usageError("Use --target linux, windows, or webgl.");
  const windows = target === "windows", linux = target === "linux";
  const project = { apiVersion: version, kind: "BuildProject", metadata: { name }, spec: {
    displayName: name, unity: { version: "automatic", projectPath: path },
    targets: { linux, windows, webgl: target === "webgl" },
  } };
  const deployment = { apiVersion: version, kind: "StreamingDeployment", metadata: { name }, spec: {
    platforms: { linux, windows },
    graphics: linux ? { linux: "vulkan" } : windows ? { windows: "direct3d12" } : {},
    scaling: { minReplicas: 0, maxReplicas: 1 }, resources: { requested: { cpu: "2000m", memory: "4000Mi" } },
    settings: { targetFrameRate: 60 },
  } };
  return [project, deployment].map(value => stringify(value)).join("---\n");
}

function settingsPath(root: string, create = false) {
  const directory = join(root, ".appmana");
  try { if (create) mkdirSync(directory); } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  }
  if (!lstatSync(directory).isDirectory()) throw usageError(".appmana must be a regular directory in the checkout.");
  return join(root, file);
}

export function readProjectSettings(input: string): [Settings, Settings] {
  const docs = parseAllDocuments(input);
  if (docs.length !== 2 || docs.some(doc => doc.errors.length || doc.warnings.length)) {
    throw usageError(`${file} must contain two valid YAML documents.`);
  }
  let resources: Settings[];
  try { resources = docs.map(doc => doc.toJS({ maxAliasCount: 0 })); }
  catch { throw usageError("Settings YAML aliases are unsupported."); }
  for (const resource of resources) {
    if (!resource || resource.apiVersion !== version || !resourceName.test(resource.metadata?.name ?? "") ||
      Object.keys(resource).sort().join() !== "apiVersion,kind,metadata,spec" || Object.keys(resource.metadata).join() !== "name" ||
      !resource.spec || typeof resource.spec !== "object" || Array.isArray(resource.spec)) {
      throw usageError("Each settings document needs apiVersion, kind, metadata.name, and spec.");
    }
    const fields = resource.kind === "BuildProject" ? ["displayName", "unity", "targets", "webgl", "presentation"] :
      ["platforms", "graphics", "jobWorkerCount", "scaling", "resources", "presentation", "settings"];
    if (Object.keys(resource.spec).some(key => !fields.includes(key))) throw usageError("The settings file includes a field outside the Git settings contract.");
    if (resource.kind === "StreamingDeployment") {
      const check = (input: unknown, fields: string[], path: string) => {
        if (input === undefined) return;
        if (!input || typeof input !== "object" || Array.isArray(input) || Object.keys(input).some(key => !fields.includes(key))) {
          throw usageError(path + " includes a field outside the Git settings contract.");
        }
      };
      check(resource.spec.settings, ["minBitrate", "maxBitrate", "maxEncodingDimension", "targetFrameRate", "h264RecoveryAnchorInterval", "minPlayoutDelay", "maxPlayoutDelay"], "StreamingDeployment.spec.settings");
      check(resource.spec.resources, ["requested", "limits"], "StreamingDeployment.spec.resources");
      const resources = resource.spec.resources as Record<string, unknown> | undefined;
      check(resources?.requested, ["cpu", "memory"], "StreamingDeployment.spec.resources.requested");
      check(resources?.limits, ["cpu", "memory"], "StreamingDeployment.spec.resources.limits");
    }
  }
  const project = resources.find(resource => resource.kind === "BuildProject");
  const deployment = resources.find(resource => resource.kind === "StreamingDeployment");
  if (!project || !deployment) throw usageError("Include a BuildProject and a StreamingDeployment.");
  return [project, deployment];
}

const options = { directory: { type: "string" as const, description: "Directory in the Git checkout, default current directory" },
  remote: { type: "string" as const, description: "Git remote, default origin" } };

export const projectInitCommands: CommandSpec[] = [
  {
    noun: "projects", verb: "init", summary: "Generate .appmana/settings.yaml for a Unity checkout.",
    options: { ...options, name: { type: "string", description: "Project and deployment name, default repository name" },
      "unity-dir": { type: "string", description: "Unity project directory relative to the checkout root" },
      target: { type: "string", description: "linux, windows, or webgl, default linux" } },
    run: async (_context, args) => {
      const directory = resolve(String(args.values.directory ?? "."));
      const { root, repository } = checkout(directory, String(args.values.remote ?? "origin"));
      const unity = resolve(root, String(args.values["unity-dir"] ?? relative(root, directory)));
      const path = relative(root, unity).split(sep).join("/") || ".";
      if (path === ".." || path.startsWith("../") || isAbsolute(path)) throw usageError("The Unity project must be inside the checkout.");
      try { if (!lstatSync(join(unity, "ProjectSettings", "ProjectVersion.txt")).isFile()) throw new Error(); }
      catch { throw usageError("Select a Unity project directory containing ProjectSettings/ProjectVersion.txt."); }
      const name = String(args.values.name ?? repository.repository.toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 63).replace(/^-+|-+$/g, ""));
      const yaml = projectTemplate(name, path, String(args.values.target ?? "linux"));
      try { writeFileSync(settingsPath(root, true), yaml, { flag: "wx" }); }
      catch (error) {
        if ((error as NodeJS.ErrnoException).code === "EEXIST") throw usageError(`${file} already exists. Edit it directly or run projects enroll.`);
        throw error;
      }
      return { project: name, settings: file };
    },
  },
  {
    noun: "projects", verb: "enroll", summary: "Register this GitHub checkout and enable Git settings sync.",
    options: { ...options,
      "no-browser": { type: "boolean", description: "Print approval links without opening a browser" },
      timeout: { type: "string", description: "Seconds to wait for GitHub approval", default: "600" },
    },
    run: async (context, args) => {
      const { root, repository, branch } = checkout(resolve(String(args.values.directory ?? ".")), String(args.values.remote ?? "origin"));
      let contents: string;
      try {
        const path = settingsPath(root);
        const info = lstatSync(path);
        if (!info.isFile() || info.size > 128 * 1024) throw new Error();
        contents = readFileSync(path, "utf8");
      } catch { throw usageError(`Create a regular ${file} with projects init first.`); }
      const [project, deployment] = readProjectSettings(contents);
      const repo = `${repository.owner}/${repository.repository}`;
      const local = command("git", ["hash-object", "--path=" + file, "--", file], root, "Could not hash the local settings.");
      const remote = command("gh", ["api", "--hostname", "github.com", "--method", "GET", `repos/${repo}/contents/${file}`,
        "-f", `ref=${branch}`, "--jq", ".sha"], root,
        `Check gh auth status --hostname github.com and publish ${file} to ${repo} on ${branch}.`);
      if (local !== remote) throw usageError(`Commit and push or merge ${file} to ${branch} before enrolling.`);
      const name = project.metadata.name;
      const { cluster, namespace } = parseTarget(name, context.config, context.global);
      const target = { cluster, namespace, name };
      const grant = await runOperation(context, settingsStatusDocument, target) as
        { metadata: { deletionTimestamp?: string }; spec: { repository: string; branch: string; manageBuildProject: boolean; streamingDeploymentRef?: { name: string } } } | null;
      if (grant) {
        if (grant.metadata.deletionTimestamp || grant.spec.repository !== repo.toLowerCase() || grant.spec.branch !== branch ||
          !grant.spec.manageBuildProject || grant.spec.streamingDeploymentRef?.name !== deployment.metadata.name) {
          throw usageError("An incompatible settings grant exists. Inspect it with project-settings-syncs get before changing enrollment.");
        }
        return { ...target, repository: repo, branch, settings: file, sync: grant };
      }
      const show = githubApproval(context, Boolean(args.values["no-browser"]));
      const seconds = Number(args.values.timeout ?? 600);
      if (!Number.isFinite(seconds) || seconds < 0) throw usageError("Use a nonnegative --timeout in seconds.");
      const deadline = Date.now() + seconds * 1000;
      const wait = async (check: () => Promise<boolean>) => {
        while (!await check()) {
          const remaining = deadline - Date.now();
          if (remaining <= 0) throw new CliError("FORBIDDEN", "Timed out waiting for GitHub approval. Run projects enroll to resume.");
          await (context.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms))))(Math.min(10_000, remaining));
        }
      };
      await wait(() => ensureLinked(context, show));
      const binding = `${name.slice(0, 56).replace(/-+$/, "")}-source`;
      const withNamespace = (resource: Settings, spec: object) => ({ ...resource, metadata: { ...resource.metadata, namespace }, spec });
      const register = () => runOperation(context, create, { cluster,
          buildProject: withNamespace(project, { ...project.spec, lfs: { enabled: true, unlimited: false },
            source: { provider: "git", revision: branch, git: { repository: repositoryUrl(repository) }, credentialBindingRef: { name: binding } } }),
          streamingDeployment: withNamespace(deployment, { ...deployment.spec, projectRef: { name } }),
          sourceCredentialBinding: { apiVersion: version, kind: "SourceCredentialBinding", metadata: { name: binding, namespace },
            spec: { provider: "github", accountRef: repository.owner, repositoryScope: repositoryUrl(repository) } },
        });
      try {
        await register();
      } catch (error) {
        if (!approvalNeeded(error)) throw error;
        await wait(() => authorizeRepository(context, { cluster, namespace, repository: repo }, show));
        await register();
      }
      const sync = await runOperation(context, configureSettingsDocument, {
        ...target, enable: true, manageBuildProject: true, deployment: deployment.metadata.name,
      });
      return { ...target, repository: repo, branch, settings: file, sync };
    },
  },
];
