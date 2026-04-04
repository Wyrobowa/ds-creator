import prompts from 'prompts';

import { DEFAULT_PROJECT_NAME, MESSAGES } from '../consts.js';
import * as path from 'node:path';

function validateProjectName(value: string): true | string {
  const trimmed = value?.trim();
  if (!trimmed) {
    return 'Name is required';
  }
  if (trimmed === '.' || trimmed === '..') {
    return 'Name cannot be "." or ".."';
  }
  if (path.isAbsolute(trimmed)) {
    return 'Name cannot be an absolute path';
  }
  return true;
}

export async function promptProjectName(message?: string) {
  const res = await prompts(
    {
      type: 'text',
      name: 'projectName',
      message: message ?? MESSAGES.PROJECT_NAME_PROMPT,
      initial: DEFAULT_PROJECT_NAME,
      validate: validateProjectName,
    },
    { onCancel: () => null }
  );

  if (!res) {
    return null;
  }

  return (res.projectName as string | undefined)?.trim() || DEFAULT_PROJECT_NAME;
}
