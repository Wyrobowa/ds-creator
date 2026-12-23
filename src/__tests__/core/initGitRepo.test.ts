import { execa } from 'execa';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { initGitRepo } from '../../core/initGitRepo.js';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

// Tests can run inside a git hook (the pre-commit hook runs them), where git sets variables
// such as GIT_INDEX_FILE. Strip them so the test's own git calls stay in the temp folder.
const cleanEnv = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !/^GIT_/.test(name))
);
const git = (args: string[], cwd: string) =>
  execa('git', args, { cwd, env: cleanEnv, extendEnv: false });

const identity = {
  ...cleanEnv,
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

    const { stdout: files } = await git(['ls-files'], tmp);
    expect(files.split('\n').sort()).toEqual(['.gitignore', 'index.ts']);
    const { stdout: message } = await git(['log', '-1', '--format=%s'], tmp);
    expect(message).toBe('Initial commit from ds-creator');
  });

  it('skips a project inside an existing repository', async () => {
    await git(['init', '--quiet'], tmp);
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

  it('ignores git variables that point at another repository', async () => {
    const outer = path.join(tmp, 'outer');
    const project = path.join(tmp, 'project');
    fs.mkdirSync(project);
    fs.writeFileSync(path.join(project, 'index.ts'), 'export {};\n');
    await git(['init', '--quiet', outer], tmp);
    const outerIndex = path.join(outer, '.git', 'next-index.lock');

    const result = await initGitRepo(project, {
      ...identity,
      GIT_DIR: path.join(outer, '.git'),
      GIT_INDEX_FILE: outerIndex,
      GIT_WORK_TREE: outer,
    });

    expect(result).toBe('committed');
    expect(fs.existsSync(path.join(project, '.git'))).toBe(true);
    expect(fs.existsSync(outerIndex)).toBe(false);
    const { stdout } = await git(['log', '--oneline'], outer).catch(() => ({ stdout: '' }));
    expect(stdout).toBe('');
  });
});
