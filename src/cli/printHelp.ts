import { DEFAULT_PROJECT_NAME } from '../consts.js';

export function printHelp() {
  console.log(`
    Usage:
      npx ds-creator [project-name] [options]

    Options:
      --force                Overwrite existing directory
      -h, --help             Show help
    
    Environment:
      DS_TEMPLATE_PACKAGE    Template package to use (default: @wyrobowa/thales)
      DS_TEMPLATE_DIR        Local template directory (overrides package)

    Examples:
      npx ds-creator
      npx ds-creator my-ds
      npx ds-creator ${DEFAULT_PROJECT_NAME} --force
  `);
}
