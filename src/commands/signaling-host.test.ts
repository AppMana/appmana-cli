import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFAULT_CONFIG } from "../config";
import { runOperation } from "./manual";
import { parseCommand, type CommandContext } from "./registry";
import { requestNameFor, signalingHostCommands } from "./signaling-host";

jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

const run = runOperation as jest.Mock;
const provision = signalingHostCommands.find((command) => command.verb === "provision")!;
const revoke = signalingHostCommands.find((command) => command.verb === "revoke")!;
const CREDENTIAL = "eyJhbGciOiJFZERTQSJ9.eyJhcnRpZmFjdF9pZCI6ImRldi1nYW1lIn0.c2lnbmF0dXJl";

const context = (configHome: string): CommandContext => ({
  config: { ...DEFAULT_CONFIG, namespace: "user-abc" }, store: {} as any, env: { XDG_CONFIG_HOME: configHome }, global: {},
  documents: {
    cliListBuildNamespacedSignalingHostCredential: {} as any,
    cliCreateBuildNamespacedSignalingHostCredential: {} as any,
    cliReadBuildNamespacedSignalingHostCredential: {} as any,
    cliDeleteBuildNamespacedSignalingHostCredential: {} as any,
  },
  log: () => {},
});
const documentsUsed = (used: CommandContext) => run.mock.calls.map((call) => Object.entries(used.documents).find(([, value]) => value === call[1])?.[0]);
const ready = (name: string, deployment = "game") => ({
  metadata: { name, namespace: "user-abc", generation: "1" },
  spec: { deploymentRef: { name: deployment } },
  status: {
    observedGeneration: "1", phase: "Ready", artifactId: "dev-game-0123456789", credential: CREDENTIAL,
    credentialId: "request-uid/k2026-11", signalingAddress: "https://signaling-h2.appmana.com:443",
    deploymentRef: { name: deployment, uid: "deployment-uid" },
  },
});

beforeEach(() => run.mockReset());

describe("signaling host credentials", () => {
  it("names one request per deployment and machine", () => {
    expect(requestNameFor("game", "Bens-MacBook.local")).toBe("game-bens-macbook-local");
    expect(requestNameFor("g".repeat(80), "h".repeat(80))).toMatch(/^[a-z0-9]([-a-z0-9]{0,61}[a-z0-9])?$/);
  });

  it("requests a credential with the user's own login and writes it where only they can read it", async () => {
    const home = mkdtempSync(join(tmpdir(), "appmana-signaling-"));
    const ctx = context(home);
    run.mockResolvedValueOnce({ items: [] })
      .mockResolvedValueOnce({ metadata: { name: "game-workstation" } })
      .mockResolvedValueOnce({ ...ready("game-workstation"), status: { phase: "Pending" } })
      .mockResolvedValueOnce(ready("game-workstation"));
    const result: any = await provision.run(ctx, parseCommand(provision, ["game", "--name", "game-workstation", "--poll-interval", "0"]));
    expect(documentsUsed(ctx)).toEqual([
      "cliListBuildNamespacedSignalingHostCredential", "cliCreateBuildNamespacedSignalingHostCredential",
      "cliReadBuildNamespacedSignalingHostCredential", "cliReadBuildNamespacedSignalingHostCredential",
    ]);
    expect(run.mock.calls[1][2]).toEqual({
      cluster: "appmana-cluster-03", namespace: "user-abc",
      input: { apiVersion: "build.appmana.com/v1alpha1", kind: "SignalingHostCredential",
               metadata: { name: "game-workstation", namespace: "user-abc" }, spec: { deploymentRef: { name: "game" } } },
    });
    const file = join(home, "appmana", "signaling-host", "user-abc", "game-workstation.credential");
    expect(result.credentialFile).toBe(file);
    expect(readFileSync(file, "utf8")).toBe(CREDENTIAL + "\n");
    expect(statSync(file).mode & 0o777).toBe(0o600);
    expect(statSync(join(home, "appmana", "signaling-host", "user-abc")).mode & 0o777).toBe(0o700);
    expect(result.artifactId).toBe("dev-game-0123456789");
    expect(result.unity.env).toEqual({ APPMANA_SIGNALING_CREDENTIAL_FILE: file });
    expect(result.unity.args).toEqual(["AppSettings:artifactId=dev-game-0123456789", "AppSettings:targetUrl=https://signaling-h2.appmana.com:443"]);
    // The credential never reaches the terminal.
    expect(JSON.stringify(result)).not.toContain(CREDENTIAL);
  });

  it("reuses this machine's request instead of minting another", async () => {
    const ctx = context(mkdtempSync(join(tmpdir(), "appmana-signaling-")));
    run.mockResolvedValueOnce({ items: [ready("game-workstation")] }).mockResolvedValueOnce(ready("game-workstation"));
    await provision.run(ctx, parseCommand(provision, ["game", "--name", "game-workstation", "--poll-interval", "0"]));
    expect(documentsUsed(ctx)).toEqual(["cliListBuildNamespacedSignalingHostCredential", "cliReadBuildNamespacedSignalingHostCredential"]);
  });

  it("refuses a request name that belongs to another deployment", async () => {
    const ctx = context(mkdtempSync(join(tmpdir(), "appmana-signaling-")));
    run.mockResolvedValueOnce({ items: [ready("game-workstation", "other")] });
    await expect(provision.run(ctx, parseCommand(provision, ["game", "--name", "game-workstation"]))).rejects.toThrow(/other/);
  });

  it("reports why the operator refused", async () => {
    const ctx = context(mkdtempSync(join(tmpdir(), "appmana-signaling-")));
    run.mockResolvedValueOnce({ items: [] }).mockResolvedValueOnce({}).mockResolvedValueOnce({
      metadata: { name: "x", generation: "1" }, status: { observedGeneration: "1", phase: "Failed",
        conditions: [{ status: "False", reason: "DeploymentDeleting", message: "StreamingDeployment game is being deleted" }] } });
    await expect(provision.run(ctx, parseCommand(provision, ["game", "--name", "x", "--poll-interval", "0"]))).rejects.toThrow(/being deleted/);
  });

  it("revokes by deleting the request", async () => {
    const ctx = context(mkdtempSync(join(tmpdir(), "appmana-signaling-")));
    run.mockResolvedValueOnce({});
    await revoke.run(ctx, parseCommand(revoke, ["game-workstation"]));
    expect(documentsUsed(ctx)).toEqual(["cliDeleteBuildNamespacedSignalingHostCredential"]);
    expect(run.mock.calls[0][2]).toMatchObject({ cluster: "appmana-cluster-03", namespace: "user-abc", name: "game-workstation" });
  });
});
