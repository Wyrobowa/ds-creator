import { describe, it, expect, beforeEach } from 'vitest';

import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

import {
  stripReleaseMetadata,
  pruneThemesAndTokens,
  pruneStorybookThemes,
} from '../../core/templatePruning.js';

function mkTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'ds-creator-prune-'));
}

describe('stripReleaseMetadata', () => {
  it('removes release: and publish: scripts', () => {
    const pkg: Record<string, unknown> = {
      scripts: {
        build: 'tsc',
        release: 'standard-version',
        'release:beta': 'standard-version --prerelease beta',
        'publish:npm': 'npm publish',
        test: 'vitest',
      },
    };
    stripReleaseMetadata(pkg);
    const scripts = pkg.scripts as Record<string, string>;
    expect(scripts.build).toBe('tsc');
    expect(scripts.test).toBe('vitest');
    expect(scripts.release).toBeUndefined();
    expect(scripts['release:beta']).toBeUndefined();
    expect(scripts['publish:npm']).toBeUndefined();
  });

  it('removes publishConfig', () => {
    const pkg: Record<string, unknown> = {
      publishConfig: { access: 'public' },
    };
    stripReleaseMetadata(pkg);
    expect(pkg.publishConfig).toBeUndefined();
  });

  it('removes standard-version, release-it, and @release-it/conventional-changelog from devDependencies', () => {
    const pkg: Record<string, unknown> = {
      devDependencies: {
        typescript: '^5.0.0',
        'standard-version': '^9.5.0',
        'release-it': '^17.0.0',
        '@release-it/conventional-changelog': '^8.0.0',
        vitest: '^2.0.0',
      },
    };
    stripReleaseMetadata(pkg);
    const deps = pkg.devDependencies as Record<string, string>;
    expect(deps.typescript).toBe('^5.0.0');
    expect(deps.vitest).toBe('^2.0.0');
    expect(deps['standard-version']).toBeUndefined();
    expect(deps['release-it']).toBeUndefined();
    expect(deps['@release-it/conventional-changelog']).toBeUndefined();
  });

  it('removes .versionrc.json and .release-it.json from files array', () => {
    const pkg: Record<string, unknown> = {
      files: ['dist', '.versionrc.json', 'src', '.release-it.json'],
    };
    stripReleaseMetadata(pkg);
    expect(pkg.files).toEqual(['dist', 'src']);
  });

  it('removes release-it from overrides', () => {
    const pkg: Record<string, unknown> = {
      overrides: {
        'release-it': '^17.0.0',
        typescript: '^5.0.0',
      },
    };
    stripReleaseMetadata(pkg);
    const overrides = pkg.overrides as Record<string, string>;
    expect(overrides['release-it']).toBeUndefined();
    expect(overrides.typescript).toBe('^5.0.0');
  });

  it('does nothing when optional fields are absent', () => {
    const pkg: Record<string, unknown> = { name: 'foo', version: '1.0.0' };
    expect(() => stripReleaseMetadata(pkg)).not.toThrow();
    expect(pkg).toEqual({ name: 'foo', version: '1.0.0' });
  });
});

describe('pruneThemesAndTokens', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = mkTempDir();
  });

  function setupStyles({
    themes,
    dsImports,
    tokens,
  }: {
    themes: string[];
    dsImports?: string;
    tokens?: string;
  }) {
    const stylesDir = path.join(tmp, 'src', 'styles');
    const themesDir = path.join(stylesDir, 'themes');
    fs.mkdirSync(themesDir, { recursive: true });

    for (const theme of themes) {
      fs.writeFileSync(path.join(themesDir, `${theme}.css`), `[data-theme='${theme}']{}`, 'utf8');
    }
    if (dsImports !== undefined) {
      fs.writeFileSync(path.join(stylesDir, 'ds.css'), dsImports, 'utf8');
    }
    if (tokens !== undefined) {
      fs.writeFileSync(path.join(stylesDir, 'tokens.css'), tokens, 'utf8');
    }
    return { stylesDir, themesDir };
  }

  it('removes non-allowed theme files and returns their names', async () => {
    const { themesDir } = setupStyles({ themes: ['light', 'dark', 'retro', 'sanzo'] });

    const pruned = await pruneThemesAndTokens(tmp);

    expect(pruned).toEqual(expect.arrayContaining(['retro', 'sanzo']));
    expect(pruned).not.toContain('light');
    expect(pruned).not.toContain('dark');
    expect(fs.existsSync(path.join(themesDir, 'light.css'))).toBe(true);
    expect(fs.existsSync(path.join(themesDir, 'dark.css'))).toBe(true);
    expect(fs.existsSync(path.join(themesDir, 'retro.css'))).toBe(false);
    expect(fs.existsSync(path.join(themesDir, 'sanzo.css'))).toBe(false);
  });

  it('strips pruned @import lines from ds.css', async () => {
    setupStyles({
      themes: ['light', 'dark', 'retro'],
      dsImports:
        "@import 'themes/light.css';\n@import 'themes/dark.css';\n@import 'themes/retro.css';\n",
    });

    await pruneThemesAndTokens(tmp);

    const dsCss = fs.readFileSync(path.join(tmp, 'src', 'styles', 'ds.css'), 'utf8');
    expect(dsCss).toMatch(/themes\/light\.css/);
    expect(dsCss).toMatch(/themes\/dark\.css/);
    expect(dsCss).not.toMatch(/themes\/retro\.css/);
  });

  it('strips pruned CSS vars and comments from tokens.css', async () => {
    setupStyles({
      themes: ['light', 'dark', 'retro'],
      tokens:
        ':root{\n  /* retro theme */\n  --retro-yellow: #faca78;\n  --neutral-50: #fafafa;\n}\n',
    });

    await pruneThemesAndTokens(tmp);

    const tokens = fs.readFileSync(path.join(tmp, 'src', 'styles', 'tokens.css'), 'utf8');
    expect(tokens).not.toMatch(/--retro-/);
    expect(tokens).not.toMatch(/\/\*.*retro.*\*\//);
    expect(tokens).toMatch(/--neutral-50/);
  });

  it('returns empty array and changes nothing when all themes are allowed', async () => {
    const { themesDir } = setupStyles({
      themes: ['light', 'dark'],
      dsImports: "@import 'themes/light.css';\n@import 'themes/dark.css';\n",
    });

    const pruned = await pruneThemesAndTokens(tmp);

    expect(pruned).toEqual([]);
    expect(fs.existsSync(path.join(themesDir, 'light.css'))).toBe(true);
    expect(fs.existsSync(path.join(themesDir, 'dark.css'))).toBe(true);
  });

  it('respects custom allowedThemes list', async () => {
    const { themesDir } = setupStyles({ themes: ['light', 'dark', 'retro'] });

    const pruned = await pruneThemesAndTokens(tmp, ['light', 'dark', 'retro']);

    expect(pruned).toEqual([]);
    expect(fs.existsSync(path.join(themesDir, 'retro.css'))).toBe(true);
  });

  it('does nothing when themes directory does not exist', async () => {
    // No styles directory set up at all
    const pruned = await pruneThemesAndTokens(tmp);
    expect(pruned).toEqual([]);
  });
});

describe('pruneStorybookThemes', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = mkTempDir();
  });

  function writePreview(relativePath: string, content: string) {
    const full = path.join(tmp, relativePath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
    return full;
  }

  it('removes lines containing pruned theme names from preview.ts', async () => {
    const previewPath = writePreview(
      '.storybook/preview.ts',
      "import { retro } from './themes/retro';\nimport { light } from './themes/light';\nimport { dark } from './themes/dark';\n"
    );

    await pruneStorybookThemes(tmp, ['retro']);

    const content = fs.readFileSync(previewPath, 'utf8');
    expect(content).not.toMatch(/retro/);
    expect(content).toMatch(/light/);
    expect(content).toMatch(/dark/);
  });

  it('handles multiple pruned themes at once', async () => {
    const previewPath = writePreview(
      '.storybook/preview.tsx',
      "import { retro } from './retro';\nimport { sanzo } from './sanzo';\nimport { light } from './light';\n"
    );

    await pruneStorybookThemes(tmp, ['retro', 'sanzo']);

    const content = fs.readFileSync(previewPath, 'utf8');
    expect(content).not.toMatch(/retro/);
    expect(content).not.toMatch(/sanzo/);
    expect(content).toMatch(/light/);
  });

  it('does nothing when prunedThemes is empty', async () => {
    const original = "import { light } from './light';\n";
    const previewPath = writePreview('.storybook/preview.ts', original);

    await pruneStorybookThemes(tmp, []);

    const content = fs.readFileSync(previewPath, 'utf8');
    expect(content).toBe(original);
  });

  it('skips gracefully when no preview file exists', async () => {
    await expect(pruneStorybookThemes(tmp, ['retro'])).resolves.toBeUndefined();
  });

  it('is case-insensitive when matching theme names', async () => {
    const previewPath = writePreview(
      '.storybook/preview.ts',
      "// Retro theme\nimport { light } from './light';\n"
    );

    await pruneStorybookThemes(tmp, ['retro']);

    const content = fs.readFileSync(previewPath, 'utf8');
    expect(content).not.toMatch(/Retro/);
    expect(content).toMatch(/light/);
  });
});
