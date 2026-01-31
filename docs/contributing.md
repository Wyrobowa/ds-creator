# Contributing

## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation

```bash
npm install
```

Note: `@wyrobowa/thales` is only required if you want to bundle the default template from GitHub Packages. This repo includes a `.npmrc` that maps the `@wyrobowa` scope to GitHub Packages, so you'll need a valid GitHub Packages token to install it.

## Scripts

- `npm run dev`: Run the CLI tool locally using `tsx`. **Note: You must run `npm run bundle-template` at least once before running this.**
- `npm run bundle-template`: Bundles a template into the local `template/` directory. It uses the source specified in `DS_TEMPLATE_PACKAGE` (package name).
- `npm run build`: Bundles the template and compiles the TypeScript source code to `dist/`.
- `npm run start`: Run the compiled CLI tool from `dist/`.
- `npm run lint`: Run ESLint across the project.
- `npm run format:fix`: Format the codebase with Prettier.
- `npm test`: Run the test suite using Vitest.

## Template Development

By default, the project uses the template bundled in the `template/` directory.

### Refreshing the Template

To ensure your local `template/` directory is up to date:

1. Ensure a template source is available by installing `@wyrobowa/thales` manually: `npm install @wyrobowa/thales --no-save`.
2. Run `npm run bundle-template`.
3. Run `npm run dev -- your-project-name`.

### Manual Override

You can also point the CLI at any template source using an environment variable without bundling:

```bash
DS_TEMPLATE_PACKAGE=@some/other-package npm run dev
```

## Quality Checks

This project uses **Husky**, **lint-staged**, and **commitlint** to ensure code quality:

- **Pre-commit Hook**: Automatically runs `lint-staged` (Prettier and ESLint) and `npm test` before every commit.
- **Commit Message Hook**: Ensures all commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (required for automated versioning).
