import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { brotliCompressSync, gzipSync } from "node:zlib";
import { DEFAULT_CONFIG } from "../config";
import { runOperation } from "./manual";
import { projectCommands } from "./projects";
import { parseCommand, type CommandContext } from "./registry";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));
const run = runOperation as jest.Mock;
const context: CommandContext = {
  config: { ...DEFAULT_CONFIG, namespace: "ws" }, store: {} as any,
  env: {}, global: {}, documents: {}, log: () => {},
};
const command = projectCommands.find(spec => spec.verb === "deploy")!;
const deploy = (args: string[] = []) => command.run(context, parseCommand(command, ["game", "--artifact", "built", ...args]));
const project = { metadata: { uid: "project-uid" } };
const artifact = () => ({ spec: {
  projectRef: { name: "game", namespace: "ws", uid: "project-uid" },
  platforms: ["windows"], oci: { repository: "registry/ws/game", digest: `sha256:${"a".repeat(64)}` },
} });
const deployment = () => ({
  metadata: { name: "player", resourceVersion: "42" },
  spec: { projectRef: { name: "game" }, platforms: { windows: true }, artifactRef: { name: "old" }, settings: { targetFrameRate: 60 } },
});

describe("project deployment workflow", () => {
  beforeEach(() => run.mockReset());

  it("rejects an unavailable project before any mutation", async () => {
    run.mockResolvedValueOnce(null);
    await expect(deploy()).rejects.toThrow(/not found or is unavailable/);
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("discovers the deployment and dry-runs only a guarded artifact change through generated commands", async () => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(artifact())
      .mockResolvedValueOnce({ items: [deployment()] }).mockResolvedValueOnce(deployment()).mockResolvedValueOnce({ dry: true });
    expect(await deploy(["--dry-run"])).toMatchObject({ dryRun: true, previousArtifact: "old", artifact: "built", deployment: { dry: true } });
    expect(run.mock.calls[4][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster, namespace: "ws", name: "player", dryRun: "All",
      input: { metadata: { resourceVersion: "42" }, spec: { releasePolicy: "pinned", artifactRef: { name: "built" } } },
    });
  });

  it("applies an explicit deployment without listing or changing settings", async () => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(artifact()).mockResolvedValueOnce(deployment()).mockResolvedValueOnce({});
    await deploy(["--deployment", "player"]);
    expect(run).toHaveBeenCalledTimes(4);
    expect(run.mock.calls[3][2]).not.toHaveProperty("dryRun");
    expect(run.mock.calls[3][2].input.spec).toEqual({ releasePolicy: "pinned", artifactRef: { name: "built" } });
  });

  it("checks every page before choosing a deployment", async () => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(artifact())
      .mockResolvedValueOnce({ items: [deployment()], metadata: { continue: "page-2" } })
      .mockResolvedValueOnce({ items: [{ ...deployment(), metadata: { name: "other" } }] });
    await expect(deploy()).rejects.toThrow(/found 2 deployments/);
    expect(run).toHaveBeenCalledTimes(4);
    expect(run.mock.calls[3][2]).toHaveProperty("continue", "page-2");
  });

  it.each(["name", "namespace", "uid"])("rejects artifact ownership mismatch in %s before mutation", async field => {
    const other = artifact();
    other.spec.projectRef[field as "name"] = "other";
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(other);
    await expect(deploy()).rejects.toThrow(/does not belong/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it("rejects a mutable image reference", async () => {
    const other = artifact(); other.spec.oci.digest = "latest";
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(other);
    await expect(deploy()).rejects.toThrow(/immutable OCI/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it.each(["repository", "digest"])("rejects non-string OCI %s scalars before deployment mutation", async field => {
    const other = artifact();
    Object.assign(other.spec.oci, { [field]: { unexpected: true } });
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(other);
    await expect(deploy()).rejects.toThrow(/immutable OCI/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it.each(["platform", "owner", "version"])("rejects incompatible deployment %s without patching", async kind => {
    const d = deployment();
    if (kind === "platform") Object.assign(d.spec.platforms, { linux: true });
    if (kind === "owner") d.spec.projectRef.name = "other";
    if (kind === "version") d.metadata.resourceVersion = "";
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(artifact()).mockResolvedValueOnce(d);
    await expect(deploy(["--deployment", "player"])).rejects.toThrow();
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("does not retry a conflicting mutation", async () => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(artifact()).mockResolvedValueOnce(deployment()).mockRejectedValueOnce(new Error("Conflict"));
    await expect(deploy(["--deployment", "player"])).rejects.toThrow("Conflict");
    expect(run).toHaveBeenCalledTimes(4);
  });

  it("requires an explicit artifact and refuses cross-workspace artifact paths", async () => {
    expect(() => parseCommand(command, ["game"])).toThrow(/--artifact/);
    await expect(command.run(context, parseCommand(command, ["game", "--artifact", "other/built"]))).rejects.toThrow(/resource name/);
    expect(run).not.toHaveBeenCalled();
  });
});

describe("project streaming publication", () => {
  const publish = projectCommands.find(spec => spec.verb === "publish")!;
  const publishArgs = ["game", "--alias", "public-game", "--deployment", "player"];
  beforeEach(() => run.mockReset());

  it.each([false, true])("creates an alias through the generated API contract (dryRun=%s)", async dryRun => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(deployment()).mockResolvedValueOnce({ status: { phase: "Pending" } });
    const result = await publish.run(context, parseCommand(publish, [...publishArgs, ...(dryRun ? ["--dry-run"] : [])]));
    expect(result).toMatchObject({ dryRun, alias: { status: { phase: "Pending" } } });
    expect(run.mock.calls[2][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster, namespace: "ws",
      input: { apiVersion: "build.appmana.com/v1alpha1", kind: "ArtifactAlias",
        metadata: { name: "public-game", namespace: "ws" },
        spec: { alias: "public-game", targetRef: { kind: "StreamingDeployment", name: "player" } },
      }, ...(dryRun ? { dryRun: "All" } : {}),
    });
  });

  it("refuses to publish another project's deployment", async () => {
    const other = deployment(); other.spec.projectRef.name = "other";
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(other);
    await expect(publish.run(context, parseCommand(publish, publishArgs))).rejects.toThrow(/another project/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it("does not replace an occupied alias or retry a failed create", async () => {
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(deployment()).mockRejectedValueOnce(new Error("AlreadyExists"));
    await expect(publish.run(context, parseCommand(publish, publishArgs))).rejects.toThrow("AlreadyExists");
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("requires the alias and explicit deployment", () => {
    expect(() => parseCommand(publish, ["game"])).toThrow(/--alias/);
    expect(() => parseCommand(publish, ["game", "--alias", "public-game"])).toThrow(/--deployment/);
  });
});

describe("project file publication and WebGL selection", () => {
  const publish = projectCommands.find(spec => spec.verb === "publish-files")!;
  const select = projectCommands.find(spec => spec.verb === "select-webgl")!;
  const fileArtifact = () => ({ ...artifact(), metadata: { uid: "artifact-uid" } });
  const releaseProject = () => ({ ...project, metadata: { ...project.metadata, resourceVersion: "42" }, spec: { webglPublicationRef: { name: "previous", uid: "previous-uid" } } });
  const publication = () => ({ metadata: { uid: "publication-uid" },
    spec: { artifactRef: { name: "built", uid: "artifact-uid" }, desiredState: "Published" },
    status: {
      phase: "Published",
      binding: {
        kind: "webgl",
        artifactUID: "artifact-uid",
        entrypoint: "index.html",
        files: {
          "index.html": { contentType: "text/html" },
          "Build/Game.loader.js": { contentType: "text/javascript" },
          "Build/Game.framework.js.br": { contentEncoding: "br" },
          "Build/Game.data.br": { contentEncoding: "br" },
          "Build/Game.wasm.br": { contentEncoding: "br" },
        },
      },
    },
  });
  const execute = (spec: typeof publish, args: string[]) => spec.run(context, parseCommand(spec, ["game", ...args]));
  beforeEach(() => run.mockReset());

  it.each([false, true])("creates a UID-bound publication without changing project selection (dryRun=%s)", async dryRun => {
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(fileArtifact()).mockResolvedValueOnce({ status: { phase: "Pending" } });
    const result = await execute(publish, ["--artifact", "built", "--publication", "release", ...(dryRun ? ["--dry-run"] : [])]);
    expect(result).toMatchObject({ dryRun, publication: { status: { phase: "Pending" } } });
    expect(run).toHaveBeenCalledTimes(3);
    expect(run.mock.calls[2][2]).toMatchObject({
      namespace: "ws", cluster: DEFAULT_CONFIG.cluster,
      input: { kind: "ArtifactPublication", spec: { desiredState: "Published", artifactRef: { name: "built", uid: "artifact-uid" } } },
    });
    expect(run.mock.calls[2][2].dryRun).toBe(dryRun ? "All" : undefined);
  });

  it.each(["name", "namespace", "uid"])("rejects mismatched file artifact ownership: %s", async field => {
    const a = fileArtifact(); a.spec.projectRef[field as "name"] = "other";
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(a);
    await expect(execute(publish, ["--artifact", "built", "--publication", "release"])).rejects.toThrow(/does not belong/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it("requires an immutable artifact and never replaces an existing publication", async () => {
    const a = fileArtifact(); a.spec.oci.digest = "latest";
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(a);
    await expect(execute(publish, ["--artifact", "built", "--publication", "release"])).rejects.toThrow(/immutable/);
    run.mockReset();
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(fileArtifact()).mockRejectedValueOnce(new Error("AlreadyExists"));
    await expect(execute(publish, ["--artifact", "built", "--publication", "release"])).rejects.toThrow("AlreadyExists");
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("uses the separate WebGL manifest of a mixed artifact", async () => {
    const a = fileArtifact();
    Object.assign(a.spec, { webgl: { oci: { ...a.spec.oci } } });
    a.spec.oci.digest = "not-the-file-manifest";
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(a).mockResolvedValueOnce({});
    await execute(publish, ["--artifact", "built", "--publication", "release"]);
    expect(run).toHaveBeenCalledTimes(3);
  });

  it("requires the artifact UID before requesting publication", async () => {
    const a = fileArtifact(); a.metadata.uid = "";
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(a);
    await expect(execute(publish, ["--artifact", "built", "--publication", "release"])).rejects.toThrow(/artifact UID/);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it.each([false, true])("selects only the UID-bound release with a guarded minimal patch (dryRun=%s)", async dryRun => {
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(publication()).mockResolvedValueOnce(fileArtifact()).mockResolvedValueOnce({});
    const result = await execute(select, ["--publication", "release", ...(dryRun ? ["--dry-run"] : [])]);
    expect(result).toMatchObject({ dryRun, previousPublication: { name: "previous", uid: "previous-uid" } });
    expect(run.mock.calls[3][2].input).toEqual({
      metadata: { resourceVersion: "42" },
      spec: { webgl: { releasePolicy: "pinned" }, webglPublicationRef: { name: "release", uid: "publication-uid" } },
    });
    expect(run.mock.calls[3][2].dryRun).toBe(dryRun ? "All" : undefined);
  });

  it.each(["phase", "desiredState", "deleting", "artifactUID", "kind", "bindingUID", "publicationUID", "version"])("refuses unsafe WebGL selection: %s", async failure => {
    const p = publication(), project = releaseProject();
    if (failure === "phase") p.status.phase = "Pending";
    if (failure === "desiredState") p.spec.desiredState = "Withdrawn";
    if (failure === "deleting") Object.assign(p.metadata, { deletionTimestamp: "now" });
    if (failure === "artifactUID") p.spec.artifactRef.uid = "old";
    if (failure === "kind") p.status.binding.kind = "download";
    if (failure === "bindingUID") p.status.binding.artifactUID = "old";
    if (failure === "publicationUID") p.metadata.uid = "";
    if (failure === "version") project.metadata.resourceVersion = "";
    run.mockResolvedValueOnce(project).mockResolvedValueOnce(p).mockResolvedValueOnce(fileArtifact());
    await expect(execute(select, ["--publication", "release"])).rejects.toThrow();
    expect(run.mock.calls.length).toBeLessThanOrEqual(3);
  });

  it.each([false, true])("refuses WebGL selection (dryRun=%s) when publication uses .unityweb instead of required Brotli player files", async dryRun => {
    const p = publication();
    p.status.binding.files = {
      "index.html": { contentType: "text/html" },
      "Build/Game.loader.js": { contentType: "text/javascript" },
      "Build/Game.framework.js.unityweb": { contentEncoding: "gzip" },
      "Build/Game.data.unityweb": { contentEncoding: "gzip" },
      "Build/Game.wasm.unityweb": { contentEncoding: "gzip" },
    } as any;
    run.mockResolvedValueOnce(releaseProject()).mockResolvedValueOnce(p).mockResolvedValueOnce(fileArtifact());
    await expect(execute(select, ["--publication", "release", ...(dryRun ? ["--dry-run"] : [])]))
      .rejects.toThrow(/\.framework\.js\.br/);
    expect(run).toHaveBeenCalledTimes(3);
  });
});

describe("projects webgl-manifest", () => {
  const manifestCmd = projectCommands.find(spec => spec.verb === "webgl-manifest")!;
  const sha = (buf: Buffer) => `sha256:${createHash("sha256").update(buf).digest("hex")}`;

  const rawLoader = Buffer.from("function createUnityInstance(){}", "utf8");
  const rawFramework = Buffer.from("framework-code-".repeat(40), "utf8");
  const rawData = Buffer.from("scene-data-".repeat(100), "utf8");
  const rawWasm = Buffer.from("wasm-binary-".repeat(200), "utf8");

  const brFramework = brotliCompressSync(rawFramework);
  const gzData = gzipSync(rawData);
  const brWasm = brotliCompressSync(rawWasm);

  const remoteBuildJsonObj = {
    schemaVersion: 1,
    release: "20261124T010804000Z",
    companyName: "AppMana",
    productName: "Elemental",
    productVersion: "2.1.0",
    unityVersion: "6000.3.10f1",
    graphicsAPIs: ["WebGPU", "OpenGLES3"],
    decodedSizes: {
      wasm: rawWasm.byteLength,
      data: rawData.byteLength,
      framework: rawFramework.byteLength,
      loader: rawLoader.byteLength,
      total: rawWasm.byteLength + rawData.byteLength + rawFramework.byteLength + rawLoader.byteLength,
    },
  };
  const remoteBuildJsonBytes = Buffer.from(JSON.stringify(remoteBuildJsonObj), "utf8");

  const pubProject = () => ({
    metadata: { uid: "project-uid", resourceVersion: "42" },
    spec: { webglPublicationRef: { name: "pub-1", uid: "pub-uid-1" } },
  });
  const pubArtifact = () => ({
    metadata: { uid: "artifact-uid" },
    spec: {
      projectRef: { name: "game", namespace: "ws", uid: "project-uid" },
      platforms: [],
      webgl: { oci: { repository: "harbor.appmana.com/ws-build/game", digest: `sha256:${"c".repeat(64)}` } },
    },
  });
  const pubResource = (includeBuildJson = true) => ({
    metadata: { name: "pub-1", uid: "pub-uid-1" },
    spec: { artifactRef: { name: "built", uid: "artifact-uid" }, desiredState: "Published" },
    status: {
      phase: "Published",
      url: "https://cdn.appmana.com/oci/pub-uid-1/",
      binding: {
        kind: "webgl",
        artifactUID: "artifact-uid",
        digest: `sha256:${"d".repeat(64)}`,
        entrypoint: "index.html",
        files: {
          "index.html": { size: 512, digest: `sha256:${"1".repeat(64)}` },
          "Build/Elemental.loader.js": { size: rawLoader.byteLength, digest: sha(rawLoader) },
          "Build/Elemental.framework.js.br": { size: brFramework.byteLength, digest: sha(brFramework), contentEncoding: "br" },
          "Build/Elemental.data.gz": { size: gzData.byteLength, digest: sha(gzData), contentEncoding: "gzip" },
          "Build/Elemental.wasm.br": { size: brWasm.byteLength, digest: sha(brWasm), contentEncoding: "br" },
          ...(includeBuildJson
            ? { "build.json": { size: remoteBuildJsonBytes.byteLength, digest: sha(remoteBuildJsonBytes) } }
            : {}),
        },
      },
    },
  });

  beforeEach(() => run.mockReset());

  it("resolves manifest from selected publication, merges remote build.json, and writes --write", async () => {
    const tmp = mkdtempSync(join(tmpdir(), "webgl-manifest-write-"));
    try {
      const outPath = join(tmp, "nested", "manifest.json");
      const fetchImpl = jest.fn(async (url: string) => {
        expect(url).toBe("https://cdn.appmana.com/oci/pub-uid-1/build.json");
        return new Response(remoteBuildJsonBytes, { status: 200 });
      });

      run.mockResolvedValueOnce(pubProject()).mockResolvedValueOnce(pubResource(true)).mockResolvedValueOnce(pubArtifact());

      const result = await manifestCmd.run(
        { ...context, fetchImpl },
        parseCommand(manifestCmd, ["game", "--write", outPath]),
      ) as any;

      expect(result).toMatchObject({
        schemaVersion: 1,
        release: "20261124T010804000Z",
        publication: "pub-1",
        publicationUid: "pub-uid-1",
        companyName: "AppMana",
        productName: "Elemental",
        unityVersion: "6000.3.10f1",
        graphicsAPIs: ["WebGPU", "OpenGLES3"],
        manifestUrl: "https://cdn.appmana.com/oci/pub-uid-1/build.json",
        decodedSizes: remoteBuildJsonObj.decodedSizes,
      });
      expect(JSON.parse(readFileSync(outPath, "utf8"))).toEqual(result);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("downloads, verifies SHA-256 digests, decompresses .br/.gz files, and writes local build.json", async () => {
    const tmp = mkdtempSync(join(tmpdir(), "webgl-manifest-dl-"));
    try {
      const payloads: Record<string, Buffer> = {
        "https://cdn.appmana.com/oci/pub-uid-1/build.json": remoteBuildJsonBytes,
        "https://cdn.appmana.com/oci/pub-uid-1/Build/Elemental.loader.js": rawLoader,
        "https://cdn.appmana.com/oci/pub-uid-1/Build/Elemental.framework.js.br": brFramework,
        "https://cdn.appmana.com/oci/pub-uid-1/Build/Elemental.data.gz": gzData,
        "https://cdn.appmana.com/oci/pub-uid-1/Build/Elemental.wasm.br": brWasm,
      };
      const fetchImpl = jest.fn(async (url: string) => new Response(payloads[url], { status: 200 }));

      run.mockResolvedValueOnce(pubProject()).mockResolvedValueOnce(pubResource(true)).mockResolvedValueOnce(pubArtifact());

      const localManifest = await manifestCmd.run(
        { ...context, fetchImpl },
        parseCommand(manifestCmd, ["game", "--download-dir", tmp, "--decompress"]),
      ) as any;

      expect(localManifest.compression).toBe("none");
      expect(localManifest.build).toEqual({
        loaderUrl: "Elemental.loader.js",
        frameworkUrl: "Elemental.framework.js",
        dataUrl: "Elemental.data",
        codeUrl: "Elemental.wasm",
        streamingAssetsUrl: "StreamingAssets",
      });
      expect(localManifest.decodedSizes).toEqual(remoteBuildJsonObj.decodedSizes);
      expect(localManifest.encodedSizes.wasm).toBe(brWasm.byteLength);

      expect(readFileSync(join(tmp, "Elemental.wasm"))).toEqual(rawWasm);
      expect(readFileSync(join(tmp, "Elemental.data"))).toEqual(rawData);
      expect(readFileSync(join(tmp, "Elemental.framework.js"))).toEqual(rawFramework);
      expect(readFileSync(join(tmp, "Elemental.loader.js"))).toEqual(rawLoader);
      expect(JSON.parse(readFileSync(join(tmp, "build.json"), "utf8"))).toEqual(localManifest);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("refuses corrupted downloads on SHA-256 mismatch and enforces UID/Published ownership", async () => {
    const tmp = mkdtempSync(join(tmpdir(), "webgl-manifest-corrupt-"));
    try {
      const fetchImpl = jest.fn(async () => new Response(Buffer.from("tampered"), { status: 200 }));
      run.mockResolvedValueOnce(pubProject()).mockResolvedValueOnce(pubResource(false)).mockResolvedValueOnce(pubArtifact());

      await expect(
        manifestCmd.run({ ...context, fetchImpl }, parseCommand(manifestCmd, ["game", "--download-dir", tmp])),
      ).rejects.toThrow(/SHA-256 digest mismatch/);
      expect(existsSync(join(tmp, "Elemental.loader.js"))).toBe(false);

      // Mismatched publication UID when reading default selected publication fails closed
      run.mockReset();
      const stalePub = pubResource(false);
      stalePub.metadata.uid = "replaced-pub-uid";
      run.mockResolvedValueOnce(pubProject()).mockResolvedValueOnce(stalePub);
      await expect(manifestCmd.run(context, parseCommand(manifestCmd, ["game"]))).rejects.toThrow(/UID/);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("resolves status.webglPublicationRef when spec.webgl.releasePolicy is latest and spec.webglPublicationRef was cleared", async () => {
    run
      .mockResolvedValueOnce({
        metadata: { uid: "project-uid", resourceVersion: "55" },
        spec: { webgl: { releasePolicy: "latest" } },
        status: { webglPublicationRef: { name: "webgl-auto-1", uid: "pub-uid-1" } },
      })
      .mockResolvedValueOnce(pubResource(false))
      .mockResolvedValueOnce(pubArtifact());

    const result = await manifestCmd.run(context, parseCommand(manifestCmd, ["game"])) as any;
    expect(result.publication).toBe("webgl-auto-1");
    expect(result.publicationUid).toBe("pub-uid-1");
  });
});

describe("projects follow-latest workflow", () => {
  beforeEach(() => run.mockReset());

  it("restores WebGL follow-latest and clears legacy Harbor export pin on a WebGL-only project", async () => {
    const followCmd = projectCommands.find(spec => spec.verb === "follow-latest");
    expect(followCmd).toBeDefined();
    run
      .mockResolvedValueOnce({
        metadata: { uid: "project-uid", resourceVersion: "47" },
        spec: {
          targets: { linux: false, windows: false, webgl: true },
          webgl: { graphicsApIs: ["WebGPU", "OpenGLES3"] },
          webglPublicationRef: { name: "tennis-webgl-eef7d52a", uid: "9115d487" },
        },
      })
      .mockResolvedValueOnce({ metadata: { resourceVersion: "48" }, spec: { webgl: { releasePolicy: "latest" } } });

    const result = await followCmd!.run(context, parseCommand(followCmd!, ["propaganda-tennis"])) as any;
    expect(result).toMatchObject({
      dryRun: false,
      webgl: {
        mode: "latest",
        previousPublication: { name: "tennis-webgl-eef7d52a", uid: "9115d487" },
      },
    });
    expect(run).toHaveBeenCalledTimes(2);
    expect(run.mock.calls[1][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "ws",
      name: "propaganda-tennis",
      input: {
        metadata: { resourceVersion: "47" },
        spec: {
          webgl: { releasePolicy: "latest" },
          webglPublicationRef: null,
        },
      },
    });
  });

  it("restores StreamingDeployment follow-latest when --deployment is specified or project is streaming-only", async () => {
    const followCmd = projectCommands.find(spec => spec.verb === "follow-latest")!;
    run
      .mockResolvedValueOnce({
        metadata: { uid: "project-uid", resourceVersion: "12" },
        spec: { targets: { linux: true, windows: false, webgl: false } },
      })
      .mockResolvedValueOnce({ items: [deployment()] })
      .mockResolvedValueOnce(deployment())
      .mockResolvedValueOnce({ metadata: { name: "player" } });

    const result = await followCmd.run(context, parseCommand(followCmd, ["game", "--dry-run"])) as any;
    expect(result).toMatchObject({
      dryRun: true,
      streaming: { mode: "latest", previousArtifact: "old", deploymentName: "player" },
    });
    expect(run.mock.calls[3][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "ws",
      name: "player",
      dryRun: "All",
      input: {
        metadata: { resourceVersion: "42" },
        spec: { releasePolicy: "latest", artifactRef: { name: "latest" } },
      },
    });
  });
});
