import prompts from 'prompts';

import { DEFAULT_PROJECT_NAME, MESSAGES } from '../consts.js';

export async function promptProjectName(message?: string) {
  const res = await prompts(
    {
      type: 'text',
      name: 'projectName',
      message: message ?? MESSAGES.PROJECT_NAME_PROMPT,
      initial: DEFAULT_PROJECT_NAME,
      validate: (value) => (value?.trim() ? true : 'Name is required'),
    },
    { onCancel: () => null }
  );

  if (!res) {
    return null;
  }

  return (res.projectName as string | undefined)?.trim() || DEFAULT_PROJECT_NAME;
}
