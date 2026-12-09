/** Exit codes: scripts branch on them, so they are part of the CLI's contract. */
export const EXIT_CODES = {
  OK: 0,
  ERROR: 1,
  USAGE: 2,
  UNAUTHENTICATED: 3,
  FORBIDDEN: 4,
  NETWORK: 6,
} as const;

export type ExitCodeName = keyof typeof EXIT_CODES;

export class CliError extends Error {
  readonly exitCode: number;

  constructor(
    readonly code: ExitCodeName,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "CliError";
    this.exitCode = EXIT_CODES[code];
  }
}

export const usageError = (message: string) => new CliError("USAGE", message);
