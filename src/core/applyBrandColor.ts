import { logVerbose } from '../logger.js';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

export const DEFAULT_BRAND = '#3b82f6';

const LIGHT_TEXT = { token: 'var(--neutral-0)', hex: '#ffffff', name: 'white' } as const;
const DARK_TEXT = { token: 'var(--neutral-950)', hex: '#09090b', name: 'dark' } as const;

/** Accepts `#abc`, `abc`, `#aabbcc` or `aabbcc`; returns lowercase `#aabbcc`, or null. */
export function normalizeHex(input: string): string | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(input.trim());
  if (!match) {
    return null;
  }

  const hex = match[1].toLowerCase();
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;

  return `#${full}`;
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two `#rrggbb` colours. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);

  return (hi + 0.05) / (lo + 0.05);
}

async function replaceInFile(filePath: string, pattern: RegExp, replacement: string) {
  let css: string;
  try {
    css = await fs.readFile(filePath, 'utf8');
  } catch {
    return false;
  }

  if (!pattern.test(css)) {
    return false;
  }

  await fs.writeFile(filePath, css.replace(pattern, replacement), 'utf8');

  return true;
}

export type BrandResult = { brand: string; text: 'white' | 'dark'; contrast: number };

/**
 * Sets `--brand` in `src/styles/tokens.css` (every other brand shade is mixed from it) and
 * picks whichever text colour, white or dark, reads better on it for both themes.
 * Leaves the template untouched for the default brand colour.
 */
export async function applyBrandColor(
  targetDir: string,
  brand: string
): Promise<BrandResult | null> {
  if (brand === DEFAULT_BRAND) {
    return null;
  }

  const stylesDir = path.join(targetDir, 'src', 'styles');
  const replaced = await replaceInFile(
    path.join(stylesDir, 'tokens.css'),
    /--brand:\s*[^;]+;/,
    `--brand: ${brand};`
  );
  if (!replaced) {
    logVerbose('tokens.css has no --brand token — brand colour not applied');

    return null;
  }

  const onLight = contrastRatio(brand, LIGHT_TEXT.hex);
  const onDark = contrastRatio(brand, DARK_TEXT.hex);
  const text = onLight >= onDark ? LIGHT_TEXT : DARK_TEXT;

  for (const theme of ['light', 'dark']) {
    await replaceInFile(
      path.join(stylesDir, 'themes', `${theme}.css`),
      /--ds-text-on-brand:\s*[^;]+;/,
      `--ds-text-on-brand: ${text.token};`
    );
  }

  return { brand, text: text.name, contrast: Math.max(onLight, onDark) };
}
