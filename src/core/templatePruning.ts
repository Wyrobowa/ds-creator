import { logVerbose } from '../logger.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

export const RELEASE_SCRIPT_PATTERN = /^release(?::|$)/;
export const PUBLISH_SCRIPT_PATTERN = /^publish(?::|$)/;
export const STORYBOOK_PREVIEW_FILES = [
  path.join('.storybook', 'preview.ts'),
  path.join('.storybook', 'preview.tsx'),
  path.join('.storybook', 'preview.js'),
  path.join('.storybook', 'preview.jsx'),
];

const DEFAULT_ALLOWED_THEMES = ['light', 'dark'];

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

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

export async function pruneThemesAndTokens(
  targetDir: string,
  allowedThemes: string[] = DEFAULT_ALLOWED_THEMES
): Promise<string[]> {
  const allowedThemeFiles = new Set(allowedThemes.map((t) => `${t}.css`));
  const stylesDir = path.join(targetDir, 'src', 'styles');
  const themesDir = path.join(stylesDir, 'themes');

  let prunedThemes: string[] = [];

  if (fs.existsSync(themesDir)) {
    const entries = await fs.promises.readdir(themesDir);
    prunedThemes = entries
      .filter((e) => e.endsWith('.css') && !allowedThemeFiles.has(e))
      .map((e) => path.basename(e, '.css'));

    await Promise.all(
      entries.map(async (entry) => {
        if (!allowedThemeFiles.has(entry)) {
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
        return allowedThemeFiles.has(match[1]);
      })
      .join('\n');
    if (next !== raw) {
      await fs.promises.writeFile(dsPath, next, 'utf8');
    }
  }

  if (prunedThemes.length > 0) {
    const cssVarPattern = new RegExp(prunedThemes.map((t) => `--${escapeRegex(t)}-`).join('|'));
    const commentPattern = new RegExp(prunedThemes.map(escapeRegex).join('|'), 'i');

    const tokensPath = path.join(stylesDir, 'tokens.css');
    if (fs.existsSync(tokensPath)) {
      const raw = await fs.promises.readFile(tokensPath, 'utf8');
      const next = raw
        .split('\n')
        .filter((line) => {
          if (cssVarPattern.test(line)) {
            return false;
          }
          if (commentPattern.test(line) && /\/\*/.test(line)) {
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

  if (prunedThemes.length > 0) {
    logVerbose(`pruned themes: ${prunedThemes.join(', ')}`);
  } else {
    logVerbose('no themes pruned');
  }

  return prunedThemes;
}

export async function pruneStorybookThemes(
  targetDir: string,
  prunedThemes: string[] = []
): Promise<void> {
  if (prunedThemes.length === 0) {
    return;
  }

  const themePattern = new RegExp(prunedThemes.map(escapeRegex).join('|'), 'i');

  for (const relativePath of STORYBOOK_PREVIEW_FILES) {
    const previewPath = path.join(targetDir, relativePath);
    if (!fs.existsSync(previewPath)) {
      continue;
    }

    const raw = await fs.promises.readFile(previewPath, 'utf8');
    const next = raw
      .split('\n')
      // Remove any line (imports, object entries, or associated comments) that
      // references a pruned theme name. This is intentional: theme-specific
      // comment lines (e.g. "// Retro theme") are also cleaned up along with
      // the code lines they annotate.
      .filter((line) => !themePattern.test(line))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');

    if (next !== raw) {
      await fs.promises.writeFile(previewPath, next, 'utf8');
    }
  }
}
