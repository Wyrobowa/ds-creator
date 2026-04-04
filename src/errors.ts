export const EXIT_CODES = {
  SUCCESS: 0,
  /** Unexpected internal or system error. */
  ERROR: 1,
  /** User cancelled or provided invalid input. */
  INPUT: 2,
  /** Template is missing or malformed. */
  TEMPLATE: 3,
} as const;

/**
 * A CLI error that carries a specific exit code.
 * Thrown for expected failure conditions so the caller can
 * `process.exit(err.exitCode)` instead of always using 1.
 */
export class CliError extends Error {
  constructor(
    message: string,
    public readonly exitCode: (typeof EXIT_CODES)[keyof typeof EXIT_CODES] = EXIT_CODES.ERROR
  ) {
    super(message);
    this.name = 'CliError';
  }
}
