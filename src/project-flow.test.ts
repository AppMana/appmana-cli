import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Kind, parse } from "graphql";
import { main } from "./main";

// Exercise parsing, registry, generated documents, auth and HTTP transport
// together. This is a contract test, not a substitute for server validation.
it("uses the existing authenticated GraphQL path throughout streaming and WebGL project flows", async () => {
  const calls: { field: string; variables: any }[] = [];
  const project = { metadata: { name: "game", namespace: "team", uid: "project", resourceVersion: "9" }, spec: {} };
  const publication = { metadata: { name: "release", uid: "publication" },
    spec: { artifactRef: { name: "built", uid: "artifact" }, desiredState: "Published" },
    status: {
      phase: "Published",
      binding: {
        kind: "webgl",
        artifactUID: "artifact",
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
  };
  const deployment = { metadata: { name: "player", resourceVersion: "7" }, spec: {
    projectRef: { name: "game" }, platforms: { windows: true }, artifactRef: { name: "old" },
  } };
  const env = { APPMANA_TOKEN: "test-token", APPMANA_NAMESPACE: "team", APPMANA_CONFIG_DIR: mkdtempSync(join(tmpdir(), "cli-flow-")) };
  const fetchImpl = jest.fn(async (url: string, init?: RequestInit) => {
    expect(url).toBe("https://appmana.com/graphql");
    expect(init?.headers).toMatchObject({ authorization: "Bearer test-token" });
    const body = JSON.parse(String(init?.body));
    const operation = parse(body.query).definitions.find(d => d.kind === Kind.OPERATION_DEFINITION)!;
    if (operation.kind !== Kind.OPERATION_DEFINITION) throw new Error("missing operation");
    const selection = operation.selectionSet.selections[0];
    if (selection.kind !== Kind.FIELD) throw new Error("missing field");
    const field = selection.name.value;
    calls.push({ field, variables: body.variables });
    const results: Record<string, unknown> = {
      buildToStreamCreateProjectResources: { project },
      patchBuildNamespacedBuildProject: project,
      buildToStreamSubmitBuild: { metadata: { name: "build-1" } },
      readBuildNamespacedBuildProject: project,
      readBuildNamespacedBuildArtifact: { metadata: { uid: "artifact" }, spec: {
        projectRef: { name: "game", namespace: "team", uid: "project" }, platforms: ["windows"],
        oci: { repository: "registry/team/game", digest: `sha256:${"b".repeat(64)}` },
      } },
      readBuildNamespacedStreamingDeployment: deployment,
      patchBuildNamespacedStreamingDeployment: deployment,
      createBuildNamespacedArtifactAlias: { metadata: { name: "play-game" }, status: { phase: "Pending" } },
      createBuildNamespacedArtifactPublication: publication,
      buildToStreamSelectWebglBuild: { dryRun: false, url: { link: null, watchPath: "/watch/webgl/team/game", mode: "pinned", artifact: "built", publication: "release" }, previous: null },
      buildToStreamWebglBuilds: { urls: [], builds: [] },
    };
    if (!(field in results)) throw new Error(`unexpected API call ${field}`);
    return new Response(JSON.stringify({ data: { [field]: results[field] } }), { status: 200 });
  });
  for (const args of [
    ["projects", "create", "--build-project", JSON.stringify(project), "--streaming-deployment", JSON.stringify(deployment)],
    ["projects", "patch", "game", "--input", '{"spec":{"displayName":"Game"}}'],
    ["projects", "build", "game", "--revision", "main", "--windows", "--no-linux"],
    ["projects", "deploy", "game", "--artifact", "built", "--deployment", "player"],
    ["projects", "publish", "game", "--deployment", "player", "--alias", "play-game"],
    ["projects", "publish-files", "game", "--artifact", "built", "--publication", "release"],
    ["projects", "webgl-builds", "game"],
    ["projects", "select-webgl", "game", "--publication", "release"],
    ["projects", "select-webgl", "other/game", "--link", "lobby", "--artifact", "built", "--dry-run"],
    ["projects", "select-webgl", "game", "--link", "lobby", "--latest"],
    ["projects", "follow-latest", "game", "--webgl"],
  ]) {
    const errors: string[] = [];
    const code = await main(args, { env, fetchImpl, stdout: () => {}, stderr: text => errors.push(text) });
    expect({ code, errors }).toEqual({ code: 0, errors: [] });
  }
  expect(calls.filter(c => c.field === "buildToStreamSubmitBuild")[0].variables).toMatchObject({ project: "game", windows: true, linux: false });
  expect(calls.filter(c => c.field === "patchBuildNamespacedStreamingDeployment")[0].variables.input)
    .toEqual({ metadata: { resourceVersion: "7" }, spec: { releasePolicy: "pinned", artifactRef: { name: "built" } } });
  expect(calls.find(c => c.field === "createBuildNamespacedArtifactAlias")?.variables.input.spec)
    .toEqual({ alias: "play-game", targetRef: { kind: "StreamingDeployment", name: "player" } });
  expect(calls.find(c => c.field === "createBuildNamespacedArtifactPublication")?.variables.input.spec)
    .toEqual({ artifactRef: { name: "built", uid: "artifact" }, desiredState: "Published" });
  const game = { cluster: "appmana-cluster-03", namespace: "team", project: "game" };
  expect(calls.find(c => c.field === "buildToStreamWebglBuilds")?.variables).toEqual(game);
  expect(calls.filter(c => c.field === "buildToStreamSelectWebglBuild").map(c => c.variables)).toEqual([
    { ...game, publication: "release" },
    { ...game, namespace: "other", link: "lobby", artifact: "built", dryRun: true },
    { ...game, link: "lobby", latest: true },
    { ...game, latest: true, dryRun: false },
  ]);
  expect(calls.filter(c => c.field === "patchBuildNamespacedBuildProject")).toHaveLength(1);
});
