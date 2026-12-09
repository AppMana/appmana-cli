import { harborAuthorization, harborCommands, harborGet } from "./harbor";
import type { CommandContext } from "./registry";

it("uses only credentials for Harbor", () => {
  expect(harborAuthorization({ auths: { "harbor.appmana.com": { auth: Buffer.from("user:secret").toString("base64") } } })).toMatch(/^Basic /);
  expect(() => harborAuthorization({ auths: { "other.example": { auth: "dTpw" } } })).toThrow("No saved Harbor credentials");
});
it("uses the configured helper without leaking its failures", () => {
  const helper = jest.fn(() => JSON.stringify({ Username: "user", Secret: "secret" }));
  expect(harborAuthorization({ credHelpers: { "harbor.appmana.com": "test" } }, helper)).toBe("Basic dXNlcjpzZWNyZXQ=");
  expect(helper).toHaveBeenCalledWith("test", "harbor.appmana.com");
  expect(() => harborAuthorization({ credsStore: "test" }, () => { throw new Error("SECRET"); })).toThrow("could not supply");
  expect(() => harborAuthorization({ credsStore: "../test" }, helper)).toThrow("Invalid Docker credential helper");
});
it.each([[401, "UNAUTHENTICATED"], [403, "FORBIDDEN"], [502, "NETWORK"], [404, "ERROR"]])("distinguishes HTTP %i without echoing response bodies", async (status, code) => {
  const fetchImpl = jest.fn(async () => new Response("SENSITIVE UPSTREAM BODY", { status: status as number }));
  const context = { fetchImpl } as unknown as CommandContext;
  await expect(harborGet(context, "Basic test", "/users/current")).rejects.toMatchObject({ code });
  await expect(harborGet(context, "Basic test", "/users/current")).rejects.not.toThrow("SENSITIVE");
  expect(fetchImpl.mock.calls[0]).toEqual(["https://harbor.appmana.com/api/v2.0/users/current", expect.objectContaining({ redirect: "error" })]);
});
it("rejects redirects/network errors without exposing credentials", async () => {
  await expect(harborGet({ fetchImpl: async () => { throw new Error("Basic SECRET"); } } as unknown as CommandContext, "Basic SECRET", "/projects")).rejects.toThrow("Could not reach Harbor");
});
it("registers read-only Harbor commands", () => {
  expect(harborCommands.map(c => c.verb)).toEqual(["whoami", "projects", "repositories", "artifacts", "inspect"]);
});
