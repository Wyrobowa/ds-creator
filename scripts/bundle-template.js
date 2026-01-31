import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const templateDest = path.join(root, 'template');

function resolveTemplateSourceFromEnv() {
  const envPackage = process.env.DS_TEMPLATE_PACKAGE;
  if (envPackage) {
    return resolveTemplateSourceFromPackage(envPackage);
  }

  return null;
}

function resolveTemplateSourceFromPackage(packageName) {
  // 1. Try a direct path guess if it's in the immediate node_modules
  const directPath = path.join(root, 'node_modules', packageName);
  if (fs.existsSync(path.join(directPath, 'package.json'))) {
    const pkg = JSON.parse(fs.readFileSync(path.join(directPath, 'package.json'), 'utf8'));
    if (pkg.name === packageName) {
      console.log(`Using installed template source (direct node_modules): ${directPath}`);
      return directPath;
    }
  }

  const require = createRequire(import.meta.url);

  // 2. Try to resolve the package.json directly (most reliable if exports allow)
  try {
    const pkgPath = require.resolve(`${packageName}/package.json`, {
      paths: [root],
    });
    return path.dirname(pkgPath);
  } catch {
    // ignore
  }

  // 3. Fallback: Resolve via any exported subpath or main and crawl up
  try {
    const entryPath = require.resolve(packageName, {
      paths: [root],
    });

    // Find the package root by looking for package.json in parent directories
    let current = path.dirname(entryPath);
    while (current !== root && current !== path.dirname(current)) {
      const pkgPath = path.join(current, 'package.json');
      if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        if (pkg.name === packageName) {
          return current;
        }
      }
      current = path.dirname(current);
    }
  } catch {
    // ignore
  }

  throw new Error(`Could not find package root for ${packageName}. Make sure it is installed.`);
}

function getTemplateSource() {
  const envSource = resolveTemplateSourceFromEnv();
  if (envSource) {
    return envSource;
  }

  // Fallback to @wyrobowa/thales
  return resolveTemplateSourceFromPackage('@wyrobowa/thales');
}

function bundle() {
  let templateSource;
  try {
    templateSource = getTemplateSource();
  } catch (err) {
    console.error(`❌ Error: ${err.message}`);
    process.exit(1);
  }

  if (!fs.existsSync(templateSource)) {
    console.error(`Error: Template source not found at ${templateSource}`);
    process.exit(1);
  }

  const pkgPath = path.join(templateSource, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    console.error(`Error: package.json not found in template source`);
    process.exit(1);
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const includeList = pkg.dsCreator?.include || [];

  if (includeList.length === 0) {
    console.error(`Error: No include list found in ${pkgPath}`);
    process.exit(1);
  }

  // Clean destination
  if (fs.existsSync(templateDest)) {
    fs.rmSync(templateDest, { recursive: true, force: true });
  }
  fs.mkdirSync(templateDest, { recursive: true });

  console.log(`Bundling template from ${templateSource} to ${templateDest}...`);

  for (const item of includeList) {
    let src = path.join(templateSource, item);
    const dest = path.join(templateDest, item);

    // If .gitignore is requested but not found, try .npmignore
    // This is common when bundling from an installed package
    if (item === '.gitignore' && !fs.existsSync(src)) {
      const npmIgnore = path.join(templateSource, '.npmignore');
      if (fs.existsSync(npmIgnore)) {
        src = npmIgnore;
        console.log(`  Copied .npmignore as .gitignore`);
      }
    }

    if (fs.existsSync(src)) {
      fs.cpSync(src, dest, { recursive: true });
      if (src.endsWith('.npmignore')) {
        // We already logged above
      } else {
        console.log(`  Copied ${item}`);
      }
    } else {
      console.warn(`  Warning: ${item} not found in source, skipping.`);
    }
  }

  console.log('✅ Template bundled successfully!');
}

bundle();
