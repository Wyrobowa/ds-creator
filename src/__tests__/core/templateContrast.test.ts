import { describe, it, expect } from 'vitest';

import { contrastRatio, mixHex, normalizeHex } from '../../core/applyBrandColor.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const stylesDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../template/src/styles'
);

function readVars(file: string): Record<string, string> {
  const css = fs.readFileSync(path.join(stylesDir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

  return Object.fromEntries(
    [...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])
  );
}

/** Resolves a token to #rrggbb through var() and color-mix(in srgb, …) references. */
function resolve(name: string, vars: Record<string, string>): string {
  const value = vars[name];
  if (value === undefined) {
    throw new Error(`Unknown token ${name}`);
  }

  const hex = normalizeHex(value);
  if (hex) {
    return hex;
  }

  const ref = /^var\((--[\w-]+)\)$/.exec(value);
  if (ref) {
    return resolve(ref[1], vars);
  }

  const mix = /^color-mix\(in srgb, var\((--[\w-]+)\) (\d+)%, (#[0-9a-f]{3,6})\)$/i.exec(value);
  if (mix) {
    return mixHex(resolve(mix[1], vars), Number(mix[2]) / 100, normalizeHex(mix[3])!);
  }

  throw new Error(`Can't resolve ${name}: ${value}`);
}

const tokens = readVars('tokens.css');
const light = { ...tokens, ...readVars('themes/light.css') };
const themes = { light, dark: { ...light, ...readVars('themes/dark.css') } };

// The colour pairs Button puts together, per intent
function pairs(intent: string) {
  const onText = intent === 'brand' ? '--ds-text-on-brand' : '--ds-text-on-intent';
  const base = intent === 'brand' ? '--ds-brand' : `--ds-${intent}`;
  const subtleHover = intent === 'neutral' ? '--ds-surface-1' : `${base}-subtle`;

  return [
    [`${onText} on ${base}`, onText, base],
    [`${onText} on ${base}-hover`, onText, `${base}-hover`],
    [`${onText} on ${base}-active`, onText, `${base}-active`],
    [`${base} on --ds-surface-0`, base, '--ds-surface-0'],
    [`${base} on ${subtleHover}`, base, subtleHover],
  ] as const;
}

describe('starter colour contrast (WCAG AA, 4.5:1)', () => {
  for (const [themeName, vars] of Object.entries(themes)) {
    describe(`${themeName} theme`, () => {
      const cases = [
        ...['brand', 'neutral', 'success', 'warning', 'danger'].flatMap(pairs),
        ['--ds-text-1 on --ds-surface-0', '--ds-text-1', '--ds-surface-0'],
        ['--ds-text-2 on --ds-surface-0', '--ds-text-2', '--ds-surface-0'],
      ] as const;

      it.each(cases)('%s', (_label, fg, bg) => {
        expect(contrastRatio(resolve(fg, vars), resolve(bg, vars))).toBeGreaterThanOrEqual(4.5);
      });
    });
  }
});
