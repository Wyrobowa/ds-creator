import prompts from 'prompts';

import { MESSAGES } from '../consts.js';
import * as process from 'node:process';

export type TokenUnit = 'rem' | 'em' | 'px';

const CHOICES = [
  { title: 'px (pixel-locked)', value: 'px' },
  { title: 'em (component-local scaling)', value: 'em' },
  { title: 'rem (recommended, accessible scaling)', value: 'rem' },
] as const;

/**
 * Prompt the user for which unit to use in generated design tokens.
 *
 * - Interactive: asks a select question.
 * - Headless (non-TTY): returns `defaultUnit` (falls back to `rem`).
 */
export async function promptTokenUnit(defaultUnit: TokenUnit = 'rem'): Promise<TokenUnit> {
  const canPrompt = process.stdin.isTTY && process.stdout.isTTY;
  if (!canPrompt) {
    console.warn(`[headless] No TTY detected — using token unit: ${defaultUnit}`);
    return defaultUnit;
  }

  const initialIndex = CHOICES.findIndex((c) => c.value === defaultUnit);

  const res = await prompts(
    {
      type: 'select',
      name: 'unit',
      message: MESSAGES.UNIT_PROMPT,
      initial: initialIndex >= 0 ? initialIndex : 0,
      choices: CHOICES as unknown as prompts.Choice[],
    },
    { onCancel: () => ({ unit: defaultUnit }) }
  );

  return (res?.unit ?? defaultUnit) as TokenUnit;
}
