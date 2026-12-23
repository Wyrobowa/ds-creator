import prompts from 'prompts';

import { MESSAGES } from '../consts.js';
import { DEFAULT_BRAND, normalizeHex } from '../core/applyBrandColor.js';
import * as process from 'node:process';

/**
 * Asks for the brand colour as a hex value.
 * Headless (non-TTY) or cancelled: returns `defaultBrand`.
 */
export async function promptBrandColor(defaultBrand: string = DEFAULT_BRAND): Promise<string> {
  const canPrompt = process.stdin.isTTY && process.stdout.isTTY;
  if (!canPrompt) {
    return defaultBrand;
  }

  const res = await prompts(
    {
      type: 'text',
      name: 'brand',
      message: MESSAGES.BRAND_PROMPT,
      initial: defaultBrand,
      validate: (value: string) => normalizeHex(value) !== null || MESSAGES.BRAND_INVALID,
    },
    { onCancel: () => ({ brand: defaultBrand }) }
  );

  return normalizeHex(res?.brand ?? '') ?? defaultBrand;
}
