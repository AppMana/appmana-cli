import { chmodSync, mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { TokenStore, type StoredCredentials } from "./token-store";

const credentials: StoredCredentials = {
  issuer: "https://login.example/realms/appmana", clientId: "appmana-cli", sub: "user-1", email: "dev@example.com",
  accessToken: "access", refreshToken: "refresh", expiresAt: 1, refreshExpiresAt: 2,
};

describe("token store", () => {
  const directory = mkdtempSync(join(tmpdir(), "appmana-cli-"));

  it("writes the credential file readable by the owner only inside a private directory", () => {
    const store = new TokenStore(join(directory, "nested", "credentials.json"), "linux");
    store.save(credentials);
    expect(statSync(store.path).mode & 0o777).toBe(0o600);
    expect(statSync(join(directory, "nested")).mode & 0o777).toBe(0o700);
    expect(JSON.parse(readFileSync(store.path, "utf8"))).toEqual(credentials);
    expect(store.load()).toEqual(credentials);
  });

  it("refuses a credential file other users can read", () => {
    const store = new TokenStore(join(directory, "loose.json"), "linux");
    store.save(credentials);
    chmodSync(store.path, 0o644);
    expect(() => store.load()).toThrow(/chmod 600/);
  });

  it("treats a missing file as logged out and clears idempotently", () => {
    const store = new TokenStore(join(directory, "absent.json"), "linux");
    expect(store.load()).toBeUndefined();
    store.clear();
    store.save(credentials);
    store.clear();
    expect(store.load()).toBeUndefined();
  });
});
