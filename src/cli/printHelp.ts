import { DEFAULT_PROJECT_NAME } from '../consts.js';

export function printHelp() {
  console.log(`
    Usage:
      npx ds-creator [project-name] [options]

    Options:
      -y, --yes              Skip all questions and use the defaults
      --unit <rem|em|px>     CSS unit for design tokens (default: rem)
      --brand <hex>          Brand colour, e.g. #e11d48 (default: #2360e6)
      --no-install           Don't install dependencies after creating the project
      --no-git               Don't create a git repository and first commit
      --force                Overwrite existing directory without prompting
      --verbose              Print detailed scaffolding information
      -h, --help             Show this help message

    Dependencies are installed with the package manager that started ds-creator
    (npx, pnpm dlx, yarn dlx or bunx).

    Examples:
      npx ds-creator
      npx ds-creator my-ds
      npx ds-creator my-ds --yes --unit px --brand "#e11d48"
      npx ds-creator ${DEFAULT_PROJECT_NAME} --force

    Token units:
      Unless you pass --unit or --yes, you will be asked which CSS unit the tokens use:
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
