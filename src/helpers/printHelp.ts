export function printHelp() {
  console.log(`
    Usage:
      npx ds-creator <project-name>
      npx ds-creator -p <project-name>
      npx ds-creator --project <project-name>
    
    Options:
      -p, --project <name>   Project name
      --force                Overwrite existing directory
      -h, --help             Show help
    
    Examples:
      npx ds-creator my-ds
      npx ds-creator -p my-ds --force
  `);
}
