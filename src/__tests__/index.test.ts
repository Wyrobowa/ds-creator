import { execa } from 'execa';
import { describe, it, expect, beforeAll } from 'vitest';

import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

const repoRoot = process.cwd();
const distEntry = path.join(repoRoot, 'dist', 'index.js');

function mkTempDir(prefix = 'ds-creator-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function createTemplateDir(baseDir: string, version = '1.2.3') {
  const templateDir = path.join(baseDir, 'template');
  fs.mkdirSync(path.join(templateDir, 'src'), { recursive: true });
  fs.mkdirSync(path.join(templateDir, '.storybook'), { recursive: true });
  fs.mkdirSync(path.join(templateDir, 'src', 'styles'), { recursive: true });

  fs.writeFileSync(
    path.join(templateDir, 'package.json'),
    JSON.stringify({ name: 'thales-template', version }, null, 2) + '\n',
    'utf8'
  );
  fs.writeFileSync(path.join(templateDir, 'README.md'), '# Template\n', 'utf8');
  fs.writeFileSync(path.join(templateDir, 'src', 'styles', 'tokens.css'), ':root {}', 'utf8');

  return templateDir;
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
    const templateDir = createTemplateDir(tmp);

    const result = await execa('node', [distEntry, '--help'], {
      cwd: tmp,
      reject: false,
      env: { ...process.env, DS_TEMPLATE_DIR: templateDir },
    });

    expect(result.exitCode).toBe(0);
    expect(result.stdout).toMatch(/Usage/i);
  });

  it('generates a new project and patches package.json name', async () => {
    const tmp = mkTempDir();
    const templateDir = createTemplateDir(tmp, '2.3.4');
    const projectName = 'my-ds-test';
    const targetDir = path.join(tmp, projectName);

    const result = await execa('node', [distEntry, projectName], {
      cwd: tmp,
      reject: false,
      env: { ...process.env, DS_TEMPLATE_DIR: templateDir },
    });

    expect(result.exitCode).toBe(0);
    expect(fs.existsSync(targetDir)).toBe(true);

    // basic structure copied
    expect(fs.existsSync(path.join(targetDir, 'src'))).toBe(true);
    expect(fs.existsSync(path.join(targetDir, '.storybook'))).toBe(true);

    // package.json patched
    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.name).toBe(projectName);
    expect(pkg.version).toBe('2.3.4');
    expect(pkg.author).toBeUndefined();

    // README patched
    const readme = fs.readFileSync(path.join(targetDir, 'README.md'), 'utf8');
    expect(readme).toMatch(/^# my-ds-test$/m);
  });

  it('does not copy node_modules/dist from template', async () => {
    const tmp = mkTempDir();
    const templateDir = createTemplateDir(tmp);
    const junkNodeModules = path.join(templateDir, 'node_modules', '.junk-test-marker');
    const junkDist = path.join(templateDir, 'dist', '.junk-test-marker');

    // Create junk markers in template (simulate accidental files in these folders)
    fs.mkdirSync(path.dirname(junkNodeModules), { recursive: true });
    fs.mkdirSync(path.dirname(junkDist), { recursive: true });
    fs.writeFileSync(junkNodeModules, 'junk', 'utf8');
    fs.writeFileSync(junkDist, 'junk', 'utf8');

    const projectName = 'my-ds-no-junk';
    const targetDir = path.join(tmp, projectName);

    try {
      const result = await execa('node', [distEntry, projectName], {
        cwd: tmp,
        reject: false,
        env: { ...process.env, DS_TEMPLATE_DIR: templateDir },
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      // Ensure junk folders/files were NOT copied to generated project
      expect(fs.existsSync(path.join(targetDir, 'node_modules'))).toBe(false);
      expect(fs.existsSync(path.join(targetDir, 'dist'))).toBe(false);
    } finally {
      // Cleanup ONLY the markers, not the whole directories
      if (fs.existsSync(junkNodeModules)) {
        fs.unlinkSync(junkNodeModules);
      }
      if (fs.existsSync(junkDist)) {
        fs.unlinkSync(junkDist);
      }
    }
  });

  it('sanitizes package.json name for npm', async () => {
    const tmp = mkTempDir();
    const templateDir = createTemplateDir(tmp);
    const projectName = 'My DS! 😺';
    const targetDir = path.join(tmp, projectName);

    const result = await execa('node', [distEntry, projectName], {
      cwd: tmp,
      reject: false,
      env: { ...process.env, DS_TEMPLATE_DIR: templateDir },
    });

    expect(result.exitCode).toBe(0);

    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.name).toBe('my-ds');
  });
});
