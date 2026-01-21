import * as fse from 'fs-extra';
import prompts from 'prompts';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { ensureEmptyTargetDir } from '../../cli/ensureEmptyTargetDir.js';
import * as fs from 'node:fs';

vi.mock('node:fs');
vi.mock('fs-extra');
vi.mock('prompts');

describe('ensureEmptyTargetDir', () => {
  const targetDir = '/path/to/target';
  const displayName = 'my-ds';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns "ok" if directory does not exist', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(false);

    const result = await ensureEmptyTargetDir({ targetDir, displayName });

    expect(result).toBe('ok');
    expect(fs.existsSync).toHaveBeenCalledWith(targetDir);
  });

  it('removes directory and returns "ok" if force is true', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);

    const result = await ensureEmptyTargetDir({ targetDir, displayName, force: true });

    expect(result).toBe('ok');
    expect(fse.remove).toHaveBeenCalledWith(targetDir);
  });

  it('returns "cancelled" if user cancels the prompt', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);
    vi.mocked(prompts).mockResolvedValue(null as never);

    const result = await ensureEmptyTargetDir({ targetDir, displayName });

    expect(result).toBe('cancelled');
    expect(prompts).toHaveBeenCalled();
  });

  it('returns "rename" if user chooses not to overwrite', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);
    vi.mocked(prompts).mockResolvedValue({ overwrite: false });

    const result = await ensureEmptyTargetDir({ targetDir, displayName });

    expect(result).toBe('rename');
    expect(fse.remove).not.toHaveBeenCalled();
  });

  it('removes directory and returns "ok" if user chooses to overwrite', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);
    vi.mocked(prompts).mockResolvedValue({ overwrite: true });

    const result = await ensureEmptyTargetDir({ targetDir, displayName });

    expect(result).toBe('ok');
    expect(fse.remove).toHaveBeenCalledWith(targetDir);
  });
});
