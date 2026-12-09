import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CommandRegistry, type CommandSpec } from "./commands/registry";
import { main, normalizeInvocation } from "./main";

const directory = mkdtempSync(join(tmpdir(), "appmana-main-"));
const env = { APPMANA_CONFIG_DIR: directory, APPMANA_TOKEN: "ci-token", APPMANA_NAMESPACE: "ws" };

const echo: CommandSpec = {
  noun: "build-projects", aliases: ["build-project", "bp"], verb: "get", summary: "echo",
  positionals: [{ name: "target", required: true }],
  options: { subresource: { type: "string", description: "status" } },
  run: async (context, parsed) => ({ target: parsed.positionals[0], subresource: parsed.values.subresource, namespace: context.global.namespace ?? context.config.namespace, admin: context.global.admin }),
};

const run = async (argv: string[]) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = await main(argv, { registry: new CommandRegistry().add(echo), env, stdout: (t) => out.push(t), stderr: (t) => err.push(t) });
  return { code, out: out.join("\n"), err: err.join("\n") };
};

describe("command line entry", () => {
  it("rewrites kubectl-style invocations into noun verb form", () => {
    const registry = new CommandRegistry().add(echo);
    expect(normalizeInvocation(["get", "build-projects/lbxx", "-n", "ws"], registry)).toEqual(["build-projects", "get", "lbxx", "-n", "ws"]);
    expect(normalizeInvocation(["get", "bp", "lbxx"], registry)).toEqual(["build-projects", "get", "lbxx"]);
    expect(normalizeInvocation(["build-projects", "get", "lbxx"], registry)).toEqual(["build-projects", "get", "lbxx"]);
    expect(normalizeInvocation(["get", "unknown/x"], registry)).toEqual(["get", "unknown/x"]);
  });

  it("runs a command with global flags anywhere and prints the chosen format", async () => {
    const result = await run(["bp", "get", "lbxx", "--subresource", "status", "-n", "other", "--admin", "-o", "yaml"]);
    expect(result.code).toBe(0);
    expect(result.out).toBe("target: lbxx\nsubresource: status\nnamespace: other\nadmin: true");
    const defaulted = await run(["get", "build-projects/lbxx"]);
    expect(JSON.parse(defaulted.out)).toMatchObject({ target: "lbxx", namespace: "ws", admin: false });
  });

  it("reports usage problems with exit code 2 and help with 0", async () => {
    expect(await run([])).toMatchObject({ code: 2 });
    expect((await run(["build-projects"])).err).toMatch(/needs a verb: get/);
    expect((await run(["build-projects", "get"])).err).toMatch(/needs <target>/);
    expect((await run(["build-projects", "get", "lbxx", "--nope"])).code).toBe(2);
    expect((await run(["nothing", "here"])).code).toBe(2);
    const help = await run(["build-projects", "get", "--help"]);
    expect(help.code).toBe(0);
    expect(help.out).toContain("appmana build-projects get <target>");
    expect(help.out).toContain("--subresource <value>");
  });

  it.each([
    ["-n", "other", "bp", "get", "lbxx"],
    ["bp", "-n", "other", "get", "lbxx"],
    ["--namespace=other", "get", "bp/lbxx"],
    ["get", "-n", "other", "bp/lbxx"],
  ])("preserves leading and interleaved global options: %j", async (...args) => {
    const result = await run(args);
    expect(result.code).toBe(0);
    expect(JSON.parse(result.out)).toMatchObject({ target: "lbxx", namespace: "other" });
  });

  it("keeps leading output format and explicit false booleans", async () => {
    const result = await run(["-o", "yaml", "--admin", "bp", "get", "lbxx", "--no-admin"]);
    expect(result.code).toBe(0);
    expect(result.out).toContain("admin: false");
    expect(result.out).toContain("target: lbxx");
  });

  it("prints top-level help successfully without a login", async () => {
    expect((await run(["--help"])).code).toBe(0);
  });

  it("shows noun-scoped help instead of the entire command catalog", async () => {
    const result = await run(["bp", "--help"]);
    expect(result.code).toBe(0);
    expect(result.out).toContain("Usage: appmana build-projects <verb>");
    expect(result.out).toContain("get  echo");
    expect(result.out).not.toContain("Commands:");
  });

  it("shows file and variable options for the verbless graphql command", async () => {
    const out: string[] = [];
    const code = await main(["graphql", "--help"], { env, stdout: text => out.push(text), stderr: () => {} });
    expect(code).toBe(0);
    expect(out.join("\n")).toContain("--file <value>");
    expect(out.join("\n")).toContain("--variables <value>");
    expect(out.join("\n")).not.toContain("Commands:");
  });

  it("retains endpoint, cluster and workspace before a mutation", async () => {
    const execute = jest.fn(async context => context.global);
    const code = await main(["--endpoint", "https://staging.example/graphql", "-c", "staging", "-n", "team", "build-projects", "patch", "game"], {
      registry: new CommandRegistry().add({ ...echo, verb: "patch", run: execute }), env,
      stdout: () => {}, stderr: () => {},
    });
    expect(code).toBe(0);
    expect(execute.mock.calls[0][0].global).toMatchObject({ endpoint: "https://staging.example/graphql", cluster: "staging", namespace: "team" });
  });
});
