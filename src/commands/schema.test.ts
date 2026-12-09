import { main } from "../main";

describe("offline input schema guidance", () => {
  const invoke = async (args: string[]) => {
    const stdout: string[] = [], stderr: string[] = [];
    const fetchImpl = jest.fn(() => { throw new Error("schema help must not access the network"); });
    const code = await main(args, { env: {}, fetchImpl, stdout: text => stdout.push(text), stderr: text => stderr.push(text) });
    expect(fetchImpl).not.toHaveBeenCalled();
    return { code, stdout: stdout.join(""), stderr: stderr.join("") };
  };
  it("shows required project input fields including nested type names without login", async () => {
    const result = await invoke(["schema", "input", "BuildProjectInput!", "-o", "json"]);
    expect(result.code).toBe(0);
    const value = JSON.parse(result.stdout);
    expect(value.name).toBe("BuildProjectInput");
    expect(value.fields).toEqual(expect.arrayContaining([expect.objectContaining({ name: "spec", type: expect.any(String) })]));
  });
  it("describes generated operation variables", async () => {
    const result = await invoke(["schema", "operation", "cliCreateBuildNamespacedBuildProject", "-o", "json"]);
    expect(result.code).toBe(0);
    expect(JSON.parse(result.stdout).variables).toContainEqual({ name: "input", type: "BuildProjectInput!", required: true });
  });
  it.each(["unknown", "__proto__", "constructor"])("rejects unknown type or inherited key %s", async name => {
    const result = await invoke(["schema", "input", name]);
    expect(result.code).not.toBe(0);
    expect(result.stderr).toContain("unknown input or enum type");
  });
  it("exposes input types in project creation help", async () => {
    const result = await invoke(["projects", "create", "--help"]);
    expect(result.stdout).toContain("JSON!");
    expect(result.stdout).toContain("appmana schema input");
  });
  it("does not invent fields for opaque JSON scalar inputs", async () => {
    const result = await invoke(["schema", "input", "JSON", "-o", "json"]);
    expect(result.code).toBe(0);
    const value = JSON.parse(result.stdout);
    expect(value.kind).toBe("scalar");
    expect(value.fields).toBeUndefined();
    expect(value.note).toContain("does not describe nested fields");
  });
});
