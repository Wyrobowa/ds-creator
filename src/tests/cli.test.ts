import { describe, it, expect, beforeAll } from 'vitest';
import { execa } from 'execa';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';

const repoRoot = process.cwd();
const distEntry = path.join(repoRoot, 'dist', 'index.js');

function mkTempDir(prefix = 'ds-creator-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function readJson(filePath: string) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

beforeAll(async () => {
  // Build CLI once before tests (tests should validate real dist output)
  await execa('npm', ['run', 'build'], { cwd: repoRoot });

  if (!fs.existsSync(distEntry)) {
    throw new Error(`Missing built CLI entry: ${distEntry}`);
  }
});

describe('ds-creator CLI', () => {
  it('prints help', async () => {
    const tmp = mkTempDir();

    const result = await execa('node', [distEntry, '--help'], {
      cwd: tmp,
      reject: false,
    });

    expect(result.exitCode).toBe(0);
    expect(result.stdout).toMatch(/Usage/i);
  });

  it('generates a new project and patches package.json name', async () => {
    const tmp = mkTempDir();
    const projectName = 'my-ds-test';
    const targetDir = path.join(tmp, projectName);

    const result = await execa('node', [distEntry, projectName], {
      cwd: tmp,
      reject: false,
    });

    expect(result.exitCode).toBe(0);
    expect(fs.existsSync(targetDir)).toBe(true);

    // basic structure copied
    expect(fs.existsSync(path.join(targetDir, 'src'))).toBe(true);
    expect(fs.existsSync(path.join(targetDir, '.storybook'))).toBe(true);

    // package.json patched
    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.name).toBe(projectName);
    expect(pkg.version).toBe('0.1.0');
    expect(pkg.author).toBeUndefined();

    // README patched
    const readme = fs.readFileSync(path.join(targetDir, 'README.md'), 'utf8');
    expect(readme).toMatch(/^# my-ds-test$/m);
  });

  it('does not copy node_modules/dist from template', async () => {
    const templateDir = path.join(repoRoot, 'template');
    const junkNodeModules = path.join(templateDir, 'node_modules', 'junk.txt');
    const junkDist = path.join(templateDir, 'dist', 'junk.txt');

    // Create junk in template (simulate accidental commits)
    fs.mkdirSync(path.dirname(junkNodeModules), { recursive: true });
    fs.mkdirSync(path.dirname(junkDist), { recursive: true });
    fs.writeFileSync(junkNodeModules, 'junk', 'utf8');
    fs.writeFileSync(junkDist, 'junk', 'utf8');

    const tmp = mkTempDir();
    const projectName = 'my-ds-no-junk';
    const targetDir = path.join(tmp, projectName);

    try {
      const result = await execa('node', [distEntry, projectName], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      // Ensure junk folders were NOT copied to generated project
      expect(fs.existsSync(path.join(targetDir, 'node_modules'))).toBe(false);
      expect(fs.existsSync(path.join(targetDir, 'dist'))).toBe(false);
    } finally {
      // Cleanup junk in template
      // rmSync with force so it doesn't fail if something is missing
      fs.rmSync(path.join(templateDir, 'node_modules'), { recursive: true, force: true });
      fs.rmSync(path.join(templateDir, 'dist'), { recursive: true, force: true });
    }
  });

  it('sanitizes package.json name for npm', async () => {
    const tmp = mkTempDir();
    const projectName = 'My DS! 😺';
    const targetDir = path.join(tmp, projectName);

    const result = await execa('node', [distEntry, projectName], {
      cwd: tmp,
      reject: false,
    });

    expect(result.exitCode).toBe(0);

    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.name).toBe('my-ds');
  });
});
