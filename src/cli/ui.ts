import { execa } from 'execa';
import prompts from 'prompts';

import type { PackageManager } from './packageManager.js';
import { STORYBOOK_URL, MESSAGES } from '../consts.js';
import * as process from 'node:process';

export async function promptViewStorybook(): Promise<boolean> {
  const canPrompt = process.stdin.isTTY && process.stdout.isTTY;
  if (!canPrompt) {
    console.warn('[headless] No TTY detected — skipping Storybook prompt');
    return false;
  }

  const { view } = await prompts(
    {
      type: 'confirm',
      name: 'view',
      message: MESSAGES.STORYBOOK_PROMPT,
      initial: true,
    },
    { onCancel: () => ({ view: false }) }
  );

  return !!view;
}

export function printNextSteps(projectPath: string, pm: PackageManager = 'npm', installed = false) {
  const nextSteps = [
    `cd ${projectPath}`,
    ...(installed ? [] : [`${pm} install`]),
    `${pm} run storybook  # then open ${STORYBOOK_URL}`,
    'open README.md',
  ];

  console.log(MESSAGES.SUCCESS);
  console.log(`\nNext:\n  ${nextSteps.join('\n  ')}\n`);
}

export async function runCommand(
  command: string,
  args: string[],
  cwd: string,
  description: string
) {
  console.log(`\n⏳ ${description}...`);
  try {
    await execa(command, args, { cwd, stdio: 'inherit' });
  } catch (error) {
    const cmd = [command, ...args].join(' ');
    console.error(`\n❌ Failed to ${description.toLowerCase()}: \`${cmd}\``);
    throw error;
  }
}
