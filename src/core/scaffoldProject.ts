import * as fse from 'fs-extra';

import { applyBrandColor } from './applyBrandColor.js';
import { applyTokensUnit } from './applyTokensUnit.js';
import { normalizePackageName } from './normalizePackageName.js';
import {
  stripReleaseMetadata,
  pruneThemesAndTokens,
  pruneStorybookThemes,
} from './templatePruning.js';
import type { TokenUnit } from '../cli/promptTokenUnit.js';
import { CliError, EXIT_CODES } from '../errors.js';
import { logVerbose } from '../logger.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

type Params = {
  templateDir: string;
  templatePackageJsonPath: string;
  targetDir: string;
  projectName: string;
  tokenUnit: TokenUnit;
  /** `#rrggbb`; the template's default is kept when omitted. */
  brand?: string;
};

const EXCLUDED_COPY_NAMES = new Set([
  'node_modules',
  'dist',
  '.DS_Store',
  '.github',
  '.git',
  '.idea',
]);

type TemplateConfig = {
  include?: string[];
  themes?: string[];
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

export async function scaffoldProject({
  templateDir,
  templatePackageJsonPath,
  targetDir,
  projectName,
  tokenUnit,
  brand,
}: Params) {
  if (!fs.existsSync(templateDir)) {
    throw new CliError(`Template folder not found: ${templateDir}`, EXIT_CODES.TEMPLATE);
  }

  const templateConfig = readTemplateConfig(templatePackageJsonPath);
  const includeList = normalizeIncludeList(templateConfig.include);
  const allowedThemes = Array.isArray(templateConfig.themes)
    ? (templateConfig.themes as string[]).filter((t) => typeof t === 'string' && t.trim() !== '')
    : undefined;

  logVerbose(`include list: ${includeList.length > 0 ? includeList.join(', ') : '(all files)'}`);
  logVerbose(
    `allowed themes: ${allowedThemes !== undefined ? allowedThemes.join(', ') : 'light, dark (default)'}`
  );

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

  // npm never publishes .gitignore files, so the template ships it as _gitignore
  const shippedGitignore = path.join(targetDir, '_gitignore');
  if (fs.existsSync(shippedGitignore)) {
    await fs.promises.rename(shippedGitignore, path.join(targetDir, '.gitignore'));
  }

  // Patch package.json name
  const pkgPath = path.join(targetDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new CliError(`Template is missing package.json: ${pkgPath}`, EXIT_CODES.TEMPLATE);
  }

  const pkgRaw = await fs.promises.readFile(pkgPath, 'utf8');
  const pkg = JSON.parse(pkgRaw) as Record<string, unknown>;
  const normalizedPkgName = normalizePackageName(projectName);

  if (!normalizedPkgName || normalizedPkgName === '') {
    throw new CliError('Project name results in an empty package name.', EXIT_CODES.INPUT);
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

  const prunedThemes = await pruneThemesAndTokens(
    targetDir,
    allowedThemes !== undefined ? allowedThemes : undefined
  );
  await pruneStorybookThemes(targetDir, prunedThemes);

  // Apply chosen unit to design tokens in the generated project
  await applyTokensUnit({ targetDir, unit: tokenUnit });

  if (brand) {
    const applied = await applyBrandColor(targetDir, brand);
    if (applied) {
      const { light, dark } = applied;
      console.log(
        `🎨 Brand colour ${applied.brand}: ${light.text} text in the light theme (${light.contrast.toFixed(1)}:1), ${dark.text} text in the dark theme (${dark.contrast.toFixed(1)}:1)`
      );
    }
  }
}
