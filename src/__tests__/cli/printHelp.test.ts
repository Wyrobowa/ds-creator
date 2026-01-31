import { describe, it, expect, vi, beforeEach } from 'vitest';

import { printHelp } from '../../cli/printHelp.js';

describe('printHelp', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('logs help message to console', () => {
    printHelp();
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining('Usage:'));
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining('Options:'));
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining('npx @wyrobowa/ds-creator'));
  });
});
