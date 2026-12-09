import { age, format, names, table } from "./output";

const project = (name: string, phase: string, created = "2026-09-12T00:00:00Z") => ({
  apiVersion: "build.appmana.com/v1alpha1", kind: "BuildProject",
  metadata: { name, namespace: "ws", creationTimestamp: created }, spec: {}, status: { phase },
});

describe("output formats", () => {
  it("renders Kubernetes lists and objects as kubectl-style tables", () => {
    const list = { apiVersion: "v1", kind: "List", items: [project("lbxx", "Ready"), project("game", "Pending")] };
    expect(format(list, "table").split("\n")[0]).toBe("NAMESPACE  NAME  PHASE    AGE");
    expect(format(list, "table").split("\n")[1]).toMatch(/^ws {9}lbxx  Ready {4}\d+[smhd]$/);
    expect(format(project("lbxx", "Ready"), "table").split("\n")).toHaveLength(2);
    expect(names(list)).toEqual(["lbxx", "game"]);
    expect(format(list, "json", { quiet: true })).toBe("lbxx\ngame");
  });

  it("falls back to key/value tables and serializes json and yaml", () => {
    expect(table([{ a: 1, b: "x" }, { a: 2 }])).toBe("a  b\n1  x\n2");
    expect(format({ sub: "u", email: null }, "table")).toBe("sub  email\nu");
    expect(format({ a: [1] }, "json")).toBe('{\n  "a": [\n    1\n  ]\n}');
    expect(format({ a: [1] }, "yaml")).toBe("a:\n  - 1");
    expect(format(undefined, "json")).toBe("");
  });

  it("formats ages coarsely", () => {
    const now = Date.parse("2026-09-12T12:00:00Z");
    expect(age("2026-09-12T11:59:30Z", now)).toBe("30s");
    expect(age("2026-09-12T11:30:00Z", now)).toBe("30m");
    expect(age("2026-09-12T02:00:00Z", now)).toBe("10h");
    expect(age("2026-09-01T12:00:00Z", now)).toBe("11d");
  });
});
