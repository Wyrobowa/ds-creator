import * as fs from 'node:fs';
import * as path from 'node:path';

export const ALLOWED_THEME_FILES = new Set(['light.css', 'dark.css']);
export const RELEASE_SCRIPT_PATTERN = /^release(?::|$)/;
export const PUBLISH_SCRIPT_PATTERN = /^publish(?::|$)/;
export const STORYBOOK_PREVIEW_FILES = [
  path.join('.storybook', 'preview.ts'),
  path.join('.storybook', 'preview.tsx'),
  path.join('.storybook', 'preview.js'),
  path.join('.storybook', 'preview.jsx'),
];

export function stripReleaseMetadata(pkg: Record<string, unknown>): void {
  const scripts = pkg.scripts;
  if (scripts && typeof scripts === 'object' && !Array.isArray(scripts)) {
    pkg.scripts = Object.fromEntries(
      Object.entries(scripts).filter(
        ([key]) => !RELEASE_SCRIPT_PATTERN.test(key) && !PUBLISH_SCRIPT_PATTERN.test(key)
      )
    );
  }

  if ('publishConfig' in pkg) {
    delete pkg.publishConfig;
  }

  const devDependencies = pkg.devDependencies;
  if (devDependencies && typeof devDependencies === 'object' && !Array.isArray(devDependencies)) {
    const {
      ['standard-version']: _sv,
      ['release-it']: _ri,
      ['@release-it/conventional-changelog']: _ricc,
      ...rest
    } = devDependencies as Record<string, unknown>;
    pkg.devDependencies = rest;
  }

  const files = pkg.files;
  if (Array.isArray(files)) {
    pkg.files = files.filter(
      (entry) => entry !== '.versionrc.json' && entry !== '.release-it.json'
    );
  }

  const overrides = pkg.overrides;
  if (overrides && typeof overrides === 'object' && !Array.isArray(overrides)) {
    const { ['release-it']: _removed, ...rest } = overrides as Record<string, unknown>;
    pkg.overrides = rest;
  }
}

export async function pruneThemesAndTokens(targetDir: string): Promise<void> {
  const stylesDir = path.join(targetDir, 'src', 'styles');
  const themesDir = path.join(stylesDir, 'themes');

  if (fs.existsSync(themesDir)) {
    const entries = await fs.promises.readdir(themesDir);
    await Promise.all(
      entries.map(async (entry) => {
        if (!ALLOWED_THEME_FILES.has(entry)) {
          await fs.promises.rm(path.join(themesDir, entry), { force: true });
        }
      })
    );
  }

  const dsPath = path.join(stylesDir, 'ds.css');
  if (fs.existsSync(dsPath)) {
    const raw = await fs.promises.readFile(dsPath, 'utf8');
    const next = raw
      .split('\n')
      .filter((line) => {
        const match = line.match(/^@import\s+['"]themes\/(.+?)['"];\s*$/);
        if (!match) {
          return true;
        }
        return ALLOWED_THEME_FILES.has(match[1]);
      })
      .join('\n');
    if (next !== raw) {
      await fs.promises.writeFile(dsPath, next, 'utf8');
    }
  }

  const tokensPath = path.join(stylesDir, 'tokens.css');
  if (fs.existsSync(tokensPath)) {
    const raw = await fs.promises.readFile(tokensPath, 'utf8');
    const next = raw
      .split('\n')
      .filter((line) => {
        if (/--retro-|--sanzo-/i.test(line)) {
          return false;
        }
        if (/retro|sanzo-152/i.test(line) && /\/\*/.test(line)) {
          return false;
        }
        return true;
      })
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');
    if (next !== raw) {
      await fs.promises.writeFile(tokensPath, next, 'utf8');
    }
  }
}

export async function pruneStorybookThemes(targetDir: string): Promise<void> {
  for (const relativePath of STORYBOOK_PREVIEW_FILES) {
    const previewPath = path.join(targetDir, relativePath);
    if (!fs.existsSync(previewPath)) {
      continue;
    }

    const raw = await fs.promises.readFile(previewPath, 'utf8');
    const next = raw
      .split('\n')
      .filter((line) => !/retro|sanzo-152/i.test(line))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');

    if (next !== raw) {
      await fs.promises.writeFile(previewPath, next, 'utf8');
    }
  }
}
