import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import {
  applyBrandColor,
  contrastRatio,
  DEFAULT_BRAND,
  mixHex,
  normalizeHex,
} from '../../core/applyBrandColor.js';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

describe('normalizeHex', () => {
  it.each([
    ['#E11D48', '#e11d48'],
    ['e11d48', '#e11d48'],
    ['#fa0', '#ffaa00'],
    [' 0f0 ', '#00ff00'],
  ])('normalizes %s to %s', (input, expected) => {
    expect(normalizeHex(input)).toBe(expected);
  });

  it.each(['', '#12', '#12345', 'red', '#ggg000', 'rgb(0,0,0)'])('rejects %j', (input) => {
    expect(normalizeHex(input)).toBeNull();
  });
});

describe('contrastRatio', () => {
  it('matches the WCAG extremes', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5);
  });
});

describe('mixHex', () => {
  it('mixes like color-mix in srgb', () => {
    expect(mixHex('#000000', 0.5, '#ffffff')).toBe('#808080');
    expect(mixHex('#2360e6', 0.75, '#ffffff')).toBe('#5a88ec');
  });
});

describe('default brand colour', () => {
  // The pairs the starter's light.css and dark.css put together
  const brand400 = mixHex(DEFAULT_BRAND, 0.75, '#ffffff');

  it.each([
    ['white text on the light theme brand', DEFAULT_BRAND, '#ffffff'],
    [
      'brand text on the light theme brand-50',
      DEFAULT_BRAND,
      mixHex(DEFAULT_BRAND, 0.1, '#ffffff'),
    ],
    ['dark text on the dark theme brand-400', brand400, '#09090b'],
    ['brand-400 text on the dark surface', brand400, '#09090b'],
    [
      'brand-400 text on the dark theme brand-950',
      brand400,
      mixHex(DEFAULT_BRAND, 0.25, '#000000'),
    ],
  ])('meets WCAG AA (4.5:1) for %s', (_name, a, b) => {
    expect(contrastRatio(a, b)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('applyBrandColor', () => {
  let tmp: string;
  const tokens = () => fs.readFileSync(path.join(tmp, 'src/styles/tokens.css'), 'utf8');
  const theme = (name: string) =>
    fs.readFileSync(path.join(tmp, `src/styles/themes/${name}.css`), 'utf8');

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-creator-brand-'));
    fs.mkdirSync(path.join(tmp, 'src/styles/themes'), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, 'src/styles/tokens.css'),
      `:root {\n  --brand: ${DEFAULT_BRAND};\n  --brand-50: color-mix(in srgb, var(--brand) 10%, #fff);\n}\n`
    );
    fs.writeFileSync(
      path.join(tmp, 'src/styles/themes/light.css'),
      '[data-theme="light"] {\n  --ds-text-on-brand: var(--neutral-0);\n}\n'
    );
    fs.writeFileSync(
      path.join(tmp, 'src/styles/themes/dark.css'),
      '[data-theme="dark"] {\n  --ds-text-on-brand: var(--neutral-950);\n}\n'
    );
  });

  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it('sets --brand only, leaving the mixed shades alone', async () => {
    await applyBrandColor(tmp, '#7c3aed');

    expect(tokens()).toContain('--brand: #7c3aed;');
    expect(tokens()).toContain('--brand-50: color-mix(in srgb, var(--brand) 10%, #fff);');
  });

  it('uses white text on a dark brand colour in both themes', async () => {
    const result = await applyBrandColor(tmp, '#1e3a8a');

    expect(result).toMatchObject({ light: { text: 'white' }, dark: { text: 'white' } });
    expect(theme('light')).toContain('--ds-text-on-brand: var(--neutral-0);');
    expect(theme('dark')).toContain('--ds-text-on-brand: var(--neutral-0);');
  });

  it('uses dark text on a light brand colour in both themes', async () => {
    const result = await applyBrandColor(tmp, '#facc15');

    expect(result).toMatchObject({ light: { text: 'dark' }, dark: { text: 'dark' } });
    expect(result?.light.contrast).toBeGreaterThan(4.5);
    expect(theme('light')).toContain('--ds-text-on-brand: var(--neutral-950);');
    expect(theme('dark')).toContain('--ds-text-on-brand: var(--neutral-950);');
  });

  it('chooses per theme, because the dark theme uses the lighter --brand-400', async () => {
    const result = await applyBrandColor(tmp, '#7c3aed');

    expect(result).toMatchObject({ light: { text: 'white' }, dark: { text: 'dark' } });
    expect(theme('light')).toContain('--ds-text-on-brand: var(--neutral-0);');
    expect(theme('dark')).toContain('--ds-text-on-brand: var(--neutral-950);');
  });

  it('leaves the template untouched for the default colour', async () => {
    const before = [tokens(), theme('light'), theme('dark')];

    expect(await applyBrandColor(tmp, DEFAULT_BRAND)).toBeNull();
    expect([tokens(), theme('light'), theme('dark')]).toEqual(before);
  });

  it('does nothing when the template has no tokens file', async () => {
    fs.rmSync(path.join(tmp, 'src'), { recursive: true });

    expect(await applyBrandColor(tmp, '#7c3aed')).toBeNull();
  });
});
