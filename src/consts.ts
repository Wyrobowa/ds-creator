export const DEFAULT_PROJECT_NAME = 'my-design-system';
export const DEFAULT_TEMPLATE_PACKAGE = '@wyrobowa/thales';
export const TEMPLATE_PACKAGE_ENV = 'DS_TEMPLATE_PACKAGE';
export const TEMPLATE_DIR_ENV = 'DS_TEMPLATE_DIR';
export const STORYBOOK_URL = 'http://localhost:6006';

export const MESSAGES = {
  CANCELLED: '\nCancelled.',
  SUCCESS: '\n✅ Done! \n You can find your design system in the "output" directory.',
  INSTALLING: 'Installing dependencies',
  STARTING_STORYBOOK: 'Starting Storybook',
  STORYBOOK_PROMPT:
    'Would you like to see the Storybook documentation of your new design system now?',
  UNIT_PROMPT: 'Which CSS unit should the generated design tokens use?',
  RENAME_PROMPT:
    'That directory already exists. What would you like to name your design system instead?',
  PROJECT_NAME_PROMPT: 'How would you like your design system to be named?',
  DIR_EXISTS_ERROR: (name: string) =>
    `❌ Target directory already exists: ${name}. Use --force to overwrite.`,
  OVERWRITE_CONFIRM: (name: string) => `Directory "${name}" already exists. Overwrite?`,
  ERROR_PREFIX: '\n❌ Error:',
};
