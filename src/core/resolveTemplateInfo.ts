import { DEFAULT_TEMPLATE_PACKAGE, TEMPLATE_PACKAGE_ENV } from '../consts.js';
import * as fs from 'node:fs';
import { createRequire } from 'node:module';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

type TemplateInfo = {
  templateDir: string;
  packageJsonPath: string;
  packageRoot: string;
  packageName: string | null;
  resolvedFrom: 'dir' | 'package';
};

function ensureTemplateHasPackageJson(templateDir: string) {
  const pkgPath = path.join(templateDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`Template is missing package.json: ${pkgPath}`);
  }
  return pkgPath;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');

export function resolveTemplateInfo(): TemplateInfo {
  const isDev =
    fs.existsSync(path.join(repoRoot, 'src')) && fs.existsSync(path.join(repoRoot, 'package.json'));

  // Check for bundled template directory
  const bundledTemplateDir = path.resolve(repoRoot, 'template');
  if (
    fs.existsSync(bundledTemplateDir) &&
    fs.existsSync(path.join(bundledTemplateDir, 'package.json'))
  ) {
    const packageJsonPath = ensureTemplateHasPackageJson(bundledTemplateDir);
    return {
      templateDir: bundledTemplateDir,
      packageJsonPath,
      packageRoot: bundledTemplateDir,
      packageName: null,
      resolvedFrom: 'dir',
    };
  }

  const packageName = process.env[TEMPLATE_PACKAGE_ENV] ?? DEFAULT_TEMPLATE_PACKAGE;
  const require = createRequire(import.meta.url);

  let packageJsonPath: string;
  try {
    packageJsonPath = require.resolve(`${packageName}/package.json`, {
      paths: [repoRoot],
    });
  } catch {
    let message = `Template source not found.`;

    if (isDev) {
      message += `\n\nIt looks like you are running in development mode. Please run:\n  npm run bundle-template\n\nto bundle the template into the "template/" directory.`;
    } else {
      message += `\n\nThe bundled "template/" directory is missing and the fallback package "${packageName}" is not installed.\n\nIf you are a user of "ds-creator", this might be a packaging error. Please report it.\nIf you are a contributor, please run "npm run bundle-template".`;
    }

    throw new Error(message);
  }

  const packageRoot = path.dirname(packageJsonPath);
  const templateCandidate = path.join(packageRoot, 'template');
  const templateDir = fs.existsSync(path.join(templateCandidate, 'package.json'))
    ? templateCandidate
    : packageRoot;

  const templatePackageJsonPath = ensureTemplateHasPackageJson(templateDir);

  return {
    templateDir,
    packageJsonPath: templatePackageJsonPath,
    packageRoot,
    packageName,
    resolvedFrom: 'package',
  };
}
