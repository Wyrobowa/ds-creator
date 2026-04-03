import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('node:fs');

import * as fs from 'node:fs';

import { resolveTemplateInfo } from '../../core/resolveTemplateInfo.js';

describe('resolveTemplateInfo', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns templateDir and packageJsonPath when both exist', () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);

    const result = resolveTemplateInfo();

    expect(result).toEqual({
      templateDir: expect.stringContaining('template'),
      packageJsonPath: expect.stringContaining('package.json'),
    });
    expect(result.packageJsonPath).toContain(result.templateDir);
  });

  it('throws when templateDir does not exist', () => {
    vi.mocked(fs.existsSync).mockReturnValue(false);

    expect(() => resolveTemplateInfo()).toThrow(/Bundled template not found/i);
  });

  it('throws when package.json does not exist inside template', () => {
    vi.mocked(fs.existsSync)
      .mockReturnValueOnce(true) // templateDir exists
      .mockReturnValueOnce(false); // packageJsonPath does not exist

    expect(() => resolveTemplateInfo()).toThrow(/Bundled template not found/i);
  });
});
