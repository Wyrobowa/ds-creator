import { execa } from 'execa';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { initGitRepo } from '../../core/initGitRepo.js';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

const identity = {
  ...process.env,
  GIT_AUTHOR_NAME: 'Test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'Test',
  GIT_COMMITTER_EMAIL: 'test@example.com',
};

describe('initGitRepo', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-creator-git-'));
  });

  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it('creates a repository with a first commit that respects .gitignore', async () => {
    fs.writeFileSync(path.join(tmp, 'index.ts'), 'export {};\n');
    fs.writeFileSync(path.join(tmp, '.gitignore'), 'node_modules\n');
    fs.mkdirSync(path.join(tmp, 'node_modules'));
    fs.writeFileSync(path.join(tmp, 'node_modules', 'dep.js'), '');

    expect(await initGitRepo(tmp, identity)).toBe('committed');

    const { stdout: files } = await execa('git', ['ls-files'], { cwd: tmp });
    expect(files.split('\n').sort()).toEqual(['.gitignore', 'index.ts']);
    const { stdout: message } = await execa('git', ['log', '-1', '--format=%s'], { cwd: tmp });
    expect(message).toBe('Initial commit from ds-creator');
  });

  it('skips a project inside an existing repository', async () => {
    await execa('git', ['init', '--quiet'], { cwd: tmp });
    const inner = path.join(tmp, 'packages', 'ds');
    fs.mkdirSync(inner, { recursive: true });

    expect(await initGitRepo(inner, identity)).toBe('skipped');
    expect(fs.existsSync(path.join(inner, '.git'))).toBe(false);
  });

  it('skips when git is not installed', async () => {
    const result = await initGitRepo(tmp, { PATH: path.join(tmp, 'no-git-here') });

    expect(result).toBe('skipped');
    expect(fs.existsSync(path.join(tmp, '.git'))).toBe(false);
  });
});
