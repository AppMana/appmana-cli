import { CliError } from "../errors";
import { authorizeRepository, githubApproval } from "./github-onboarding";
import { runOperation } from "./manual";
import type { CommandContext } from "./registry";

jest.mock("./manual", () => ({ runOperation: jest.fn() }));

it("shows each required approval once and resumes once the server confirms write access", async () => {
  const context = { log: jest.fn() } as unknown as CommandContext;
  const show = githubApproval(context, true);
  const target = { cluster: "cluster", namespace: "workspace", repository: "owner/game" };
  const check = () => authorizeRepository(context, target, show);
  const execute = jest.mocked(runOperation);
  execute.mockResolvedValueOnce({ linked: false }).mockResolvedValueOnce({ linked: false });
  expect(await check()).toBe(false);
  expect(await check()).toBe(false);
  const missingInstallation = new CliError("FORBIDDEN", "Your linked GitHub account must have access");
  for (let i = 0; i < 2; i++) {
    execute.mockResolvedValueOnce({ linked: true }).mockRejectedValueOnce(missingInstallation);
    expect(await check()).toBe(false);
  }
  execute.mockResolvedValueOnce({ linked: true }).mockResolvedValueOnce({ permissions: ["read", "write"] });
  expect(await check()).toBe(true);
  expect(context.log).toHaveBeenCalledTimes(2);
  expect(context.log).toHaveBeenNthCalledWith(2, expect.stringContaining("owner/game"));
  execute.mockResolvedValueOnce({ linked: true }).mockRejectedValueOnce(new CliError("FORBIDDEN", "Workspace repository authorization is not permitted"));
  await expect(check()).rejects.toThrow("Workspace repository authorization is not permitted");
});
