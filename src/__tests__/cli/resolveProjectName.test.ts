import { describe, it, expect } from 'vitest';

import { resolveProjectName } from '../../cli/resolveProjectName.js';

describe('resolveProjectName', () => {
  it('returns positional argument if provided', () => {
    const args = ['my-ds'];
    expect(resolveProjectName(args)).toBe('my-ds');
  });

  it('returns null if no project name is provided', () => {
    const args = ['--force'];
    expect(resolveProjectName(args)).toBeNull();
  });

  it('ignores flags and finds positional argument', () => {
    const args = ['--force', 'my-ds'];
    expect(resolveProjectName(args)).toBe('my-ds');
  });
});
