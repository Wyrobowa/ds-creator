import { describe, it, expect, beforeEach } from 'vitest';

import { scaffoldProject } from '../../core/scaffoldProject.js';
import * as fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const mkTempDir = (prefix = 'ds-creator-test-') => fs.mkdtempSync(path.join(os.tmpdir(), prefix));

const writeJson = (filePath: string, data: unknown) => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
};

const readJson = (filePath: string) => JSON.parse(fs.readFileSync(filePath, 'utf8'));

describe('scaffoldProject', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = mkTempDir();
  });

  it('copies template to target and patches package.json name (normalized)', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    // minimal template structure
    fs.mkdirSync(path.join(templateDir, 'src'), { recursive: true });
    fs.mkdirSync(path.join(templateDir, '.storybook'), { recursive: true });

    // required file
    writeJson(path.join(templateDir, 'package.json'), { name: '__PACKAGE__', version: '0.1.0' });

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'My DS!',
      tokenUnit: 'rem',
    });

    expect(fs.existsSync(targetDir)).toBe(true);
    expect(fs.existsSync(path.join(targetDir, 'src'))).toBe(true);
    expect(fs.existsSync(path.join(targetDir, '.storybook'))).toBe(true);

    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.name).toBe('my-ds');
    expect(pkg.version).toBe('0.1.0'); // matches version in writeJson call above
    expect(pkg.author).toBeUndefined();
  });

  it('patches README.md with project name', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(templateDir, { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), { name: 'tpl' });
    fs.writeFileSync(path.join(templateDir, 'README.md'), '# Old Name\nSome content', 'utf8');

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'New DS',
      tokenUnit: 'rem',
    });

    const readme = fs.readFileSync(path.join(targetDir, 'README.md'), 'utf8');
    expect(readme).toMatch(/^# New DS$/m);
    expect(readme).toMatch(/Some content/);
  });

  it('strips Tharaday references from package.json metadata', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(templateDir, { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), {
      name: '__PACKAGE__',
      version: '0.1.0',
      repository: {
        type: 'git',
        url: 'git+https://github.com/wyrobowa/tharaday.git',
      },
      bugs: {
        url: 'https://github.com/wyrobowa/tharaday/issues',
      },
      homepage: 'https://github.com/wyrobowa/tharaday#readme',
    });

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'New DS',
      tokenUnit: 'rem',
    });

    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.repository).toBeUndefined();
    expect(pkg.bugs).toBeUndefined();
    expect(pkg.homepage).toBeUndefined();
  });

  it('strips release scripts and standard-version from package.json', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(templateDir, { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), {
      name: '__PACKAGE__',
      version: '0.1.0',
      publishConfig: {
        access: 'public',
        registry: 'https://registry.npmjs.org/',
      },
      scripts: {
        build: 'tsc -b',
        release: 'standard-version',
        'release:beta': 'standard-version --prerelease beta',
        'publish:npm': 'npm publish --access public',
      },
      devDependencies: {
        'standard-version': '^9.5.0',
        typescript: '^5.9.3',
      },
      files: ['dist', '.versionrc.json'],
    });

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'New DS',
      tokenUnit: 'rem',
    });

    const pkg = readJson(path.join(targetDir, 'package.json'));
    expect(pkg.scripts?.release).toBeUndefined();
    expect(pkg.scripts?.['release:beta']).toBeUndefined();
    expect(pkg.scripts?.['publish:npm']).toBeUndefined();
    expect(pkg.devDependencies?.['standard-version']).toBeUndefined();
    expect(pkg.files).not.toContain('.versionrc.json');
    expect(pkg.publishConfig).toBeUndefined();
  });

  it('throws if templateDir does not exist', async () => {
    const templateDir = path.join(tmp, 'missing-template');
    const targetDir = path.join(tmp, 'out');

    await expect(
      scaffoldProject({
        templateDir,
        templatePackageJsonPath: path.join(templateDir, 'package.json'),
        targetDir,
        projectName: 'my-ds',
        tokenUnit: 'rem',
      })
    ).rejects.toThrow(/Template folder not found/i);
  });

  it('throws if template is missing package.json', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(templateDir, { recursive: true });

    await expect(
      scaffoldProject({
        templateDir,
        templatePackageJsonPath: path.join(templateDir, 'package.json'),
        targetDir,
        projectName: 'my-ds',
        tokenUnit: 'rem',
      })
    ).rejects.toThrow(/missing package\.json/i);
  });

  it('does not copy node_modules and dist from template', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    // template structure
    fs.mkdirSync(path.join(templateDir, 'src'), { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), { name: '__PACKAGE__', version: '0.0.0' });

    // junk folders that should never be copied
    fs.mkdirSync(path.join(templateDir, 'node_modules'), { recursive: true });
    fs.writeFileSync(path.join(templateDir, 'node_modules', 'junk.txt'), 'junk', 'utf8');

    fs.mkdirSync(path.join(templateDir, 'dist'), { recursive: true });
    fs.writeFileSync(path.join(templateDir, 'dist', 'junk.txt'), 'junk', 'utf8');

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'my-ds',
      tokenUnit: 'rem',
    });

    expect(fs.existsSync(path.join(targetDir, 'node_modules'))).toBe(false);
    expect(fs.existsSync(path.join(targetDir, 'dist'))).toBe(false);
  });

  it('throws when projectName normalizes to an empty package name', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(templateDir, { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), { name: '__PACKAGE__', version: '0.0.0' });

    await expect(
      scaffoldProject({
        templateDir,
        templatePackageJsonPath: path.join(templateDir, 'package.json'),
        targetDir,
        projectName: '😺😺😺', // should normalize to empty
        tokenUnit: 'rem',
      })
    ).rejects.toThrow(/empty package name/i);
  });

  it('respects include list from template package.json', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');

    fs.mkdirSync(path.join(templateDir, 'src'), { recursive: true });
    fs.mkdirSync(path.join(templateDir, 'extras'), { recursive: true });

    writeJson(path.join(templateDir, 'package.json'), {
      name: '__PACKAGE__',
      version: '0.0.0',
      dsCreator: {
        include: ['package.json', 'src'],
      },
    });
    fs.writeFileSync(path.join(templateDir, 'extras', 'secret.txt'), 'nope', 'utf8');

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'my-ds',
      tokenUnit: 'rem',
    });

    expect(fs.existsSync(path.join(targetDir, 'src'))).toBe(true);
    expect(fs.existsSync(path.join(targetDir, 'extras'))).toBe(false);
  });

  it('keeps only light and dark themes and removes extra theme tokens', async () => {
    const templateDir = path.join(tmp, 'template');
    const targetDir = path.join(tmp, 'out');
    const stylesDir = path.join(templateDir, 'src', 'styles');
    const themesDir = path.join(stylesDir, 'themes');

    fs.mkdirSync(themesDir, { recursive: true });
    writeJson(path.join(templateDir, 'package.json'), { name: '__PACKAGE__', version: '0.0.0' });

    fs.writeFileSync(
      path.join(stylesDir, 'ds.css'),
      "@import 'themes/light.css';\n@import 'themes/dark.css';\n@import 'themes/retro-light.css';\n@import 'themes/sanzo-152-dark.css';\n",
      'utf8'
    );
    fs.writeFileSync(
      path.join(stylesDir, 'tokens.css'),
      ':root{\n  --retro-yellow: #faca78;\n  --sanzo-rose: #a0585e;\n  --neutral-50: #fafafa;\n}\n',
      'utf8'
    );
    fs.writeFileSync(path.join(themesDir, 'light.css'), "[data-theme='light']{}", 'utf8');
    fs.writeFileSync(path.join(themesDir, 'dark.css'), "[data-theme='dark']{}", 'utf8');
    fs.writeFileSync(path.join(themesDir, 'retro-light.css'), "[data-theme='retro']{}", 'utf8');
    fs.writeFileSync(path.join(themesDir, 'sanzo-152-dark.css'), "[data-theme='sanzo']{}", 'utf8');

    await scaffoldProject({
      templateDir,
      templatePackageJsonPath: path.join(templateDir, 'package.json'),
      targetDir,
      projectName: 'my-ds',
      tokenUnit: 'rem',
    });

    const targetThemesDir = path.join(targetDir, 'src', 'styles', 'themes');
    expect(fs.existsSync(path.join(targetThemesDir, 'light.css'))).toBe(true);
    expect(fs.existsSync(path.join(targetThemesDir, 'dark.css'))).toBe(true);
    expect(fs.existsSync(path.join(targetThemesDir, 'retro-light.css'))).toBe(false);
    expect(fs.existsSync(path.join(targetThemesDir, 'sanzo-152-dark.css'))).toBe(false);

    const dsCss = fs.readFileSync(path.join(targetDir, 'src', 'styles', 'ds.css'), 'utf8');
    expect(dsCss).toMatch(/themes\/light\.css/);
    expect(dsCss).toMatch(/themes\/dark\.css/);
    expect(dsCss).not.toMatch(/themes\/retro-light\.css/);
    expect(dsCss).not.toMatch(/themes\/sanzo-152-dark\.css/);

    const tokensCss = fs.readFileSync(path.join(targetDir, 'src', 'styles', 'tokens.css'), 'utf8');
    expect(tokensCss).not.toMatch(/--retro-/);
    expect(tokensCss).not.toMatch(/--sanzo-/);
    expect(tokensCss).toMatch(/--neutral-50/);
  });
});
