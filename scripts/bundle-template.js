import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const templateDest = path.join(root, 'template');
const bundledReadmeSource = path.join(root, 'scripts', 'template-readme.md');
const ALLOWED_THEME_FILES = new Set(['light.css', 'dark.css']);
const RELEASE_SCRIPT_PATTERN = /^release(?::|$)/;
const PUBLISH_SCRIPT_PATTERN = /^publish(?::|$)/;
const STORYBOOK_PREVIEW_FILES = [
  path.join('.storybook', 'preview.ts'),
  path.join('.storybook', 'preview.tsx'),
  path.join('.storybook', 'preview.js'),
  path.join('.storybook', 'preview.jsx'),
];

function stripReleaseMetadata(pkg) {
  if (pkg && typeof pkg === 'object') {
    if (pkg.scripts && typeof pkg.scripts === 'object') {
      const nextScripts = Object.fromEntries(
        Object.entries(pkg.scripts).filter(
          ([key]) => !RELEASE_SCRIPT_PATTERN.test(key) && !PUBLISH_SCRIPT_PATTERN.test(key)
        )
      );
      pkg.scripts = nextScripts;
    }

    if (pkg.publishConfig) {
      delete pkg.publishConfig;
    }

    if (pkg.devDependencies && typeof pkg.devDependencies === 'object') {
      const { ['standard-version']: _removed, ...rest } = pkg.devDependencies;
      pkg.devDependencies = rest;
    }

    if (Array.isArray(pkg.files)) {
      pkg.files = pkg.files.filter((entry) => entry !== '.versionrc.json');
    }
  }
}

function pruneThemesAndTokens(templateRoot) {
  const stylesDir = path.join(templateRoot, 'src', 'styles');
  const themesDir = path.join(stylesDir, 'themes');

  if (fs.existsSync(themesDir)) {
    const entries = fs.readdirSync(themesDir);
    for (const entry of entries) {
      if (!ALLOWED_THEME_FILES.has(entry)) {
        fs.rmSync(path.join(themesDir, entry), { force: true });
      }
    }
  }

  const dsPath = path.join(stylesDir, 'ds.css');
  if (fs.existsSync(dsPath)) {
    const raw = fs.readFileSync(dsPath, 'utf8');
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
      fs.writeFileSync(dsPath, next, 'utf8');
    }
  }

  const tokensPath = path.join(stylesDir, 'tokens.css');
  if (fs.existsSync(tokensPath)) {
    const raw = fs.readFileSync(tokensPath, 'utf8');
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
      fs.writeFileSync(tokensPath, next, 'utf8');
    }
  }
}

function pruneStorybookThemes(templateRoot) {
  for (const relativePath of STORYBOOK_PREVIEW_FILES) {
    const previewPath = path.join(templateRoot, relativePath);
    if (!fs.existsSync(previewPath)) {
      continue;
    }

    const raw = fs.readFileSync(previewPath, 'utf8');
    const next = raw
      .split('\n')
      .filter((line) => !/retro|sanzo-152/i.test(line))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');

    if (next !== raw) {
      fs.writeFileSync(previewPath, next, 'utf8');
    }
  }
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
  // Fallback to tharaday
  return resolveTemplateSourceFromPackage('tharaday');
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

  if (fs.existsSync(bundledReadmeSource)) {
    const readmeDest = path.join(templateDest, 'README.md');
    fs.copyFileSync(bundledReadmeSource, readmeDest);
    console.log('  Replaced README.md with ds-creator template README');
  }

  const bundledPkgPath = path.join(templateDest, 'package.json');
  if (fs.existsSync(bundledPkgPath)) {
    const bundledPkg = JSON.parse(fs.readFileSync(bundledPkgPath, 'utf8'));
    stripReleaseMetadata(bundledPkg);
    fs.writeFileSync(bundledPkgPath, JSON.stringify(bundledPkg, null, 2) + '\n', 'utf8');
  }

  pruneThemesAndTokens(templateDest);
  pruneStorybookThemes(templateDest);

  console.log('✅ Template bundled successfully!');
}

bundle();
