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

    const repoTemplateDir = path.join(repoRoot, 'template');
    const bakDir = repoTemplateDir + '.bak';
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, bakDir);
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'ds-template', version: '2.3.4' })
    );

    try {
      const result = await execa('node', [distEntry, projectName, '--no-install'], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      const pkg = readJson(path.join(targetDir, 'package.json'));
      expect(pkg.name).toBe(projectName);
      expect(pkg.version).toBe('2.3.4');
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(bakDir)) {
        fs.renameSync(bakDir, repoTemplateDir);
      }
    }
  });

  it('does not copy node_modules/dist from template', async () => {
    const tmp = mkTempDir();
    const projectName = 'my-ds-no-junk';
    const targetDir = path.join(tmp, projectName);

    const repoTemplateDir = path.join(repoRoot, 'template');
    const bakDir = repoTemplateDir + '.bak';
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, bakDir);
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'ds-template', version: '1.0.0' })
    );

    const junkNodeModules = path.join(repoTemplateDir, 'node_modules', '.junk-test-marker');
    const junkDist = path.join(repoTemplateDir, 'dist', '.junk-test-marker');
    fs.mkdirSync(path.dirname(junkNodeModules), { recursive: true });
    fs.mkdirSync(path.dirname(junkDist), { recursive: true });
    fs.writeFileSync(junkNodeModules, 'junk', 'utf8');
    fs.writeFileSync(junkDist, 'junk', 'utf8');

    try {
      const result = await execa('node', [distEntry, projectName, '--no-install'], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);
      expect(fs.existsSync(targetDir)).toBe(true);

      expect(fs.existsSync(path.join(targetDir, 'node_modules'))).toBe(false);
      expect(fs.existsSync(path.join(targetDir, 'dist'))).toBe(false);
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(bakDir)) {
        fs.renameSync(bakDir, repoTemplateDir);
      }
    }
  });

  it('sanitizes package.json name for npm', async () => {
    const tmp = mkTempDir();
    const projectName = 'My DS! 😺';
    const targetDir = path.join(tmp, projectName);

    const repoTemplateDir = path.join(repoRoot, 'template');
    const bakDir = repoTemplateDir + '.bak';
    if (fs.existsSync(repoTemplateDir)) {
      fs.renameSync(repoTemplateDir, bakDir);
    }
    fs.mkdirSync(repoTemplateDir, { recursive: true });
    fs.writeFileSync(
      path.join(repoTemplateDir, 'package.json'),
      JSON.stringify({ name: 'ds-template', version: '1.0.0' })
    );

    try {
      const result = await execa('node', [distEntry, projectName, '--no-install'], {
        cwd: tmp,
        reject: false,
      });

      expect(result.exitCode).toBe(0);

      const pkg = readJson(path.join(targetDir, 'package.json'));
      expect(pkg.name).toBe('my-ds');
    } finally {
      fs.rmSync(repoTemplateDir, { recursive: true, force: true });
      if (fs.existsSync(bakDir)) {
        fs.renameSync(bakDir, repoTemplateDir);
      }
    }
  });

  it('--yes creates the default project with git, without asking, using --unit and --brand', async () => {
    const tmp = mkTempDir();

    const result = await execa(
      'node',
      [distEntry, '--yes', '--unit', 'px', '--brand', 'facc15', '--no-install'],
      {
        cwd: tmp,
        reject: false,
        env: {
          GIT_AUTHOR_NAME: 'Test',
          GIT_AUTHOR_EMAIL: 'test@example.com',
          GIT_COMMITTER_NAME: 'Test',
          GIT_COMMITTER_EMAIL: 'test@example.com',
        },
      }
    );

    expect(result.exitCode).toBe(0);
    const projectDir = path.join(tmp, 'my-design-system');
    expect(fs.existsSync(path.join(projectDir, '.gitignore'))).toBe(true);
    expect(fs.existsSync(path.join(projectDir, '_gitignore'))).toBe(false);
    expect(fs.readFileSync(path.join(projectDir, 'CLAUDE.md'), 'utf8')).toBe('@AGENTS.md\n');
    expect(fs.readFileSync(path.join(projectDir, 'AGENTS.md'), 'utf8')).toMatch(
      /src\/components\/Button/
    );
    const workflow = fs.readFileSync(
      path.join(projectDir, '.github', 'workflows', 'checks.yml'),
      'utf8'
    );
    const { scripts } = readJson(path.join(projectDir, 'package.json'));
    for (const script of ['lint', 'format', 'test', 'build', 'build-storybook']) {
      expect(scripts).toHaveProperty(script);
      expect(workflow).toMatch(new RegExp(`run: npm (run )?${script}( |$)`, 'm'));
    }
    const { stdout: log } = await execa('git', ['log', '--format=%s'], {
      cwd: projectDir,
      env: Object.fromEntries(Object.entries(process.env).filter(([n]) => !/^GIT_/.test(n))),
      extendEnv: false,
    });
    expect(log).toBe('Initial commit from ds-creator');
    const tokens = fs.readFileSync(
      path.join(tmp, 'my-design-system', 'src', 'styles', 'tokens.css'),
      'utf8'
    );
    expect(tokens).toMatch(/\d+px/);
    expect(tokens).not.toMatch(/\d+rem\b/);
    expect(tokens).toContain('--brand: #facc15;');
    const light = fs.readFileSync(path.join(projectDir, 'src/styles/themes/light.css'), 'utf8');
    expect(light).toContain('--ds-text-on-brand: var(--neutral-950);');
  });

  it('--yes refuses to overwrite an existing directory without --force', async () => {
    const tmp = mkTempDir();
    fs.mkdirSync(path.join(tmp, 'taken'));

    const result = await execa('node', [distEntry, 'taken', '--yes', '--no-install'], {
      cwd: tmp,
      reject: false,
    });

    expect(result.exitCode).toBe(2);
    expect(result.stderr).toMatch(/already exists/);
  });

  it('exits with code 2 on an invalid option', async () => {
    const tmp = mkTempDir();

    const result = await execa('node', [distEntry, '--unit', 'pt', '--no-install'], {
      cwd: tmp,
      reject: false,
    });

    expect(result.exitCode).toBe(2);
    expect(result.stderr).toMatch(/Invalid --unit/);
  });

  it('keeps the project and prints install steps when installing fails', async () => {
    const tmp = mkTempDir();

    // bun is the detected package manager, but PATH only holds node, so the install fails
    const result = await execa(process.execPath, [distEntry, 'needs-install', '--yes'], {
      cwd: tmp,
      reject: false,
      extendEnv: false,
      env: {
        PATH: path.dirname(process.execPath),
        npm_config_user_agent: 'bun/1.3.2 npm/? node/v24.0.0',
      },
    });

    expect(result.exitCode).toBe(0);
    expect(result.stderr).toMatch(/Installing dependencies failed\. Run `bun install`/);
    expect(result.stdout).toMatch(/bun install/);
    expect(result.stdout).toMatch(/bun run storybook/);
    expect(fs.existsSync(path.join(tmp, 'needs-install', 'package.json'))).toBe(true);
  });
});
