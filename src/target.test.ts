import { parseTarget, splitKindPath } from "./target";

const defaults = { cluster: "appmana-cluster-03", namespace: "user-abc" };

describe("target specifiers", () => {
  it.each([
    ["lbxx", {}, { cluster: "appmana-cluster-03", namespace: "user-abc", name: "lbxx" }],
    ["ws/lbxx", {}, { cluster: "appmana-cluster-03", namespace: "ws", name: "lbxx" }],
    ["cluster-b/ws/lbxx", {}, { cluster: "cluster-b", namespace: "ws", name: "lbxx" }],
    [undefined, {}, { cluster: "appmana-cluster-03", namespace: "user-abc" }],
    ["lbxx", { namespace: "flagged", cluster: "flag-cluster" }, { cluster: "flag-cluster", namespace: "flagged", name: "lbxx" }],
    ["ws/lbxx", { namespace: "ws" }, { cluster: "appmana-cluster-03", namespace: "ws", name: "lbxx" }],
  ])("resolves %s with flags %j", (spec, flags, expected) => {
    expect(parseTarget(spec, defaults, flags)).toEqual(expected);
  });

  it("refuses a segment that contradicts an explicit flag", () => {
    expect(() => parseTarget("ws/lbxx", defaults, { namespace: "other" })).toThrow(/names namespace ws but --namespace is other/);
    expect(() => parseTarget("c/ws/lbxx", defaults, { cluster: "d" })).toThrow(/names cluster c but --cluster is d/);
  });

  it("requires a namespace when none is configured and a name when the verb needs one", () => {
    expect(() => parseTarget("lbxx", { cluster: "c" })).toThrow(/no namespace/);
    expect(parseTarget(undefined, { cluster: "c" }, {}, { requireNamespace: false })).toEqual({ cluster: "c", namespace: "" });
    expect(() => parseTarget(undefined, defaults, {}, { requireName: true })).toThrow(/name is required/);
    expect(() => parseTarget("a/b/c/d", defaults)).toThrow(/must be name/);
    expect(() => parseTarget("a//c", defaults)).toThrow(/must be name/);
  });

  it("splits kubectl-style kind paths only", () => {
    expect(splitKindPath("build-projects/lbxx")).toEqual({ kind: "build-projects", name: "lbxx" });
    expect(splitKindPath("lbxx")).toBeUndefined();
    expect(splitKindPath("/lbxx")).toBeUndefined();
    expect(splitKindPath("build-projects/")).toBeUndefined();
  });
});
