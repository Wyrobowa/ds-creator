export const DEFAULT_PROJECT_NAME = 'my-design-system';
export const STORYBOOK_URL = 'http://localhost:6006';

export const MESSAGES = {
  CANCELLED: '\nCancelled.',
  SUCCESS: '\n✅ Done! \n Your design system is ready.',
  INSTALLING: 'Installing dependencies',
  GIT_COMMITTED: '🗂️  Created a git repository with a first commit.',
  GIT_NOT_COMMITTED:
    '⚠️  Created a git repository, but the first commit failed (is git user.name/user.email set?). Commit when ready.',
  INSTALL_FAILED: (cmd: string) =>
    `⚠️  Installing dependencies failed. Run \`${cmd}\` in the project folder to try again.`,
  STARTING_STORYBOOK: 'Starting Storybook',
  STORYBOOK_PROMPT:
    'Would you like to see the Storybook documentation of your new design system now?',
  BRAND_PROMPT: 'Brand colour (hex)? Every brand shade is mixed from it.',
  BRAND_INVALID: 'Use a hex colour such as #e11d48',
  UNIT_PROMPT: 'Which CSS unit should the generated design tokens use?',
  RENAME_PROMPT:
    'That directory already exists. What would you like to name your design system instead?',
  PROJECT_NAME_PROMPT: 'How would you like your design system to be named?',
  DIR_EXISTS_ERROR: (name: string) =>
    `❌ Target directory already exists: ${name}. Use --force to overwrite.`,
  OVERWRITE_CONFIRM: (name: string) => `Directory "${name}" already exists. Overwrite?`,
  ERROR_PREFIX: '\n❌ Error:',
};
