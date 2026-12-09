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
