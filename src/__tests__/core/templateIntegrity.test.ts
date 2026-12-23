import { describe, it, expect } from 'vitest';

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..', '..');
const templateDir = path.join(repoRoot, 'template');
const templatePkgPath = path.join(templateDir, 'package.json');

// Entries in template/ that are intentionally excluded from scaffolding
// (dev/build artifacts that should never be copied to a user's project)
const KNOWN_EXCLUDED = new Set(['node_modules', 'dist', 'package-lock.json', '.DS_Store']);

describe('template integrity', () => {
  it('template directory exists', () => {
    expect(fs.existsSync(templateDir)).toBe(true);
  });

  it('template package.json exists and has dsCreator.include', () => {
    expect(fs.existsSync(templatePkgPath)).toBe(true);
    const pkg = JSON.parse(fs.readFileSync(templatePkgPath, 'utf8'));
    expect(Array.isArray(pkg.dsCreator?.include)).toBe(true);
    expect(pkg.dsCreator.include.length).toBeGreaterThan(0);
  });

  it('every file/folder in template/ is either in dsCreator.include or a known excluded artifact', () => {
    const pkg = JSON.parse(fs.readFileSync(templatePkgPath, 'utf8'));
    const includeSet = new Set<string>(pkg.dsCreator.include);

    const entries = fs.readdirSync(templateDir);
    const uncovered = entries.filter(
      (entry) => !includeSet.has(entry) && !KNOWN_EXCLUDED.has(entry)
    );

    expect(uncovered).toEqual([]);
  });

  it('every entry in dsCreator.include actually exists in template/', () => {
    const pkg = JSON.parse(fs.readFileSync(templatePkgPath, 'utf8'));
    const includeList: string[] = pkg.dsCreator.include;

    const missing = includeList.filter((entry) => !fs.existsSync(path.join(templateDir, entry)));

    expect(missing).toEqual([]);
  });

  it('ships the ignore file as _gitignore, because npm drops .gitignore from packages', () => {
    expect(fs.existsSync(path.join(templateDir, '_gitignore'))).toBe(true);
    expect(fs.existsSync(path.join(templateDir, '.gitignore'))).toBe(false);
  });
});
