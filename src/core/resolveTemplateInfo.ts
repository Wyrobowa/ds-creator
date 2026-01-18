import { DEFAULT_TEMPLATE_PACKAGE, TEMPLATE_DIR_ENV, TEMPLATE_PACKAGE_ENV } from '../consts.js';
import * as fs from 'node:fs';
import { createRequire } from 'node:module';
import * as path from 'node:path';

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

export function resolveTemplateInfo(): TemplateInfo {
  const envTemplateDir = process.env[TEMPLATE_DIR_ENV];
  if (envTemplateDir) {
    const resolvedDir = fs.realpathSync(envTemplateDir);
    const packageJsonPath = ensureTemplateHasPackageJson(resolvedDir);
    return {
      templateDir: resolvedDir,
      packageJsonPath,
      packageRoot: resolvedDir,
      packageName: null,
      resolvedFrom: 'dir',
    };
  }

  const packageName = process.env[TEMPLATE_PACKAGE_ENV] ?? DEFAULT_TEMPLATE_PACKAGE;
  const require = createRequire(import.meta.url);

  let packageJsonPath: string;
  try {
    packageJsonPath = require.resolve(`${packageName}/package.json`);
  } catch {
    throw new Error(
      `Template package "${packageName}" not found. Install it (e.g., npm install ${packageName}) ` +
        `or set ${TEMPLATE_DIR_ENV} to a local template directory.`
    );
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
