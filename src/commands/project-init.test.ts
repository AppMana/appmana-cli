jest.mock("../auth/session", () => ({ getAccessToken: async () => "appmana-test-token" }));
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { projectInitCommands, projectTemplate, readProjectSettings } from "./project-init";
import type { CommandContext } from "./registry";

test.each(["linux", "windows", "webgl"])("generates Git settings for %s", target => {
  const [project, runtime] = readProjectSettings(projectTemplate("game", "client", target));
  expect(project.spec).toMatchObject({ unity: { projectPath: "client" }, targets: { [target]: true } });
  expect(runtime.metadata.name).toEqual("game");
  if (target === "webgl") {
    expect(runtime.spec.platforms).toEqual({ linux: false, windows: false });
  }
});

test("accepts an H.264 recovery interval in repository settings", () => {
  const yaml = projectTemplate("game", ".", "linux").replace("targetFrameRate: 60", "h264RecoveryAnchorInterval: 30");
  expect(readProjectSettings(yaml)[1].spec.settings).toMatchObject({ h264RecoveryAnchorInterval: 30 });
});

test("refuses runtime credentials and configuration outside the Git settings contract", () => {
  const yaml = projectTemplate("game", ".", "linux");
  expect(() => readProjectSettings(yaml.replace("targetFrameRate: 60", "targetUrl: https://example.org"))).toThrow(/settings includes/);
  expect(() => readProjectSettings(yaml.replace("cpu: 2000m", "gpuCount: 2"))).toThrow(/requested includes/);
});

test("init discovers the checkout, uses a nested Unity path and preserves existing settings", async () => {
  const root = mkdtempSync(join(tmpdir(), "appmana-init-"));
  try {
    execFileSync("git", ["init", "-q", "-b", "main", root]);
    execFileSync("git", ["-C", root, "remote", "add", "origin", "git@github.com:owner/My.Game.git"]);
    const directory = join(root, "client");
    mkdirSync(join(directory, "ProjectSettings"), { recursive: true });
    writeFileSync(join(directory, "ProjectSettings", "ProjectVersion.txt"), "m_EditorVersion: 6000.3.1f1\n");
    const init = projectInitCommands.find(command => command.verb === "init")!;
    const args = { positionals: [], values: { directory } };
    expect(await init.run({} as CommandContext, args)).toEqual({ project: "my-game", settings: ".appmana/settings.yaml" });
    expect(readProjectSettings(readFileSync(join(root, ".appmana/settings.yaml"), "utf8"))[0].spec.unity)
      .toMatchObject({ projectPath: "client" });
    await expect(init.run({} as CommandContext, args)).rejects.toThrow(/already exists/);
    rmSync(join(root, ".appmana"), { recursive: true });
    symlinkSync(directory, join(root, ".appmana"));
    await expect(init.run({} as CommandContext, args)).rejects.toThrow(/regular directory/);
  } finally { rmSync(root, { recursive: true }); }
});

test("checks the published branch, creates the project and resumes an existing grant", async () => {
  const root = mkdtempSync(join(tmpdir(), "appmana-enroll-"));
  const oldPath = process.env.PATH;
  try {
    execFileSync("git", ["init", "-q", "-b", "release", root]);
    execFileSync("git", ["-C", root, "remote", "add", "origin", "https://github.com/Owner/Game"]);
    mkdirSync(join(root, ".appmana"));
    const file = join(root, ".appmana/settings.yaml");
    const yaml = projectTemplate("game", ".", "linux");
    writeFileSync(file, yaml);
    execFileSync("git", ["-C", root, "add", ".appmana/settings.yaml"]);
    execFileSync("git", ["-C", root, "-c", "user.name=Test", "-c", "user.email=test@example.test",
      "-c", "commit.gpgsign=false", "commit", "-qm", "Add settings"]);
    execFileSync("git", ["-C", root, "config", "core.autocrlf", "true"]);
    writeFileSync(file, yaml.replace(/\n/g, "\r\n"));
    const gh = join(root, "gh");
    writeFileSync(gh, "#!/bin/sh\ncase \"$*\" in *ref=release*) git rev-parse HEAD:.appmana/settings.yaml ;; *) exit 1 ;; esac\n", { mode: 0o700 });
    process.env.PATH = root + ":" + oldPath;
    const grant = { metadata: { uid: "grant" }, spec: { repository: "owner/game", branch: "release",
      manageBuildProject: true, streamingDeploymentRef: { name: "game" } } };
    const fetchImpl = jest.fn().mockResolvedValueOnce(Response.json({ data: { buildToStreamProjectSettingsSync: null } }))
      .mockResolvedValueOnce(Response.json({ data: { sourceIdentityStatus: { linked: true } } }))
      .mockResolvedValueOnce(Response.json({ data: { buildToStreamCreateProjectResources: {} } }))
      .mockResolvedValueOnce(Response.json({ data: { buildToStreamConfigureProjectSettingsSync: grant } }))
      .mockResolvedValueOnce(Response.json({ data: { buildToStreamProjectSettingsSync: grant } }));
    const context = { config: { endpoint: "https://example.test/graphql", cluster: "local", namespace: "workspace" }, global: {}, fetchImpl } as unknown as CommandContext;
    const enroll = projectInitCommands.find(command => command.verb === "enroll")!;
    const args = { positionals: [], values: { directory: root } };
    expect(await enroll.run(context, args)).toMatchObject({ branch: "release", sync: grant });
    const create = JSON.parse(fetchImpl.mock.calls[2][1].body);
    expect(create.query).toContain("resume: true");
    expect(create.variables.buildProject.spec.source).toMatchObject({
      revision: "release", git: { repository: "https://github.com/Owner/Game" },
    });
    expect(JSON.stringify(create.variables)).not.toContain("appmana-test-token");
    await expect(enroll.run(context, args)).resolves.toMatchObject({ sync: grant });
    expect(fetchImpl).toHaveBeenCalledTimes(5);
  } finally {
    process.env.PATH = oldPath;
    rmSync(root, { recursive: true });
  }
});
