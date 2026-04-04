import { DEFAULT_PROJECT_NAME } from '../consts.js';

export function printHelp() {
  console.log(`
    Usage:
      npx ds-creator [project-name] [options]

    Options:
      --force                Overwrite existing directory without prompting
      --verbose              Print detailed scaffolding information
      -h, --help             Show this help message

    Examples:
      npx ds-creator
      npx ds-creator my-ds
      npx ds-creator ${DEFAULT_PROJECT_NAME} --force

    Token units:
      During setup you will be prompted to choose the CSS unit for design tokens:
        rem  (default — accessible, scales with user font-size preference)
        em   (component-local scaling)
        px   (pixel-locked, ignores user font-size preference)

    Template customisation:
      ds-creator reads a "dsCreator" key from the template's package.json:

        {
          "dsCreator": {
            "include": ["src", "package.json", ".storybook"],
            "themes":  ["light", "dark", "retro"]
          }
        }

        include  — allowlist of files/dirs to copy (copies everything when omitted)
        themes   — theme names to keep in src/styles/themes/ (defaults to light + dark)
  `);
}
