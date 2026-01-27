import prompts from 'prompts';

import { MESSAGES } from '../consts.js';
import * as process from 'node:process';

export type TokenUnit = 'rem' | 'em' | 'px';

/**
 * Prompt the user for which unit to use in generated design tokens.
 *
 * - Interactive: asks a select question.
 * - Headless (non-TTY): defaults to `rem`.
 */
export async function promptTokenUnit(): Promise<TokenUnit> {
  const canPrompt = process.stdin.isTTY && process.stdout.isTTY;
  if (!canPrompt) {
    return 'rem';
  }

  const res = await prompts(
    {
      type: 'select',
      name: 'unit',
      message: MESSAGES.UNIT_PROMPT,
      initial: 0,
      choices: [
        { title: 'rem (recommended, accessible scaling)', value: 'rem' },
        { title: 'em (component-local scaling)', value: 'em' },
        { title: 'px (pixel-locked)', value: 'px' },
      ],
    },
    { onCancel: () => ({ unit: 'rem' }) }
  );

  return (res?.unit ?? 'rem') as TokenUnit;
}
