import { describe, it, expect } from 'vitest';
import { resolveProjectName } from './resolveProjectName.js';

describe('resolveProjectName', () => {
  it('returns positional argument if provided', async () => {
    const args = ['my-ds'];
    expect(await resolveProjectName(args)).toBe('my-ds');
  });

  it('returns flagged argument if positional is missing', async () => {
    const args = ['--project', 'my-ds-flagged'];
    expect(await resolveProjectName(args)).toBe('my-ds-flagged');
  });

  it('prefers positional argument over flagged argument', async () => {
    const args = ['my-ds-pos', '--project', 'my-ds-flagged'];
    expect(await resolveProjectName(args)).toBe('my-ds-pos');
  });

  it('returns null if no project name is provided', async () => {
    const args = ['--force'];
    expect(await resolveProjectName(args)).toBeNull();
  });

  it('ignores other flags and finds positional argument', async () => {
    const args = ['--force', 'my-ds'];
    // In current implementation, it finds the first arg that doesn't start with '-'
    // Wait, let's check resolveProjectName implementation again.
    // positional = args.find((a) => !a.startsWith('-'));
    // If args is ['--force', 'my-ds'], find will return 'my-ds' if 'my-ds' is after '--force'
    // BUT if we have '--project my-ds', '--project' starts with '-', so it's skipped.
    // 'my-ds' doesn't start with '-', so it's picked as positional.
    // This might be a bug or intended.
    expect(await resolveProjectName(args)).toBe('my-ds');
  });
});
