import type { TokenUnit } from '../cli/promptTokenUnit.js';
import { logVerbose } from '../logger.js';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

type Params = {
  targetDir: string;
  unit: TokenUnit;
};

function formatPx(value: number): string {
  // Avoid `16.0000000002px` and trailing `.0`
  const rounded = Math.round(value * 10000) / 10000;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function convertRemToPxInCss(css: string): string {
  // Replace numeric rem values, but leave comments alone.
  // This simplistic approach works well for our token file structure.
  return css.replace(/(-?\d*\.?\d+)rem\b/g, (_m, num) => {
    const rem = Number(num);
    if (!Number.isFinite(rem)) {
      return _m;
    }
    // Assumes the browser-default root font size of 16px (1rem = 16px).
    const px = rem * 16;
    return `${formatPx(px)}px`;
  });
}

function convertRemToEmInCss(css: string): string {
  return css.replace(/(-?\d*\.?\d+)rem\b/g, (_m, num) => `${num}em`);
}

/**
 * Applies the chosen unit to `src/styles/tokens.css` in the generated project.
 *
 * The template tokens are `rem`-based; for `px`/`em` we rewrite only `rem` units.
 * The `rem → px` conversion assumes the browser-default root font size of 16px.
 */
export async function applyTokensUnit({ targetDir, unit }: Params) {
  if (unit === 'rem') {
    logVerbose('token unit is rem — no conversion needed');
    return;
  }

  const tokensPath = path.join(targetDir, 'src', 'styles', 'tokens.css');
  try {
    await fs.access(tokensPath);
  } catch {
    // Some tests and custom templates may not include tokens.css
    return;
  }

  const raw = await fs.readFile(tokensPath, 'utf8');

  const next = unit === 'px' ? convertRemToPxInCss(raw) : convertRemToEmInCss(raw);
  const changedLines = raw.split('\n').filter((l, i) => l !== next.split('\n')[i]).length;
  logVerbose(`converted tokens.css: rem → ${unit} (${changedLines} line(s) changed)`);
  await fs.writeFile(tokensPath, next, 'utf8');
}
