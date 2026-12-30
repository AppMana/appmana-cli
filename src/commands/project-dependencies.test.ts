import { main } from "../main";
import { runOperation } from "./manual";
jest.mock("./manual", () => ({ ...jest.requireActual("./manual"), runOperation: jest.fn() }));

test("project dependency check routes a full source pin to the selected project", async () => {
  jest.mocked(runOperation).mockResolvedValue({ repositories: [] });
  const commit = "6".repeat(40);
  const io = { stdout: jest.fn(), stderr: jest.fn() };
  expect(await main(["projects", "dependencies", "check", "space/propaganda-tennis", "--revision", commit], io)).toBe(0);
  expect(runOperation).toHaveBeenCalledWith(expect.anything(), expect.anything(), expect.objectContaining({
    namespace: "space", name: "propaganda-tennis", action: "check", revision: commit,
  }));
  expect(await main(["projects", "dependencies", "check", "space/propaganda-tennis", "--revision", "main"], io)).toBe(2);
});

test("authorization uses the linked account and lets the project broker enroll the exact repository", async () => {
  const execute = jest.mocked(runOperation);
  execute.mockClear();
  execute.mockResolvedValueOnce({ linked: true }).mockResolvedValueOnce({ repositories: [] });
  const io = { stdout: jest.fn(), stderr: jest.fn() };
  expect(await main(["projects", "dependencies", "authorize", "space/game", "--repository", "github.com/org/package"], io)).toBe(0);
  expect(execute.mock.calls.map(([, doc]) => doc.loc?.source.body.split("(")[0])).toEqual([
    "query GitHubEnrollmentIdentity { sourceIdentityStatus", "mutation ProjectDependencies",
  ]);
  expect(execute.mock.calls[1][2]).toMatchObject({ name: "game", namespace: "space", action: "authorize", repository: "github.com/org/package" });
});

test("an unlinked caller cannot submit a project approval", async () => {
  const execute = jest.mocked(runOperation);
  execute.mockClear();
  execute.mockResolvedValueOnce({ linked: false });
  const io = { stdout: jest.fn(), stderr: jest.fn() };
  expect(await main(["projects", "dependencies", "authorize", "space/game", "--repository", "github.com/org/package", "--timeout", "0"], io)).not.toBe(0);
  expect(execute).toHaveBeenCalledTimes(1);
});

test.each([
  ["list", "--binding", "package"],
  ["authorize", "--repository", "github.com/org/package", "--installation", "42", "--binding", "package"],
  ["revoke", "--repository", "github.com/org/package", "--installation", "42"],
])("rejects incompatible %s options before contacting the API", async (...args) => {
  const execute = jest.mocked(runOperation);
  execute.mockClear();
  const [action, ...flags] = args;
  expect(await main(["projects", "dependencies", action, "space/game", ...flags], { stdout: jest.fn(), stderr: jest.fn() })).toBe(2);
  expect(execute).not.toHaveBeenCalled();
});
