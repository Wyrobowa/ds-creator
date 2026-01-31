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

function readJson(filePath: string) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

beforeAll(async () => {
  // Ensure template/ exists and is valid so build doesn't fail
  // Also mock the source package in node_modules since it's private
  const mockPkgDir = path.join(repoRoot, 'node_modules', '@wyrobowa', 'thales');
  const createdMock = !fs.existsSync(mockPkgDir);

  if (createdMock) {
    fs.mkdirSync(mockPkgDir, { recursive: true });
    fs.writeFileSync(
      path.join(mockPkgDir, 'package.json'),
      JSON.stringify({
        name: '@wyrobowa/thales',
        version: '1.0.0',
        main: 'index.js',
        dsCreator: { include: ['package.json'] },
      })
    );
    fs.writeFileSync(path.join(mockPkgDir, 'index.js'), '');
  }

  try {
    // Build CLI once before tests (tests should validate real dist output)
    await execa('npm', ['run', 'build'], { cwd: repoRoot });
  } finally {
    // We keep the mock during tests because bundle-template might be called again or verified
    // But we should cleanup what we created specifically for this run if needed
    // Actually, it's safer to leave it for the duration of this test file
  }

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

    // Mock the bundled template by symlinking or copying it into the expected location
    const repoTemplateDir = path.join(repoRoot, 'template');
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, repoTemplateDir + '.bak');
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    // Use fse to copy if needed, but here we can just create a minimal package.json
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'thales-template', version: '2.3.4' })
    );

    try {
      const result = await execa('node', [distEntry, projectName], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      // package.json patched
      const pkg = readJson(path.join(targetDir, 'package.json'));
      expect(pkg.name).toBe(projectName);
      expect(pkg.version).toBe('2.3.4');
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(repoTemplateDir + '.bak')) {
        fs.renameSync(repoTemplateDir + '.bak', repoTemplateDir);
      }
    }
  });

  it('does not copy node_modules/dist from template', async () => {
    const tmp = mkTempDir();
    const projectName = 'my-ds-no-junk';
    const targetDir = path.join(tmp, projectName);

    const repoTemplateDir = path.join(repoRoot, 'template');
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, repoTemplateDir + '.bak');
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'thales-template', version: '1.0.0' })
    );

    const junkNodeModules = path.join(repoTemplateDir, 'node_modules', '.junk-test-marker');
    const junkDist = path.join(repoTemplateDir, 'dist', '.junk-test-marker');
    fs.mkdirSync(path.dirname(junkNodeModules), { recursive: true });
    fs.mkdirSync(path.dirname(junkDist), { recursive: true });
    fs.writeFileSync(junkNodeModules, 'junk', 'utf8');
    fs.writeFileSync(junkDist, 'junk', 'utf8');

    try {
      const result = await execa('node', [distEntry, projectName], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      // Ensure junk folders/files were NOT copied to generated project
      expect(fs.existsSync(path.join(targetDir, 'node_modules'))).toBe(false);
      expect(fs.existsSync(path.join(targetDir, 'dist'))).toBe(false);
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(repoTemplateDir + '.bak')) {
        fs.renameSync(repoTemplateDir + '.bak', repoTemplateDir);
      }
    }
  });

  it('sanitizes package.json name for npm', async () => {
    const tmp = mkTempDir();
    const projectName = 'My DS! 😺';
    const targetDir = path.join(tmp, projectName);

    const repoTemplateDir = path.join(repoRoot, 'template');
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, repoTemplateDir + '.bak');
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'thales-template', version: '1.0.0' })
    );

    try {
      const result = await execa('node', [distEntry, projectName], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);

      const pkg = readJson(path.join(targetDir, 'package.json'));
      expect(pkg.name).toBe('my-ds');
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(repoTemplateDir + '.bak')) {
        fs.renameSync(repoTemplateDir + '.bak', repoTemplateDir);
      }
    }
  });
});
