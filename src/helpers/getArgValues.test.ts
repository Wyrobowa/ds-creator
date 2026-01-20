import { describe, it, expect } from 'vitest';
import { getArgValue } from './getArgValues.js';

describe('getArgValue', () => {
  it('returns the value after the flag', () => {
    const args = ['--project', 'my-ds', '--force'];
    expect(getArgValue(args, ['-p', '--project'])).toBe('my-ds');
  });

  it('returns undefined if the flag is not present', () => {
    const args = ['--force'];
    expect(getArgValue(args, ['-p', '--project'])).toBeUndefined();
  });

  it('returns undefined if the flag is present but has no value after it', () => {
    const args = ['--project'];
    expect(getArgValue(args, ['-p', '--project'])).toBeUndefined();
  });

  it('works with different flag aliases', () => {
    const args = ['-p', 'my-ds'];
    expect(getArgValue(args, ['-p', '--project'])).toBe('my-ds');
  });
});
