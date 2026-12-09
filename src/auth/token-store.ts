import { chmodSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { CliError } from "../errors";

export type StoredCredentials = {
  issuer: string;
  clientId: string;
  sub: string;
  email?: string;
  accessToken: string;
  refreshToken?: string;
  /** Epoch milliseconds. */
  expiresAt: number;
  refreshExpiresAt?: number;
};

/**
 * The single credential file. Only the owner may read it: on POSIX a file
 * that is group or world readable is refused rather than trusted.
 */
export class TokenStore {
  constructor(
    readonly path: string,
    private readonly platform: NodeJS.Platform = process.platform,
  ) {}

  load(): StoredCredentials | undefined {
    let text: string;
    try {
      if (this.platform !== "win32" && statSync(this.path).mode & 0o077) {
        throw new CliError("USAGE", `${this.path} is readable by other users; run: chmod 600 ${this.path}`);
      }
      text = readFileSync(this.path, "utf8");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
      throw error;
    }
    const parsed = JSON.parse(text) as StoredCredentials;
    return parsed && typeof parsed.accessToken === "string" ? parsed : undefined;
  }

  save(credentials: StoredCredentials): void {
    mkdirSync(dirname(this.path), { recursive: true, mode: 0o700 });
    writeFileSync(this.path, JSON.stringify(credentials, null, 2) + "\n", { mode: 0o600 });
    if (this.platform !== "win32") chmodSync(this.path, 0o600);
  }

  clear(): void {
    try {
      unlinkSync(this.path);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
}
