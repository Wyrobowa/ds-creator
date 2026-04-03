import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { applyTokensUnit } from '../../core/applyTokensUnit.js';

const TOKENS_REL = path.join('src', 'styles', 'tokens.css');

async function setup(css: string): Promise<string> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'ds-tokens-'));
  const tokensPath = path.join(dir, TOKENS_REL);
  await fs.mkdir(path.dirname(tokensPath), { recursive: true });
  await fs.writeFile(tokensPath, css, 'utf8');
  return dir;
}

async function read(dir: string): Promise<string> {
  return fs.readFile(path.join(dir, TOKENS_REL), 'utf8');
}

let tmpDir: string;

afterEach(async () => {
  if (tmpDir) {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

describe('applyTokensUnit', () => {
  describe('rem (no-op)', () => {
    it('leaves tokens.css unchanged', async () => {
      const css = '--spacing: 1rem;\n--size: 0.25rem;';
      tmpDir = await setup(css);
      await applyTokensUnit({ targetDir: tmpDir, unit: 'rem' });
      expect(await read(tmpDir)).toBe(css);
    });
  });

  describe('rem → px', () => {
    it('converts whole rem values', async () => {
      tmpDir = await setup('--base: 1rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'px' });
      expect(await read(tmpDir)).toBe('--base: 16px;');
    });

    it('converts fractional rem values', async () => {
      tmpDir = await setup('--sm: 0.25rem; --md: 0.5rem; --lg: 1.5rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'px' });
      expect(await read(tmpDir)).toBe('--sm: 4px; --md: 8px; --lg: 24px;');
    });

    it('converts negative rem values', async () => {
      tmpDir = await setup('--neg: -1rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'px' });
      expect(await read(tmpDir)).toBe('--neg: -16px;');
    });

    it('converts zero rem', async () => {
      tmpDir = await setup('--zero: 0rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'px' });
      expect(await read(tmpDir)).toBe('--zero: 0px;');
    });

    it('does not touch values without rem', async () => {
      tmpDir = await setup('--color: #fff; --gap: 4px;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'px' });
      expect(await read(tmpDir)).toBe('--color: #fff; --gap: 4px;');
    });
  });

  describe('rem → em', () => {
    it('replaces rem with em preserving the number', async () => {
      tmpDir = await setup('--base: 1rem; --sm: 0.25rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'em' });
      expect(await read(tmpDir)).toBe('--base: 1em; --sm: 0.25em;');
    });

    it('converts negative rem values', async () => {
      tmpDir = await setup('--neg: -0.5rem;');
      await applyTokensUnit({ targetDir: tmpDir, unit: 'em' });
      expect(await read(tmpDir)).toBe('--neg: -0.5em;');
    });
  });

  describe('missing tokens.css', () => {
    it('does nothing when tokens.css does not exist', async () => {
      tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'ds-tokens-empty-'));
      await expect(applyTokensUnit({ targetDir: tmpDir, unit: 'px' })).resolves.toBeUndefined();
    });
  });
});
