import { DEFAULT_PROJECT_NAME } from '../consts.js';

export function printHelp() {
  console.log(`
    Usage:
      npx @wyrobowa/ds-creator [project-name] [options]

    Options:
      --force                Overwrite existing directory
      -h, --help             Show help
    
    Environment:
      DS_TEMPLATE_PACKAGE    Template package to use (default: @wyrobowa/thales)

    Examples:
      npx @wyrobowa/ds-creator
      npx @wyrobowa/ds-creator my-ds
      npx @wyrobowa/ds-creator ${DEFAULT_PROJECT_NAME} --force
  `);
}
