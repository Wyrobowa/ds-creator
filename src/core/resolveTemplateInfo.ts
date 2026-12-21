import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

type TemplateInfo = {
  templateDir: string;
  packageJsonPath: string;
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');

export function resolveTemplateInfo(): TemplateInfo {
  const templateDir = path.resolve(repoRoot, 'template');
  const packageJsonPath = path.join(templateDir, 'package.json');

  if (!fs.existsSync(templateDir) || !fs.existsSync(packageJsonPath)) {
    throw new Error(
      `Bundled template not found at "${templateDir}".\n\nThis is likely a packaging error. Please report it at https://github.com/Wyrobowa/ds-creator/issues.`
    );
  }

  return { templateDir, packageJsonPath };
}
