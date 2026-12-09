import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { brotliDecompressSync, gunzipSync } from "node:zlib";
import { generatedCommands } from "../__generated__/commands";
import type { CliReadBuildNamespacedArtifactPublicationQuery, CliReadBuildNamespacedBuildProjectQuery, CliReadBuildNamespacedBuildArtifactQuery, CliReadBuildNamespacedStreamingDeploymentQuery } from "../__generated__/graphql";
import { CliError, usageError } from "../errors";
import { parseTarget } from "../target";
import { generatedCommandSpecs } from "./generated";
import { parseCommand, type CommandContext, type CommandSpec } from "./registry";

const generated = generatedCommandSpecs(generatedCommands);
type Artifact = NonNullable<CliReadBuildNamespacedBuildArtifactQuery["readBuildNamespacedBuildArtifact"]>;
type Deployment = NonNullable<CliReadBuildNamespacedStreamingDeploymentQuery["readBuildNamespacedStreamingDeployment"]>;
type Project = NonNullable<CliReadBuildNamespacedBuildProjectQuery["readBuildNamespacedBuildProject"]>;
type Publication = NonNullable<CliReadBuildNamespacedArtifactPublicationQuery["readBuildNamespacedArtifactPublication"]>;

type BindingFileRecord = {
  size?: number;
  decodedSize?: number;
  digest?: string;
  sha256?: string;
  contentType?: string;
  contentEncoding?: string;
};

type PublicationBinding = {
  kind?: string;
  artifactUID?: string;
  digest?: string;
  entrypoint?: string;
  files?: Record<string, BindingFileRecord>;
};

type BundleSizes = {
  wasm: number;
  data: number;
  framework: number;
  loader: number;
  total: number;
};

type WebGlManifestOutput = {
  schemaVersion: 1;
  release: string;
  digest?: string;
  publication?: string;
  publicationUid?: string;
  baseUrl?: string;
  entrypointUrl?: string;
  manifestUrl?: string;
  companyName?: string;
  productName?: string;
  productVersion?: string;
  unityVersion?: string;
  compression?: "br" | "gzip" | "none";
  graphicsAPIs?: string[];
  build: {
    loaderUrl: string;
    frameworkUrl: string;
    dataUrl: string;
    codeUrl: string;
    streamingAssetsUrl?: string;
  };
  sizes: BundleSizes;
  encodedSizes: BundleSizes;
  decodedSizes?: BundleSizes;
  files?: Record<string, BindingFileRecord>;
};

const validateSafeRelativeArtifactPath = (value: string): string => {
  if (!value || value.startsWith("/") || value.includes("\\") || value.split("/").some(part => !part || part === "." || part === "..")) {
    throw usageError(`unsafe artifact path in publication binding: ${value}`);
  }
  return value;
};

const encodeRelativeUrlPath = (relPath: string): string =>
  validateSafeRelativeArtifactPath(relPath).split("/").map(encodeURIComponent).join("/");

const pickBuildFilePath = (files: Record<string, BindingFileRecord>, suffixes: string[], label: string): string => {
  for (const suffix of suffixes) {
    const matches = Object.keys(files).filter(p => p.startsWith("Build/") && p.endsWith(suffix));
    if (matches.length > 1) {
      throw usageError(`ambiguous WebGL ${label} files in publication binding (${matches.join(", ")})`);
    }
    if (matches.length === 1) {
      return validateSafeRelativeArtifactPath(matches[0]);
    }
  }
  throw usageError(`missing WebGL ${label} file in publication binding`);
};

const numericSize = (entry?: BindingFileRecord): number =>
  typeof entry?.size === "number" && Number.isFinite(entry.size) && entry.size >= 0 ? entry.size : 0;

const sha256Digest = (buf: Buffer): string => `sha256:${createHash("sha256").update(buf).digest("hex")}`;

const stripCompressionSuffix = (filename: string): { localName: string; encoding: "br" | "gzip" | null } => {
  if (filename.endsWith(".br")) return { localName: filename.slice(0, -3), encoding: "br" };
  if (filename.endsWith(".gz")) return { localName: filename.slice(0, -3), encoding: "gzip" };
  return { localName: filename, encoding: null };
};

const responseToBuffer = async (res: Response): Promise<Buffer> => {
  if (typeof res.arrayBuffer === "function") {
    return Buffer.from(await res.arrayBuffer());
  }
  return Buffer.from(await res.text(), "utf8");
};

const requireArtifactOwner = (artifact: Artifact, project: Project, namespace: string, name: string): void => {
  const owner = artifact.spec.projectRef;
  if (!project.metadata?.uid || owner.name !== name || owner.namespace !== namespace || owner.uid !== project.metadata.uid) {
    throw usageError("the artifact does not belong to the current project UID and workspace");
  }
};

// Compose the generated command surface, including its argument parsing,
// document selection, auth and GraphQL error handling. No second API client.
const invoke = async (context: CommandContext, noun: string, verb: string, args: string[]) => {
  const spec = generated.find(command => command.noun === noun && command.verb === verb);
  if (!spec) throw usageError(`the API does not expose ${noun} ${verb}`);
  const result = await spec.run(context, parseCommand(spec, args));
  if (verb === "get" && result == null) throw usageError(`${noun} resource was not found or is unavailable`);
  return result;
};

const resourceName = (value: unknown, flag: string): string => {
  if (typeof value !== "string" || !value || value.includes("/") || value.startsWith("-")) throw usageError(`${flag} must be a resource name in the project's workspace`);
  return value;
};

export const projectCommands: CommandSpec[] = [
  ...generated.filter(command => command.noun === "build-projects" && ["list", "get", "patch"].includes(command.verb))
    .map(command => ({ ...command, noun: "projects", aliases: [] })),
  {
    noun: "projects", verb: "publish-files",
    summary: "Request public delivery of an immutable file artifact. Does not select it as the project's WebGL release or imply readiness.",
    positionals: [{ name: "project", required: true }],
    options: {
      artifact: { type: "string", required: true, description: "BuildArtifact containing WebGL or native download files" },
      publication: { type: "string", required: true, description: "New ArtifactPublication name; existing publications are never overwritten" },
      "dry-run": { type: "boolean", description: "Validate creation at the API without publishing files" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const artifactName = resourceName(String(parsed.values.artifact), "--artifact");
      const publicationName = resourceName(String(parsed.values.publication), "--publication");
      const project = await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]) as Project;
      const artifact = await invoke(context, "build-artifacts", "get", [`${scope}/${artifactName}`]) as Artifact;
      requireArtifactOwner(artifact, project, target.namespace, target.name!);
      const oci = artifact.spec.webgl?.oci ?? artifact.spec.oci;
      if (!artifact.metadata?.uid || typeof oci?.repository !== "string" || !oci.repository ||
          typeof oci.digest !== "string" || !/^sha256:[a-f0-9]{64}$/.test(oci.digest)) {
        throw usageError("file publication requires an artifact UID and immutable OCI digest");
      }
      // The controller validates the actual OCI file manifest, never a guessed media type.
      const publication = await invoke(context, "artifact-publications", "create", [
        "--cluster", target.cluster, "--namespace", target.namespace, "--input", JSON.stringify({
          metadata: { name: publicationName, namespace: target.namespace },
          spec: { artifactRef: { name: artifactName, uid: artifact.metadata.uid }, desiredState: "Published" },
        }), ...(parsed.values["dry-run"] ? ["--dry-run", "All"] : []),
      ]);
      return { dryRun: Boolean(parsed.values["dry-run"]), publication,
        next: `appmana artifact-publications get ${scope}/${publicationName} -o json`,
        selectWebgl: `appmana projects select-webgl ${scope}/${target.name} --publication ${publicationName}` };
    },
  },
  {
    noun: "projects", verb: "select-webgl",
    summary: "Select an already Published, UID-bound WebGL release or switch back to automatic latest selection (--latest).",
    positionals: [{ name: "project", required: true }],
    options: {
      publication: { type: "string", description: "Published WebGL ArtifactPublication in this workspace (pins the release unless --latest is also passed)" },
      latest: { type: "boolean", description: "Follow the latest Ready WebGL build automatically (optionally seeded from --publication)" },
      "dry-run": { type: "boolean", description: "Validate selection without changing the project's release" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const followLatest = Boolean(parsed.values.latest);
      const publicationArg = parsed.values.publication ? String(parsed.values.publication) : undefined;
      if (!followLatest && !publicationArg) {
        throw usageError("pass --publication <name> to pin a release or --latest to follow the latest WebGL build automatically");
      }
      const project = await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]) as Project;
      if (project.metadata?.deletionTimestamp) {
        throw usageError("the project is deleting");
      }
      if (!project.metadata?.resourceVersion) {
        throw usageError("project resource version is required for selection");
      }
      if (followLatest && !publicationArg) {
        const currentPin = project.spec.webglPublicationRef;
        const result = await invoke(context, "build-projects", "patch", [`${scope}/${target.name}`, "--input", JSON.stringify({
          metadata: { resourceVersion: project.metadata.resourceVersion },
          spec: {
            webgl: { releasePolicy: "latest" },
            ...(currentPin ? { webglPublicationRef: null } : {}),
          },
        }), ...(parsed.values["dry-run"] ? ["--dry-run", "All"] : [])]);
        return { dryRun: Boolean(parsed.values["dry-run"]), mode: "latest",
          previousPublication: currentPin ?? null, project: result,
          next: `appmana projects get ${scope}/${target.name} -o json` };
      }
      const name = resourceName(publicationArg!, "--publication");
      const publication = await invoke(context, "artifact-publications", "get", [`${scope}/${name}`]) as Publication;
      if (publication.metadata?.deletionTimestamp ||
          publication.spec.desiredState !== "Published" || publication.status?.phase !== "Published") {
        throw usageError("the publication must be Published and neither resource may be deleting");
      }
      const ref = publication.spec.artifactRef;
      const artifact = await invoke(context, "build-artifacts", "get", [`${scope}/${resourceName(ref.name, "artifactRef")}`]) as Artifact;
      requireArtifactOwner(artifact, project, target.namespace, target.name!);
      const binding = publication.status.binding as {
        kind?: string;
        artifactUID?: string;
        entrypoint?: unknown;
        files?: unknown;
      } | null;
      if (!ref.uid || artifact.metadata?.uid !== ref.uid || binding?.kind !== "webgl" || binding.artifactUID !== ref.uid) {
        throw usageError("the publication must bind the current artifact UID as WebGL");
      }
      if (typeof binding.entrypoint !== "string" || !binding.entrypoint ||
          !binding.files || typeof binding.files !== "object" || Array.isArray(binding.files)) {
        throw usageError("the WebGL publication binding is missing its entrypoint or file index");
      }
      const files = Object.keys(binding.files);
      for (const suffix of [".loader.js", ".framework.js.br", ".data.br", ".wasm.br"]) {
        const matches = files.filter(path => path.startsWith("Build/") && path.endsWith(suffix));
        if (matches.length !== 1) {
          throw usageError(
            `the WebGL publication cannot be served by public WebGL delivery: expected exactly one Build/*${suffix} file (found ${matches.length})`,
          );
        }
      }
      if (!project.metadata?.resourceVersion || !publication.metadata?.uid) {
        throw usageError("project resource version and publication UID are required for selection");
      }
      const result = await invoke(context, "build-projects", "patch", [`${scope}/${target.name}`, "--input", JSON.stringify({
        metadata: { resourceVersion: project.metadata.resourceVersion },
        spec: {
          webgl: { releasePolicy: followLatest ? "latest" : "pinned" },
          webglPublicationRef: { name, uid: publication.metadata.uid },
        },
      }), ...(parsed.values["dry-run"] ? ["--dry-run", "All"] : [])]);
      return { dryRun: Boolean(parsed.values["dry-run"]), mode: followLatest ? "latest" : "pinned",
        previousPublication: project.spec.webglPublicationRef ?? null,
        project: result,
        next: `appmana projects get ${scope}/${target.name} -o json`,
        ...(followLatest ? {} : { followLatest: `appmana projects follow-latest ${scope}/${target.name}` }) };
    },
  },
  {
    noun: "projects", verb: "follow-latest",
    summary: "Restore automatic follow-latest promotion for a project's WebGL release and/or StreamingDeployment.",
    positionals: [{ name: "project", required: true }],
    options: {
      webgl: { type: "boolean", description: "Restore spec.webgl.releasePolicy=latest and clear any manual spec.webglPublicationRef pin" },
      streaming: { type: "boolean", description: "Restore spec.releasePolicy=latest on the project's StreamingDeployment" },
      deployment: { type: "string", description: "StreamingDeployment name (implies --streaming; required when multiple deployments exist)" },
      "dry-run": { type: "boolean", description: "Validate patches at the API without persisting changes" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const dryRun = Boolean(parsed.values["dry-run"]);
      const dryArgs = dryRun ? ["--dry-run", "All"] : [];
      const explicitWebgl = Boolean(parsed.values.webgl);
      const explicitStreaming = Boolean(parsed.values.streaming) || parsed.values.deployment !== undefined;
      const autoMode = !explicitWebgl && !explicitStreaming;

      const project = await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]) as Project;
      if (project.metadata?.deletionTimestamp) {
        throw usageError("the project is deleting");
      }

      const hasWebglSurface = Boolean(
        project.spec.targets?.webgl ||
        project.spec.webglPublicationRef ||
        project.spec.webgl?.releasePolicy,
      );
      const hasStreamingTargets = Boolean(project.spec.targets?.linux || project.spec.targets?.windows);
      const wantsWebgl = explicitWebgl || (autoMode && hasWebglSurface);
      const wantsStreaming = explicitStreaming || (autoMode && (hasStreamingTargets || !wantsWebgl));

      const out: Record<string, unknown> = { dryRun };

      if (wantsWebgl) {
        const resourceVersion = project.metadata?.resourceVersion;
        if (!resourceVersion) {
          throw usageError("project resource version is required to restore WebGL follow-latest");
        }
        const currentPin = project.spec.webglPublicationRef ?? null;
        const patchedProject = await invoke(context, "build-projects", "patch", [
          `${scope}/${target.name}`,
          "--input",
          JSON.stringify({
            metadata: { resourceVersion },
            spec: {
              webgl: { releasePolicy: "latest" },
              ...(currentPin ? { webglPublicationRef: null } : {}),
            },
          }),
          ...dryArgs,
        ]);
        out.webgl = {
          mode: "latest",
          previousPublication: currentPin,
          project: patchedProject,
        };
      }

      if (wantsStreaming) {
        let deploymentName = parsed.values.deployment !== undefined ? String(parsed.values.deployment) : undefined;
        if (deploymentName) {
          resourceName(deploymentName, "--deployment");
        } else {
          const matches: string[] = [];
          const cursors = new Set<string>();
          let cursor: string | undefined;
          do {
            const page = await invoke(context, "streaming-deployments", "list", [
              "--cluster", target.cluster, "--namespace", target.namespace, "--project", target.name!,
              ...(cursor ? ["--continue", cursor] : []),
            ]) as { items: Deployment[]; metadata?: { continue?: string } };
            matches.push(...page.items.map(item => item.metadata?.name).filter((n): n is string => Boolean(n)));
            cursor = page.metadata?.continue || undefined;
            if (cursor && cursors.has(cursor)) {
              throw usageError("deployment pagination repeated a cursor; no deployment was changed");
            }
            if (cursor) cursors.add(cursor);
          } while (cursor);
          if (matches.length === 0 && autoMode && wantsWebgl) {
            deploymentName = undefined;
          } else if (matches.length !== 1) {
            throw usageError(`found ${matches.length} deployments for this project${matches.length ? ` (${matches.join(", ")})` : ""}; specify --deployment`);
          } else {
            [deploymentName] = matches;
          }
        }
        if (deploymentName) {
          const depPath = `${scope}/${deploymentName}`;
          const deployment = await invoke(context, "streaming-deployments", "get", [depPath]) as Deployment;
          if (deployment.spec.projectRef.name !== target.name) {
            throw usageError("the deployment belongs to another project");
          }
          const resourceVersion = deployment.metadata?.resourceVersion;
          if (!resourceVersion) {
            throw usageError("deployment has no resource version; refusing an unguarded update");
          }
          const previousArtifact = deployment.spec.artifactRef?.name ?? deployment.status?.artifactRef?.name ?? null;
          const patchedDeployment = await invoke(context, "streaming-deployments", "patch", [
            depPath,
            "--input",
            JSON.stringify({
              metadata: { resourceVersion },
              spec: { releasePolicy: "latest", artifactRef: { name: "latest" } },
            }),
            ...dryArgs,
          ]);
          out.streaming = {
            mode: "latest",
            deploymentName,
            previousArtifact,
            deployment: patchedDeployment,
          };
        }
      }

      out.next = `appmana projects get ${scope}/${target.name} -o json`;
      return out;
    },
  },
  {
    noun: "projects", verb: "publish",
    summary: "Create a public streaming alias using the website's ArtifactAlias contract. Does not overwrite existing aliases or imply readiness.",
    positionals: [{ name: "project", required: true }],
    options: {
      alias: { type: "string", required: true, description: "New public link name" },
      deployment: { type: "string", required: true, description: "StreamingDeployment to publish in the project's workspace" },
      "dry-run": { type: "boolean", description: "Validate alias creation at the API without persisting it" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const alias = resourceName(String(parsed.values.alias), "--alias");
      const deploymentName = resourceName(String(parsed.values.deployment), "--deployment");
      await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]);
      const deployment = await invoke(context, "streaming-deployments", "get", [`${scope}/${deploymentName}`]) as Deployment;
      if (deployment.spec.projectRef.name !== target.name) throw usageError("the deployment belongs to another project");
      // Let the API validate alias syntax/availability and enforce authorization.
      // Create, never upsert: an occupied public link must not be retargeted.
      const result = await invoke(context, "artifact-aliases", "create", ["--cluster", target.cluster, "--namespace", target.namespace,
        "--input", JSON.stringify({
          metadata: { name: alias, namespace: target.namespace },
          spec: { alias, targetRef: { kind: "StreamingDeployment", name: deploymentName } },
        }), ...(parsed.values["dry-run"] ? ["--dry-run", "All"] : []),
      ]);
      return {
        dryRun: Boolean(parsed.values["dry-run"]), alias: result,
        next: `appmana artifact-aliases get ${scope}/${alias} -o json`,
      };
    },
  },
  {
    noun: "projects", verb: "deploy",
    summary: "Deploy an existing immutable artifact through AppMana; preserve all other deployment settings. Does not build or wait for readiness.",
    positionals: [{ name: "project", required: true }],
    options: {
      artifact: { type: "string", required: true, description: "BuildArtifact name in the project's workspace" },
      deployment: { type: "string", description: "StreamingDeployment name (required when the project has multiple deployments)" },
      "dry-run": { type: "boolean", description: "Validate the patch at the API without persisting it" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const artifactName = resourceName(String(parsed.values.artifact), "--artifact");
      const project = await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]) as { metadata?: { uid?: string } };
      const artifact = await invoke(context, "build-artifacts", "get", [`${scope}/${artifactName}`]) as Artifact;
      if (artifact.spec.projectRef.name !== target.name ||
          (artifact.spec.projectRef.namespace && artifact.spec.projectRef.namespace !== target.namespace) ||
          (artifact.spec.projectRef.uid && artifact.spec.projectRef.uid !== project.metadata?.uid)) {
        throw usageError("the artifact does not belong to the current project");
      }
      const oci = artifact.spec.oci;
      if (!oci || typeof oci.digest !== "string" || !/^sha256:[a-f0-9]{64}$/.test(oci.digest) ||
          typeof oci.repository !== "string" || !oci.repository) {
        throw usageError("the artifact must reference an immutable OCI digest");
      }
      let deploymentName = parsed.values.deployment as string | undefined;
      if (deploymentName) resourceName(deploymentName, "--deployment");
      else {
        const matches: string[] = [];
        const cursors = new Set<string>();
        let cursor: string | undefined;
        do {
          const page = await invoke(context, "streaming-deployments", "list", [
            "--cluster", target.cluster, "--namespace", target.namespace, "--project", target.name!,
            ...(cursor ? ["--continue", cursor] : []),
          ]) as { items: Deployment[]; metadata?: { continue?: string } };
          matches.push(...page.items.map(item => item.metadata?.name).filter((name): name is string => !!name));
          cursor = page.metadata?.continue || undefined;
          if (cursor && cursors.has(cursor)) throw usageError("deployment pagination repeated a cursor; no deployment was changed");
          if (cursor) cursors.add(cursor);
        } while (cursor);
        if (matches.length !== 1) throw usageError(`found ${matches.length} deployments for this project${matches.length ? ` (${matches.join(", ")})` : ""}; specify --deployment`);
        [deploymentName] = matches;
      }
      const name = `${scope}/${deploymentName}`;
      // Read again after discovery to acquire the concurrency precondition.
      const deployment = await invoke(context, "streaming-deployments", "get", [name]) as Deployment;
      if (deployment.spec.projectRef.name !== target.name) throw usageError("the deployment belongs to another project");
      const platforms = ["windows", "linux"] as const;
      const enabled = platforms.filter(platform => deployment.spec.platforms[platform]);
      if (!enabled.length || enabled.some(platform => !artifact.spec.platforms.includes(platform))) {
        throw usageError("the artifact does not support all enabled deployment platforms");
      }
      const resourceVersion = deployment.metadata?.resourceVersion;
      if (!resourceVersion) throw usageError("deployment has no resource version; refusing an unguarded update");
      const previousArtifact = deployment.spec.artifactRef?.name ?? deployment.status?.artifactRef?.name ?? null;
      const result = await invoke(context, "streaming-deployments", "patch", [name, "--input", JSON.stringify({
        metadata: { resourceVersion }, spec: { releasePolicy: "pinned", artifactRef: { name: artifactName } },
      }), ...(parsed.values["dry-run"] ? ["--dry-run", "All"] : [])]);
      return {
        dryRun: Boolean(parsed.values["dry-run"]), previousArtifact,
        artifact: artifactName, image: `${oci.repository}@${oci.digest}`,
        deployment: result,
        next: `appmana streaming-deployments get ${name} -o json`,
        followLatest: `appmana projects follow-latest ${scope}/${target.name} --deployment ${deploymentName}`,
      };
    },
  },
  {
    noun: "projects", verb: "webgl-manifest",
    summary: "Resolve a Published, UID-bound WebGL release into a WebGlBuildManifest, optionally writing it or downloading and decompressing verified assets.",
    positionals: [{ name: "project", required: true }],
    options: {
      publication: { type: "string", description: "Published WebGL ArtifactPublication in this workspace (default: spec.webglPublicationRef.name)" },
      write: { type: "string", description: "Write the resolved WebGlBuildManifest JSON to this file path" },
      "download-dir": { type: "string", description: "Download loader, framework, data, and wasm assets into this directory, verifying SHA-256 digests" },
      decompress: { type: "boolean", description: "Decompress .br/.gz files in --download-dir and write <dir>/build.json for local playback" },
    },
    run: async (context, parsed) => {
      const target = parseTarget(parsed.positionals[0], context.config, context.global, { requireName: true });
      const scope = `${target.cluster}/${target.namespace}`;
      const decompress = Boolean(parsed.values.decompress);
      const downloadDir = parsed.values["download-dir"] !== undefined ? String(parsed.values["download-dir"]) : undefined;
      const writePath = parsed.values.write !== undefined ? String(parsed.values.write) : undefined;
      if (decompress && !downloadDir) {
        throw usageError("--decompress requires --download-dir");
      }

      const project = await invoke(context, "build-projects", "get", [`${scope}/${target.name}`]) as Project;
      const explicitPub = parsed.values.publication !== undefined ? String(parsed.values.publication) : undefined;
      const selectedRef = project.spec.webgl?.releasePolicy === "pinned"
        ? project.spec.webglPublicationRef
        : (project.spec.webglPublicationRef ?? project.status?.webglPublicationRef);
      const publicationNameRaw = explicitPub ?? selectedRef?.name;
      if (!publicationNameRaw) {
        throw usageError("the project has no selected WebGL publication; pass --publication <name>");
      }
      const publicationName = resourceName(publicationNameRaw, "--publication");
      const publication = await invoke(context, "artifact-publications", "get", [`${scope}/${publicationName}`]) as Publication;

      if (project.metadata?.deletionTimestamp || publication.metadata?.deletionTimestamp ||
          publication.spec.desiredState !== "Published" || publication.status?.phase !== "Published") {
        throw usageError("the publication must be Published and neither resource may be deleting");
      }
      if (!explicitPub && selectedRef?.uid && publication.metadata?.uid !== selectedRef.uid) {
        throw usageError("the project's selected WebGL publication UID no longer matches the publication resource");
      }
      const ref = publication.spec.artifactRef;
      const artifact = await invoke(context, "build-artifacts", "get", [`${scope}/${resourceName(ref.name, "artifactRef")}`]) as Artifact;
      requireArtifactOwner(artifact, project, target.namespace, target.name!);

      const binding = (publication.status?.binding ?? null) as PublicationBinding | null;
      if (!ref.uid || artifact.metadata?.uid !== ref.uid || binding?.kind !== "webgl" || binding.artifactUID !== ref.uid) {
        throw usageError("the publication must bind the current artifact UID as WebGL");
      }
      if (!publication.metadata?.uid) {
        throw usageError("publication UID is required");
      }
      const files = binding.files;
      if (!files || typeof files !== "object") {
        throw usageError("the publication binding does not contain a WebGL file manifest");
      }

      const rawStatusUrl = typeof publication.status?.url === "string" && publication.status.url
        ? publication.status.url
        : `https://cdn.appmana.com/oci/${publication.metadata.uid}/`;
      const baseUrl = rawStatusUrl.endsWith("/") ? rawStatusUrl : `${rawStatusUrl}/`;
      const entrypoint = binding.entrypoint ? validateSafeRelativeArtifactPath(binding.entrypoint) : "index.html";

      const loaderPath = pickBuildFilePath(files, [".loader.js"], "loader");
      const frameworkPath = pickBuildFilePath(files, [".framework.js.br", ".framework.js.gz", ".framework.js"], "framework");
      const dataPath = pickBuildFilePath(files, [".data.br", ".data.gz", ".data"], "data");
      const wasmPath = pickBuildFilePath(files, [".wasm.br", ".wasm.gz", ".wasm"], "wasm");

      const encodedSizes: BundleSizes = {
        wasm: numericSize(files[wasmPath]),
        data: numericSize(files[dataPath]),
        framework: numericSize(files[frameworkPath]),
        loader: numericSize(files[loaderPath]),
        total: numericSize(files[wasmPath]) + numericSize(files[dataPath]) + numericSize(files[frameworkPath]) + numericSize(files[loaderPath]),
      };

      const compression: "br" | "gzip" | "none" = wasmPath.endsWith(".br") ? "br" : wasmPath.endsWith(".gz") ? "gzip" : "none";
      const hasRemoteBuildJson = Object.prototype.hasOwnProperty.call(files, "build.json");
      const manifestUrl = hasRemoteBuildJson ? `${baseUrl}build.json` : undefined;
      const fetcher = context.fetchImpl ?? fetch;

      let remoteMeta: Partial<WebGlManifestOutput> | null = null;
      if (manifestUrl) {
        const res = await fetcher(manifestUrl, { cache: "no-store" });
        if (!res.ok) {
          throw new CliError("ERROR", `failed to fetch ${manifestUrl} (HTTP ${res.status})`);
        }
        const buf = await responseToBuffer(res);
        const expectedBuildJsonDigest = files["build.json"]?.digest;
        if (expectedBuildJsonDigest && /^sha256:[a-f0-9]{64}$/.test(expectedBuildJsonDigest)) {
          const actualDigest = sha256Digest(buf);
          if (actualDigest !== expectedBuildJsonDigest) {
            throw new CliError("ERROR", `SHA-256 digest mismatch for build.json: expected ${expectedBuildJsonDigest}, got ${actualDigest}`);
          }
        }
        remoteMeta = JSON.parse(buf.toString("utf8")) as Partial<WebGlManifestOutput>;
      }

      const mergedFiles: Record<string, BindingFileRecord> = {};
      for (const [k, v] of Object.entries(files)) {
        const remoteFile = remoteMeta?.files?.[k];
        mergedFiles[k] = {
          ...v,
          ...(typeof remoteFile?.decodedSize === "number" ? { decodedSize: remoteFile.decodedSize } : {}),
        };
      }

      const remoteDecoded = remoteMeta?.decodedSizes ?? remoteMeta?.sizes;
      const decodedSizes: BundleSizes | undefined = remoteDecoded
        ? {
            wasm: Number(remoteDecoded.wasm ?? encodedSizes.wasm),
            data: Number(remoteDecoded.data ?? encodedSizes.data),
            framework: Number(remoteDecoded.framework ?? encodedSizes.framework),
            loader: Number(remoteDecoded.loader ?? encodedSizes.loader),
            total:
              Number(remoteDecoded.wasm ?? encodedSizes.wasm) +
              Number(remoteDecoded.data ?? encodedSizes.data) +
              Number(remoteDecoded.framework ?? encodedSizes.framework) +
              Number(remoteDecoded.loader ?? encodedSizes.loader),
          }
        : undefined;

      let manifest: WebGlManifestOutput = {
        schemaVersion: 1,
        release: remoteMeta?.release || publication.metadata.uid,
        ...(binding.digest ? { digest: binding.digest } : {}),
        publication: publicationName,
        publicationUid: publication.metadata.uid,
        baseUrl,
        entrypointUrl: `${baseUrl}${encodeRelativeUrlPath(entrypoint)}`,
        ...(manifestUrl ? { manifestUrl } : {}),
        ...(remoteMeta?.companyName ? { companyName: remoteMeta.companyName } : {}),
        ...(remoteMeta?.productName ? { productName: remoteMeta.productName } : {}),
        ...(remoteMeta?.productVersion ? { productVersion: remoteMeta.productVersion } : {}),
        ...(remoteMeta?.unityVersion ? { unityVersion: remoteMeta.unityVersion } : {}),
        compression,
        ...(Array.isArray(remoteMeta?.graphicsAPIs) ? { graphicsAPIs: remoteMeta.graphicsAPIs } : {}),
        build: {
          loaderUrl: `${baseUrl}${encodeRelativeUrlPath(loaderPath)}`,
          frameworkUrl: `${baseUrl}${encodeRelativeUrlPath(frameworkPath)}`,
          dataUrl: `${baseUrl}${encodeRelativeUrlPath(dataPath)}`,
          codeUrl: `${baseUrl}${encodeRelativeUrlPath(wasmPath)}`,
          streamingAssetsUrl: `${baseUrl}StreamingAssets`,
        },
        encodedSizes,
        ...(decodedSizes ? { decodedSizes } : {}),
        sizes: decodedSizes ? { ...decodedSizes } : { ...encodedSizes },
        files: mergedFiles,
      };

      if (downloadDir) {
        const resolvedDir = resolve(downloadDir);
        mkdirSync(resolvedDir, { recursive: true });

        const assetsToDownload = [
          { key: "loader" as const, relPath: loaderPath },
          { key: "framework" as const, relPath: frameworkPath },
          { key: "data" as const, relPath: dataPath },
          { key: "wasm" as const, relPath: wasmPath },
        ];

        const downloadedEncoded = { wasm: 0, data: 0, framework: 0, loader: 0 };
        const downloadedDecoded = { wasm: 0, data: 0, framework: 0, loader: 0 };
        const localNames = { wasm: "", data: "", framework: "", loader: "" };
        const localFilesMap: Record<string, BindingFileRecord> = {};

        for (const item of assetsToDownload) {
          const fileEntry = files[item.relPath];
          const expectedDigest = fileEntry?.digest;
          if (!expectedDigest || !/^sha256:[a-f0-9]{64}$/.test(expectedDigest)) {
            throw usageError(`publication binding is missing a valid SHA-256 digest for ${item.relPath}`);
          }
          const downloadUrl = `${baseUrl}${encodeRelativeUrlPath(item.relPath)}`;
          const res = await fetcher(downloadUrl);
          if (!res.ok) {
            throw new CliError("ERROR", `failed to download ${downloadUrl} (HTTP ${res.status})`);
          }
          const rawBytes = await responseToBuffer(res);
          const actualDigest = sha256Digest(rawBytes);
          if (actualDigest !== expectedDigest) {
            throw new CliError("ERROR", `SHA-256 digest mismatch for ${item.relPath}: expected ${expectedDigest}, got ${actualDigest}`);
          }

          downloadedEncoded[item.key] = rawBytes.byteLength;
          const origBase = basename(item.relPath);
          if (decompress) {
            const { localName, encoding } = stripCompressionSuffix(origBase);
            const outBytes =
              encoding === "br"
                ? brotliDecompressSync(rawBytes)
                : encoding === "gzip"
                  ? gunzipSync(rawBytes)
                  : rawBytes;
            downloadedDecoded[item.key] = outBytes.byteLength;
            localNames[item.key] = localName;
            writeFileSync(resolve(resolvedDir, localName), outBytes);
            localFilesMap[localName] = {
              size: outBytes.byteLength,
              decodedSize: outBytes.byteLength,
              digest: sha256Digest(outBytes),
            };
          } else {
            downloadedDecoded[item.key] = decodedSizes ? decodedSizes[item.key] : rawBytes.byteLength;
            localNames[item.key] = origBase;
            writeFileSync(resolve(resolvedDir, origBase), rawBytes);
          }
        }

        if (decompress) {
          const exactEncoded: BundleSizes = {
            ...downloadedEncoded,
            total: downloadedEncoded.wasm + downloadedEncoded.data + downloadedEncoded.framework + downloadedEncoded.loader,
          };
          const exactDecoded: BundleSizes = {
            ...downloadedDecoded,
            total: downloadedDecoded.wasm + downloadedDecoded.data + downloadedDecoded.framework + downloadedDecoded.loader,
          };
          const localManifest: WebGlManifestOutput = {
            schemaVersion: 1,
            release: manifest.release,
            ...(manifest.digest ? { digest: manifest.digest } : {}),
            publication: publicationName,
            publicationUid: publication.metadata.uid,
            ...(manifest.companyName ? { companyName: manifest.companyName } : {}),
            ...(manifest.productName ? { productName: manifest.productName } : {}),
            ...(manifest.productVersion ? { productVersion: manifest.productVersion } : {}),
            ...(manifest.unityVersion ? { unityVersion: manifest.unityVersion } : {}),
            compression: "none",
            ...(manifest.graphicsAPIs ? { graphicsAPIs: manifest.graphicsAPIs } : {}),
            build: {
              loaderUrl: localNames.loader,
              frameworkUrl: localNames.framework,
              dataUrl: localNames.data,
              codeUrl: localNames.wasm,
              streamingAssetsUrl: "StreamingAssets",
            },
            encodedSizes: exactEncoded,
            decodedSizes: exactDecoded,
            sizes: { ...exactDecoded },
            files: localFilesMap,
          };
          writeFileSync(resolve(resolvedDir, "build.json"), `${JSON.stringify(localManifest, null, 2)}\n`, "utf8");
          manifest = localManifest;
        }
      }

      if (writePath) {
        const resolvedWrite = resolve(writePath);
        mkdirSync(dirname(resolvedWrite), { recursive: true });
        writeFileSync(resolvedWrite, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
      }

      return manifest;
    },
  },
];
