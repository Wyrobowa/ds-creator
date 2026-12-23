import { describe, it, expect } from 'vitest';

import { parseCliArgs } from '../../cli/parseCliArgs.js';
import { CliError, EXIT_CODES } from '../../errors.js';

describe('parseCliArgs', () => {
  it('returns defaults when nothing is passed', () => {
    expect(parseCliArgs([])).toEqual({
      projectName: null,
      force: false,
      verbose: false,
      help: false,
      yes: false,
      install: true,
      git: true,
      unit: undefined,
      brand: undefined,
    });
  });

  it('reads the project name and flags in any order', () => {
    const args = parseCliArgs(['--force', 'my-ds', '--unit', 'px', '-y']);

    expect(args).toMatchObject({ projectName: 'my-ds', force: true, yes: true, unit: 'px' });
  });

  it('does not mistake a flag value for the project name', () => {
    expect(parseCliArgs(['--unit', 'em', 'my-ds']).projectName).toBe('my-ds');
    expect(parseCliArgs(['--unit=em']).projectName).toBeNull();
  });

  it('turns installing and git off with --no-install and --no-git', () => {
    expect(parseCliArgs(['--no-install']).install).toBe(false);
    expect(parseCliArgs(['--no-git']).git).toBe(false);
  });

  it('normalizes --brand to a 6-digit hex', () => {
    expect(parseCliArgs(['--brand', 'F0A']).brand).toBe('#ff00aa');
  });

  it('accepts -h and --yes', () => {
    expect(parseCliArgs(['-h']).help).toBe(true);
    expect(parseCliArgs(['--yes']).yes).toBe(true);
  });

  it.each([
    [['--unit', 'pt'], /Invalid --unit "pt"/],
    [['--colour'], /Unknown option/],
    [['--brand', 'red'], /Invalid --brand "red"/],
    [['one', 'two'], /Expected one project name/],
  ])('rejects %j as invalid input', (argv, message) => {
    let caught: unknown;
    try {
      parseCliArgs(argv);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(CliError);
    expect((caught as CliError).exitCode).toBe(EXIT_CODES.INPUT);
    expect((caught as CliError).message).toMatch(message);
  });
});
