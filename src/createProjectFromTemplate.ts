import * as fs from 'node:fs';
import * as path from 'node:path';
import * as fse from 'fs-extra';

type Params = {
  templateDir: string;
  targetDir: string;
  projectName: string;
};

export async function createProjectFromTemplate({ templateDir, targetDir, projectName }: Params) {
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template folder not found: ${templateDir}`);
  }

  if (fs.existsSync(targetDir)) {
    throw new Error(`Target folder already exists: ${targetDir}`);
  }

  // Copy everything from template/
  await fse.copy(templateDir, targetDir, {
    filter: (src) => {
      const base = path.basename(src);
      // Safety: never copy node_modules if someone accidentally had it in template
      if (base === 'node_modules') return false;
      if (base === 'dist') return false;
      return true;
    },
  });

  // Patch package.json name
  const pkgPath = path.join(targetDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`Template is missing package.json: ${pkgPath}`);
  }

  const pkgRaw = await fs.promises.readFile(pkgPath, 'utf8');
  const pkg = JSON.parse(pkgRaw) as Record<string, unknown>;
  pkg.name = projectName;

  await fs.promises.writeFile(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
}
