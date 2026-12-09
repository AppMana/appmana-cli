import { buildSchema, getOperationAST, getVariableValues } from "graphql";
import { CliPatchBuildNamespacedLfsRepositoryDocument } from "../__generated__/graphql";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFAULT_CONFIG } from "../config";
import { parseGitHubRemote } from "../git/github-repository";
import { integrateRemoteLfsConfig, lfsCommands, lfsRepositoryNameFor, lfsUrlOf, redactLfsUrl } from "./lfs";
import { runOperation } from "./manual";
import { parseCommand, type CommandContext } from "./registry";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

const run = runOperation as jest.Mock;
const git = (cwd: string, ...args: string[]) =>
  execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const repository = (name: string, remote?: string) => {
  const directory = mkdtempSync(join(tmpdir(), `appmana-lfs-${name}-`));
  git(directory, "init", "-q", "-b", "main");
  git(directory, "config", "user.name", "Test");
  git(directory, "config", "user.email", "test@example.test");
  git(directory, "config", "commit.gpgsign", "false");
  if (remote) git(directory, "remote", "add", "origin", remote);
  return directory;
};
const commit = (cwd: string, files: Record<string, string>, message: string) => {
  for (const [name, contents] of Object.entries(files)) writeFileSync(join(cwd, name), contents);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", message);
};

const OLD = "[lfs]\n\turl = https://t:old@lfs.appmana.com/HannesHolste/scratch\n";
const NEW = "[lfs]\nurl = https://t:new-secret@lfs.appmana.com/AppMana/scratch\n";

describe("GitHub remotes", () => {
  it("accepts the https, scp and ssh spellings of a github.com repository", () => {
    const expected = { owner: "AppMana", repository: "tb-capitalrank" };
    expect(parseGitHubRemote("https://github.com/AppMana/tb-capitalrank.git")).toEqual(expected);
    expect(parseGitHubRemote("https://github.com/AppMana/tb-capitalrank/")).toEqual(expected);
    expect(parseGitHubRemote("git@github.com:AppMana/tb-capitalrank.git")).toEqual(expected);
    expect(parseGitHubRemote("ssh://git@github.com/AppMana/tb-capitalrank")).toEqual(expected);
    expect(() => parseGitHubRemote("https://gitlab.com/AppMana/tb-capitalrank")).toThrow(/github\.com/);
    expect(() => parseGitHubRemote("https://github.com/AppMana")).toThrow(/owner\/repository/);
    expect(() => parseGitHubRemote("https://user:secret@github.com/AppMana/game"))
      .toThrow(/^Use a github.com Git remote without embedded credentials\.$/);
  });

  it("derives the operator's LfsRepository name and reads and redacts the committed endpoint", () => {
    // Mirrors build_to_stream_operator.lfs_configuration.lfs_repository_name.
    expect(lfsRepositoryNameFor({ owner: "example-org", repository: "example-assets" })).toBe("example-org-example-assets");
    expect(lfsRepositoryNameFor({ owner: "AppMana", repository: "My_Game.v2" })).toBe("appmana-my-game-v2");
    expect(lfsRepositoryNameFor({ owner: "AppMana", repository: ".github" })).toBe("appmana-github");
    expect(lfsRepositoryNameFor({ owner: "a".repeat(39), repository: "b".repeat(100) })).toMatch(/^[a-z0-9]([-a-z0-9]{0,61}[a-z0-9])?$/);
    expect(lfsUrlOf(NEW)).toBe("https://t:new-secret@lfs.appmana.com/AppMana/scratch");
    expect(lfsUrlOf(OLD)).toBe("https://t:old@lfs.appmana.com/HannesHolste/scratch");
    expect(redactLfsUrl("https://t:new-secret@lfs.appmana.com/AppMana/scratch")).toBe("https://t:***@lfs.appmana.com/AppMana/scratch");
    expect(lfsUrlOf("nothing here")).toBeUndefined();
  });
});

describe("integrating the operator's .lfsconfig commit", () => {
  const bare = mkdtempSync(join(tmpdir(), "appmana-lfs-remote-"));
  git(bare, "init", "-q", "--bare", "-b", "main");
  const operator = repository("operator", bare);
  commit(operator, { ".lfsconfig": NEW }, "Configure AppMana Git LFS");
  git(operator, "push", "-q", "origin", "main");

  it("checks out the operator commit directly on an unborn branch", () => {
    const local = repository("unborn", bare);
    expect(integrateRemoteLfsConfig(local, "origin", "main")).toEqual({ action: "fast-forwarded", contents: NEW });
    expect(git(local, "rev-parse", "HEAD")).toBe(git(operator, "rev-parse", "HEAD"));
    expect(git(local, "status", "--porcelain")).toBe("");
  });

  it("merges an unrelated remote root and takes the remote .lfsconfig over a committed legacy one", () => {
    const local = repository("local", bare);
    commit(local, { "README.md": "hello\n", ".lfsconfig": OLD }, "initial");
    commit(local, { "data.bin": "payload\n" }, "data");
    const result = integrateRemoteLfsConfig(local, "origin", "main");
    expect(result.action).toBe("merged");
    expect(result.contents).toBe(NEW);
    expect(git(local, "show", "HEAD:.lfsconfig")).toBe(NEW.trim());
    expect(git(local, "show", "HEAD:README.md")).toBe("hello");
    expect(git(local, "rev-list", "--count", "HEAD")).toBe("4");
    expect(git(local, "status", "--porcelain")).toBe("");
    expect(integrateRemoteLfsConfig(local, "origin", "main")).toEqual({ action: "unchanged", contents: NEW });
  });

  it("fast-forwards when the local branch is behind and refuses other conflicts intact", () => {
    const behind = repository("behind", bare);
    git(behind, "fetch", "-q", "origin", "main");
    git(behind, "reset", "-q", "--hard", "FETCH_HEAD");
    const NEWER = NEW.replace("new-secret", "rotated");
    commit(operator, { ".lfsconfig": NEWER }, "Rotate");
    git(operator, "push", "-q", "origin", "main");
    expect(integrateRemoteLfsConfig(behind, "origin", "main")).toEqual({ action: "fast-forwarded", contents: NEWER });

    const conflicting = repository("conflicting", bare);
    commit(conflicting, { ".lfsconfig": OLD }, "one");
    commit(operator, { "README.md": "theirs\n" }, "readme");
    git(operator, "push", "-q", "origin", "main");
    commit(conflicting, { "README.md": "ours\n" }, "two");
    expect(() => integrateRemoteLfsConfig(conflicting, "origin", "main")).toThrow(/README\.md/);
    expect(git(conflicting, "status", "--porcelain")).toBe("");
    expect(git(conflicting, "rev-list", "--count", "HEAD")).toBe("2");
  });
});

describe("lfs provision", () => {
  const provision = lfsCommands.find((spec) => spec.noun === "lfs" && spec.verb === "provision")!;
  const context = (): CommandContext => ({
    config: { ...DEFAULT_CONFIG, namespace: "user-abc" }, store: {} as any, env: {}, global: {},
    documents: {
      cliListBuildNamespacedLfsRepository: { kind: "Document", definitions: [] } as any,
      cliCreateBuildNamespacedLfsRepository: {} as any, cliPatchBuildNamespacedLfsRepository: CliPatchBuildNamespacedLfsRepositoryDocument,
      cliReadBuildNamespacedLfsRepository: {} as any,
      createSourceCredentialBinding: {} as any, cliListBuildNamespacedSourceCredentialBinding: {} as any,
      cliPatchBuildNamespacedSourceCredentialBinding: {} as any,
    },
    log: () => {},
  });
  const ready = (revision: string, name = "appmana-scratch") => ({
    metadata: { name, namespace: "user-abc", generation: "2" },
    spec: { source: { provider: "git", revision, git: { repository: "https://github.com/AppMana/scratch" }, credentialBindingRef: { name: "scratch-source" } }, unlimited: true },
    status: {
      observedGeneration: "2", phase: "Ready", conditions: [],
      lfsConfiguration: { managed: true, unlimited: true, repository: "AppMana/scratch", revision, commitUrl: "https://github.com/AppMana/scratch/blob/main/.lfsconfig", url: "https://lfs.appmana.com/r/00000000-0000-4000-8000-000000000002" },
    },
  });
  const checkout = () => {
    const local = repository("checkout", "git@github.com:AppMana/scratch.git");
    commit(local, { "README.md": "x\n" }, "initial");
    return local;
  };
  const args = (local: string, ...extra: string[]) => parseCommand(provision, ["--path", local, "--skip-merge", "--poll-interval", "0", ...extra]);
  const documentsUsed = (used: CommandContext) => run.mock.calls.map((call) => Object.entries(used.documents).find(([, value]) => value === call[1])?.[0]);

  beforeEach(() => run.mockReset());

  it("provisions an LfsRepository, never a BuildProject, for a repository the workspace does not know", async () => {
    const local = checkout();
    const ctx = context();
    run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [{ spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/other" } }] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
      .mockResolvedValueOnce({ ...ready("main"), status: { observedGeneration: "1", phase: "Pending", conditions: [] } })
      .mockResolvedValueOnce(ready("main"));
    const result = await provision.run(ctx, args(local));
    expect(run.mock.calls[0][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc" });
    expect(run.mock.calls[2][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc",
      input: { apiVersion: "build.appmana.com/v1alpha1", kind: "SourceCredentialBinding", metadata: { name: "appmana-scratch-source", namespace: "user-abc" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/scratch" } },
    });
    expect(run.mock.calls[3][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc",
      input: {
        apiVersion: "build.appmana.com/v1alpha1", kind: "LfsRepository", metadata: { name: "appmana-scratch", namespace: "user-abc" },
        spec: { source: { provider: "git", git: { repository: "https://github.com/AppMana/scratch" }, revision: "main", credentialBindingRef: { name: "appmana-scratch-source" } }, unlimited: true },
      },
    });
    expect(run.mock.calls[5][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc", name: "appmana-scratch" });
    expect(documentsUsed(ctx)).toEqual([
      "cliListBuildNamespacedLfsRepository", "cliListBuildNamespacedSourceCredentialBinding", "createSourceCredentialBinding",
      "cliCreateBuildNamespacedLfsRepository", "cliReadBuildNamespacedLfsRepository", "cliReadBuildNamespacedLfsRepository",
    ]);
    expect(result).toEqual({
      lfsRepository: "user-abc/appmana-scratch", cluster: DEFAULT_CONFIG.cluster, repository: "AppMana/scratch", revision: "main", created: true,
      lfs: { url: "https://lfs.appmana.com/r/00000000-0000-4000-8000-000000000002", commitUrl: "https://github.com/AppMana/scratch/blob/main/.lfsconfig" },
      checkout: { action: "skipped" },
    });
  });

  it("reuses the workspace's GitHub binding for the repository instead of creating another", async () => {
    const local = checkout();
    for (const repositoryScope of ["https://github.com/appmana/Scratch.git", "AppMana/scratch"]) {
      const ctx = context();
      run.mockReset()
        .mockResolvedValueOnce({ items: [] })
        .mockResolvedValueOnce({ items: [{ metadata: { name: "scratch-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope } }] })
        .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
        .mockResolvedValueOnce(ready("main"));
      await provision.run(ctx, args(local));
      expect(documentsUsed(ctx)).toEqual([
        "cliListBuildNamespacedLfsRepository", "cliListBuildNamespacedSourceCredentialBinding", "cliCreateBuildNamespacedLfsRepository", "cliReadBuildNamespacedLfsRepository",
      ]);
      expect((run.mock.calls[2][2] as any).input.spec.source.credentialBindingRef).toEqual({ name: "scratch-source" });
    }
  });

  it("moves an existing repository resource onto the current branch with the committed credential", async () => {
    const local = checkout();
    const ctx = context();
    git(local, "checkout", "-q", "-b", "feature");
    run
      .mockResolvedValueOnce({ items: [
        { metadata: { name: "other" }, spec: { source: { git: { repository: "https://github.com/AppMana/other" }, revision: "main" }, unlimited: true } },
        { metadata: { name: "team-scratch" }, spec: { source: { git: { repository: "git@github.com:appmana/Scratch.git" }, revision: "main" }, unlimited: true } },
      ] })
      .mockResolvedValueOnce({})
      .mockResolvedValueOnce(ready("feature", "team-scratch"));
    const result = await provision.run(ctx, args(local));
    const [, document, variables] = run.mock.calls[1];
    const operation = getOperationAST(document)!;
    expect(getVariableValues(buildSchema("scalar JSON"), operation.variableDefinitions!, variables).errors).toBeUndefined();
    expect(variables).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc", name: "team-scratch", input: { spec: { unlimited: true, source: { revision: "feature" } } } });
    expect(documentsUsed(ctx)).toEqual(["cliListBuildNamespacedLfsRepository", "cliPatchBuildNamespacedLfsRepository", "cliReadBuildNamespacedLfsRepository"]);
    expect(result).toMatchObject({ lfsRepository: "user-abc/team-scratch", revision: "feature", created: false });
  });

  it("refuses a named repository resource that tracks another repository and uses the linked login for a new workspace, never the repo org", async () => {
    const local = checkout();
    run.mockResolvedValueOnce({ items: [{ metadata: { name: "other" }, spec: { source: { git: { repository: "https://github.com/AppMana/other" } } } }] });
    await expect(provision.run(context(), args(local, "other"))).rejects.toThrow(/tracks AppMana\/other/);

    // Empty workspace with a linked GitHub login uses that login, never the org owner "AppMana".
    run.mockReset()
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ linked: true, accountRef: "octocat" })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
      .mockResolvedValueOnce(ready("main"));
    await provision.run(context(), args(local));
    expect(run.mock.calls[3][2].input.spec.accountRef).toBe("octocat");

    // Empty workspace with no linked GitHub login refuses instead of guessing the repo owner "AppMana".
    run.mockReset()
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ linked: false, accountRef: null });
    await expect(provision.run(context(), args(local, "--no-browser"))).rejects.toThrow(/linked GitHub/i);
  });

  it("defaults to the workspace's existing bound GitHub login across orgs and legacy imports (personal-game regression)", async () => {
    const personal = repository("personal", "https://github.com/AppMana/personal-game.git");
    commit(personal, { "README.md": "personal\n" }, "initial");
    const readyPersonal = {
      metadata: { name: "appmana-personal-game", namespace: "user-abc", generation: "1" },
      spec: { source: { provider: "git", revision: "develop", git: { repository: "https://github.com/AppMana/personal-game" }, credentialBindingRef: { name: "appmana-personal-game-source" } }, unlimited: true },
      status: {
        observedGeneration: "1", phase: "Ready", conditions: [],
        lfsConfiguration: { managed: true, unlimited: true, repository: "AppMana/personal-game", revision: "develop", commitUrl: "https://github.com/AppMana/personal-game/blob/develop/.lfsconfig", url: "https://lfs.appmana.com/r/11111111-2222-3333-4444-555555555555" },
      },
    };
    const bindings = [
      ...Array.from({ length: 18 }, (_, idx) => ({
        metadata: { name: `appmana-game-${idx}-source` },
        spec: { provider: "github", accountRef: "octocat", repositoryScope: `AppMana/game-${idx}` },
        status: { phase: "Ready" },
      })),
      ...Array.from({ length: 3 }, (_, idx) => ({
        metadata: { name: `personal-game-${idx}-source` },
        spec: { provider: "github", accountRef: "octocat", repositoryScope: `https://github.com/octocat/personal-${idx}` },
        status: { phase: "Ready" },
      })),
      {
        metadata: { name: "ferrero-elemental-source", annotations: { "build.appmana.com/import-bundle-id": "ferrero-v1" } },
        spec: { provider: "github", accountRef: "appmana", repositoryScope: "https://github.com/AppMana/games-ferrero-touch" },
        status: { phase: "Ready" },
      },
      {
        metadata: { name: "examplegame-source", annotations: { "build.appmana.com/import-bundle-id": "example-v1" } },
        spec: { provider: "github", accountRef: "github-example-org", repositoryScope: "example-org/Example-Game" },
        status: { phase: "Ready" },
      },
    ];
    run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: bindings })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(context(), parseCommand(provision, ["--path", personal, "--revision", "develop", "--skip-merge", "--poll-interval", "0"]));
    expect(run.mock.calls[2][2].input.spec).toEqual({
      provider: "github",
      accountRef: "octocat",
      repositoryScope: "https://github.com/AppMana/personal-game",
    });

    // Also uses the workspace's bound login when existing Ready bindings are under a different GitHub owner.
    run.mockReset()
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({
        items: [
          { metadata: { name: "personal-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/octocat/personal-game" }, status: { phase: "Ready" } },
        ],
      })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(context(), parseCommand(provision, ["--path", personal, "--revision", "develop", "--skip-merge", "--poll-interval", "0"]));
    expect(run.mock.calls[2][2].input.spec.accountRef).toBe("octocat");
  });

  it("repairs a failed repo-owner SourceCredentialBinding when re-running lfs provision", async () => {
    const personal = repository("personal-repair", "https://github.com/AppMana/personal-game.git");
    commit(personal, { "README.md": "personal\n" }, "initial");
    const existingLfs = {
      metadata: { name: "appmana-personal-game", namespace: "user-abc", generation: "1" },
      spec: { source: { provider: "git", revision: "develop", git: { repository: "https://github.com/AppMana/personal-game" }, credentialBindingRef: { name: "appmana-personal-game-source" } }, unlimited: true },
      status: { observedGeneration: "1", phase: "Failed", conditions: [{ type: "Ready", status: "False", reason: "ReconciliationFailed", message: "Check the workspace’s linked GitHub account, repository permissions, and AppMana GitHub App installation" }] },
    };
    const readyPersonal = {
      ...existingLfs,
      status: {
        observedGeneration: "1", phase: "Ready", conditions: [],
        lfsConfiguration: { managed: true, unlimited: true, repository: "AppMana/personal-game", revision: "develop", commitUrl: "https://github.com/AppMana/personal-game/blob/develop/.lfsconfig", url: "https://lfs.appmana.com/r/11111111-2222-3333-4444-555555555555" },
      },
    };
    const ctx = context();
    run
      .mockResolvedValueOnce({ items: [existingLfs] })
      .mockResolvedValueOnce({
        items: [
          { metadata: { name: "appmana-personal-game-source" }, spec: { provider: "github", accountRef: "AppMana", repositoryScope: "https://github.com/AppMana/personal-game" }, status: { phase: "Failed" } },
          { metadata: { name: "unity-starter-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/unity-starter-example" }, status: { phase: "Ready" } },
        ],
      })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(ctx, parseCommand(provision, ["--path", personal, "--revision", "develop", "--skip-merge", "--poll-interval", "0"]));
    expect(documentsUsed(ctx)).toEqual([
      "cliListBuildNamespacedLfsRepository",
      "cliListBuildNamespacedSourceCredentialBinding",
      "cliPatchBuildNamespacedSourceCredentialBinding",
      "cliReadBuildNamespacedLfsRepository",
    ]);
    expect(run.mock.calls[2][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "user-abc",
      name: "appmana-personal-game-source",
      input: { spec: { accountRef: "octocat" } },
    });
  });

  it("casefolds a mixed-case org owner accountRef to match enrollment grants and repairs casing on --account", async () => {
    const personal = repository("personal-org-case", "https://github.com/AppMana/personal-game.git");
    commit(personal, { "README.md": "personal\n" }, "initial");
    const readyPersonal = {
      metadata: { name: "appmana-personal-game", namespace: "user-abc", generation: "1" },
      spec: { source: { provider: "git", revision: "develop", git: { repository: "https://github.com/AppMana/personal-game" }, credentialBindingRef: { name: "appmana-personal-game-source" } }, unlimited: true },
      status: {
        observedGeneration: "1", phase: "Ready", conditions: [],
        lfsConfiguration: { managed: true, unlimited: true, repository: "AppMana/personal-game", revision: "develop", commitUrl: "https://github.com/AppMana/personal-game/blob/develop/.lfsconfig", url: "https://lfs.appmana.com/r/11111111-2222-3333-4444-555555555555" },
      },
    };
    // 1) Explicit --account AppMana normalizes to lowercase "appmana"
    run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(context(), parseCommand(provision, ["--path", personal, "--revision", "develop", "--account", "AppMana", "--skip-merge", "--poll-interval", "0"]));
    expect(run.mock.calls[2][2].input.spec.accountRef).toBe("appmana");

    // 2) Existing Failed binding with spec.accountRef="AppMana" is patched to "appmana" when --account appmana (or AppMana) is given
    const failedLfs = { ...readyPersonal, status: { observedGeneration: "1", phase: "Failed", conditions: [{ type: "Ready", status: "False", reason: "ReconciliationFailed", message: "No matching grant. Check the workspace’s linked GitHub account, repository permissions, and AppMana GitHub App installation" }] } };
    run.mockReset()
      .mockResolvedValueOnce({ items: [failedLfs] })
      .mockResolvedValueOnce({
        items: [
          { metadata: { name: "appmana-personal-game-source" }, spec: { provider: "github", accountRef: "AppMana", repositoryScope: "https://github.com/AppMana/personal-game" }, status: { phase: "Failed" } },
        ],
      })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(context(), parseCommand(provision, ["--path", personal, "--revision", "develop", "--account", "appmana", "--skip-merge", "--poll-interval", "0"]));
    expect(run.mock.calls[2][2]).toEqual({
      cluster: DEFAULT_CONFIG.cluster,
      namespace: "user-abc",
      name: "appmana-personal-game-source",
      input: { spec: { accountRef: "appmana" } },
    });

    // 3) Default account selection when workspace only has an org-named Ready binding with mixed case ("AppMana") casefolds to "appmana"
    run.mockReset()
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({
        items: [
          { metadata: { name: "games-ferrero-touch-source" }, spec: { provider: "github", accountRef: "AppMana", repositoryScope: "https://github.com/AppMana/games-ferrero-touch" }, status: { phase: "Ready" } },
        ],
      })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-personal-game" } })
      .mockResolvedValueOnce(readyPersonal);
    await provision.run(context(), parseCommand(provision, ["--path", personal, "--revision", "develop", "--skip-merge", "--poll-interval", "0"]));
    expect(run.mock.calls[2][2].input.spec.accountRef).toBe("appmana");
  });

  it("waits until the operator proves the committed endpoint serves the branch's objects, not merely until it is configured", async () => {
    const local = checkout();
    const ctx = context();
    const messages: string[] = [];
    ctx.log = (message: string) => { messages.push(message); };
    const relocating = {
      ...ready("main"),
      status: {
        ...ready("main").status, phase: "Pending",
        conditions: [{ type: "Ready", status: "False", reason: "LfsRelocating", message: "Relocating Git LFS objects referenced by main through 1a50766" }],
      },
    };
    run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [{ metadata: { name: "scratch-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/scratch" } }] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
      .mockResolvedValueOnce(relocating)
      .mockResolvedValueOnce(ready("main"));
    await provision.run(ctx, args(local));
    expect(documentsUsed(ctx).filter((name) => name === "cliReadBuildNamespacedLfsRepository")).toHaveLength(2);
    expect(messages).toContain("waiting: Relocating Git LFS objects referenced by main through 1a50766");
  });

  it("resumes an existing failed resource after server-side GitHub authorization", async () => {
    const ctx = context();
    const existing = ready("main");
    const blocked = { ...existing, status: { phase: "Failed", conditions: [{ status: "False", reason: "ReconciliationFailed",
      message: "Source repository access requires a platform-approved workspace grant" }] } };
    run.mockResolvedValueOnce({ items: [existing] }).mockResolvedValueOnce(blocked)
      .mockResolvedValueOnce({ linked: true }).mockResolvedValueOnce({ permissions: ["read", "write"] })
      .mockResolvedValueOnce(blocked).mockResolvedValueOnce(existing);
    await expect(provision.run(ctx, args(checkout(), "--no-browser"))).resolves.toMatchObject({ created: false });
    expect(run.mock.calls[3][2]).toEqual({ cluster: DEFAULT_CONFIG.cluster, namespace: "user-abc", repository: "AppMana/scratch" });
  });

  it("fails fast when the operator reports objects missing from the endpoint", async () => {
    const local = checkout();
    run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [{ metadata: { name: "scratch-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/scratch" } }] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
      .mockResolvedValueOnce({ ...ready("main"), status: { ...ready("main").status, phase: "Failed", conditions: [
        { type: "Ready", status: "False", reason: "LfsObjectsMissing", message: "3 of 48434 Git LFS objects referenced by main are not fetchable" }] } });
    await expect(provision.run(context(), args(local))).rejects.toThrow(/3 of 48434 Git LFS objects/);
  });

  it("refuses a local Git LFS endpoint override that would send pushes somewhere other than the committed endpoint", async () => {
    // A .git/config lfs.url that still named the
    // legacy route sent pushed objects there instead of to the committed endpoint.
    const legacy = "https://t:legacy-secret@lfs.appmana.com/AppMana/scratch";
    const mocks = () => run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [{ metadata: { name: "scratch-source" }, spec: { provider: "github", accountRef: "octocat", repositoryScope: "https://github.com/AppMana/scratch" } }] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } })
      .mockResolvedValueOnce(ready("main"));
    for (const key of ["lfs.url", "lfs.pushurl", "remote.origin.lfsurl", "remote.origin.lfspushurl"]) {
      const local = checkout();
      git(local, "config", key, legacy);
      run.mockReset();
      mocks();
      const failure = provision.run(context(), args(local));
      await expect(failure).rejects.toThrow(new RegExp(`${key.replace(/\./g, "\\.")}.*lfs\\.appmana\\.com/AppMana/scratch`));
      await expect(failure).rejects.toThrow(/git config --unset/);
      await expect(failure).rejects.not.toThrow(/legacy-secret/);
    }
    const agreeing = checkout();
    git(agreeing, "config", "lfs.url", "https://t:other@lfs.appmana.com/r/00000000-0000-4000-8000-000000000002");
    run.mockReset();
    mocks();
    await expect(provision.run(context(), args(agreeing))).resolves.toMatchObject({ created: true });
  });

  it("waits through DependencyNotReady, fails fast on other failures and names the blocker on timeout", async () => {
    const local = checkout();
    const failed = (reason: string, message: string) => ({ ...ready("main"), status: { observedGeneration: "2", phase: "Failed", conditions: [{ type: "Ready", status: "False", reason, message }] } });
    const created = () => run
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch-source" } })
      .mockResolvedValueOnce({ metadata: { name: "appmana-scratch" } });
    created()
      .mockResolvedValueOnce(failed("DependencyNotReady", "SourceCredentialBinding user-abc/appmana-scratch-source is not ready"))
      .mockResolvedValueOnce(ready("main"));
    await expect(provision.run(context(), args(local, "--account", "octocat"))).resolves.toMatchObject({ created: true });
    run.mockReset();
    created().mockResolvedValueOnce(failed("InvalidConfiguration", "Unlimited LFS requires a GitHub SourceCredentialBinding"));
    await expect(provision.run(context(), args(local, "--account", "octocat"))).rejects.toThrow(/Unlimited LFS requires a GitHub SourceCredentialBinding/);
    run.mockReset();
    created().mockResolvedValue(failed("DependencyNotReady", "SourceCredentialBinding user-abc/appmana-scratch-source is not ready"));
    await expect(provision.run(context(), args(local, "--account", "octocat", "--timeout", "0"))).rejects.toThrow(/SourceCredentialBinding user-abc\/appmana-scratch-source is not ready/);
  });
});
