import type { TokenUnit } from './promptTokenUnit.js';
import { CliError, EXIT_CODES } from '../errors.js';
import { parseArgs } from 'node:util';

const UNITS: readonly TokenUnit[] = ['rem', 'em', 'px'];

export type CliArgs = {
  projectName: string | null;
  force: boolean;
  verbose: boolean;
  help: boolean;
  yes: boolean;
  install: boolean;
  git: boolean;
  unit?: TokenUnit;
};

export function parseCliArgs(argv: string[]): CliArgs {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      allowNegative: true,
      options: {
        force: { type: 'boolean', default: false },
        verbose: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false },
        yes: { type: 'boolean', short: 'y', default: false },
        install: { type: 'boolean', default: true },
        git: { type: 'boolean', default: true },
        unit: { type: 'string' },
      },
    });
  } catch (error) {
    throw new CliError(
      `${(error as Error).message}. Run with --help to see the options.`,
      EXIT_CODES.INPUT
    );
  }

  const { values, positionals } = parsed;

  if (positionals.length > 1) {
    throw new CliError(
      `Expected one project name, got ${positionals.length}: ${positionals.join(', ')}`,
      EXIT_CODES.INPUT
    );
  }

  const unit = values.unit;
  if (unit !== undefined && !UNITS.includes(unit as TokenUnit)) {
    throw new CliError(
      `Invalid --unit "${unit}". Use one of: ${UNITS.join(', ')}`,
      EXIT_CODES.INPUT
    );
  }

  return {
    projectName: positionals[0] ?? null,
    force: values.force,
    verbose: values.verbose,
    help: values.help,
    yes: values.yes,
    install: values.install,
    git: values.git,
    unit: unit as TokenUnit | undefined,
  };
}
