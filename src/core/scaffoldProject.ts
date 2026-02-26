import * as fse from 'fs-extra';

import { applyTokensUnit } from './applyTokensUnit.js';
import { normalizePackageName } from './normalizePackageName.js';
import type { TokenUnit } from '../cli/promptTokenUnit.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

type Params = {
  templateDir: string;
  templatePackageJsonPath: string;
  targetDir: string;
  projectName: string;
  tokenUnit: TokenUnit;
};

const EXCLUDED_COPY_NAMES = new Set([
  'node_modules',
  'dist',
  '.DS_Store',
  '.github',
  '.git',
  '.idea',
]);

const THARADAY_REGEX = /tharaday/i;
const ALLOWED_THEME_FILES = new Set(['light.css', 'dark.css']);
const RELEASE_SCRIPT_PATTERN = /^release(?::|$)/;
const PUBLISH_SCRIPT_PATTERN = /^publish(?::|$)/;
const STORYBOOK_PREVIEW_FILES = [
  path.join('.storybook', 'preview.ts'),
  path.join('.storybook', 'preview.tsx'),
  path.join('.storybook', 'preview.js'),
  path.join('.storybook', 'preview.jsx'),
];

type TemplateConfig = {
  include?: string[];
};

function normalizeIncludeList(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter((entry): entry is string => typeof entry === 'string')
    .map((entry) => entry.trim())
    .filter((entry) => entry !== '' && !path.isAbsolute(entry))
    .map((entry) => {
      const normalized = path.normalize(entry);
      return normalized.startsWith(`.${path.sep}`)
        ? normalized.slice(2)
        : normalized.replace(/^[\\/]+/, '');
    })
    .filter((entry) => entry !== '' && entry !== '.' && entry !== '..');
}

function isIncludedPath(relativePath: string, includeList: string[]) {
  if (includeList.length === 0) {
    return true;
  }

  return includeList.some((entry) => {
    if (relativePath === entry) {
      return true;
    }
    return relativePath.startsWith(`${entry}${path.sep}`);
  });
}

function readTemplateConfig(templatePackageJsonPath: string): TemplateConfig {
  try {
    const raw = fs.readFileSync(templatePackageJsonPath, 'utf8');
    const pkg = JSON.parse(raw) as { dsCreator?: TemplateConfig };
    return pkg.dsCreator ?? {};
  } catch {
    return {};
  }
}

function valueContainsTharaday(value: unknown): boolean {
  if (typeof value === 'string') {
    return THARADAY_REGEX.test(value);
  }

  if (Array.isArray(value)) {
    return value.some((entry) => valueContainsTharaday(entry));
  }

  if (value && typeof value === 'object') {
    return Object.values(value).some((entry) => valueContainsTharaday(entry));
  }

  return false;
}

function stripReleaseMetadata(pkg: Record<string, unknown>) {
  const scripts = pkg.scripts;
  if (scripts && typeof scripts === 'object' && !Array.isArray(scripts)) {
    const nextScripts = Object.fromEntries(
      Object.entries(scripts).filter(
        ([key]) => !RELEASE_SCRIPT_PATTERN.test(key) && !PUBLISH_SCRIPT_PATTERN.test(key)
      )
    );
    pkg.scripts = nextScripts;
  }

  if ('publishConfig' in pkg) {
    delete pkg.publishConfig;
  }

  const devDependencies = pkg.devDependencies;
  if (devDependencies && typeof devDependencies === 'object' && !Array.isArray(devDependencies)) {
    const { ['standard-version']: _removed, ...rest } = devDependencies as Record<string, unknown>;
    pkg.devDependencies = rest;
  }

  const files = pkg.files;
  if (Array.isArray(files)) {
    pkg.files = files.filter((entry) => entry !== '.versionrc.json');
  }
}

async function pruneThemesAndTokens(targetDir: string) {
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

async function pruneStorybookThemes(targetDir: string) {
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

export async function scaffoldProject({
  templateDir,
  templatePackageJsonPath,
  targetDir,
  projectName,
  tokenUnit,
}: Params) {
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template folder not found: ${templateDir}`);
  }

  const templateConfig = readTemplateConfig(templatePackageJsonPath);
  const includeList = normalizeIncludeList(templateConfig.include);

  // Copy everything from template/
  console.log(`\n⏳ Scaffolding project from template...`);
  await fse.copy(templateDir, targetDir, {
    filter: (src) => {
      const relativePath = path.relative(templateDir, src);
      if (relativePath === '') {
        return true;
      }

      if (relativePath.startsWith('..')) {
        return false;
      }

      if (includeList.length > 0) {
        return isIncludedPath(relativePath, includeList);
      }

      const base = path.basename(src);
      return !EXCLUDED_COPY_NAMES.has(base);
    },
  });

  // Patch package.json name
  const pkgPath = path.join(targetDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`Template is missing package.json: ${pkgPath}`);
  }

  const pkgRaw = await fs.promises.readFile(pkgPath, 'utf8');
  const pkg = JSON.parse(pkgRaw) as Record<string, unknown>;
  const normalizedPkgName = normalizePackageName(projectName);

  if (!normalizedPkgName || normalizedPkgName === '') {
    throw new Error('Project name results in an empty package name.');
  }

  console.log(`\n📦 Your new DS package name: ${normalizedPkgName}`);

  // Get a version from the template's package.json if possible, otherwise default
  let initialVersion = '0.1.0';
  try {
    const templatePkg = JSON.parse(fs.readFileSync(templatePackageJsonPath, 'utf8'));
    if (templatePkg.version) {
      initialVersion = templatePkg.version;
    }
  } catch {
    // ignore
  }

  pkg.name = normalizedPkgName;
  pkg.version = initialVersion;
  delete pkg.author;

  if (valueContainsTharaday(pkg.repository)) {
    delete pkg.repository;
  }

  if (valueContainsTharaday(pkg.bugs)) {
    delete pkg.bugs;
  }

  if (valueContainsTharaday(pkg.homepage)) {
    delete pkg.homepage;
  }

  stripReleaseMetadata(pkg);

  await fs.promises.writeFile(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

  console.log(`✅ Project created at ${targetDir}`);

  // Patch README.md if it exists
  const readmePath = path.join(targetDir, 'README.md');
  if (fs.existsSync(readmePath)) {
    let readme = await fs.promises.readFile(readmePath, 'utf8');
    readme = readme.replace(/^# .*$/m, `# ${projectName}`);
    await fs.promises.writeFile(readmePath, readme, 'utf8');
  }

  await pruneThemesAndTokens(targetDir);
  await pruneStorybookThemes(targetDir);

  // Apply chosen unit to design tokens in the generated project
  await applyTokensUnit({ targetDir, unit: tokenUnit });
}
