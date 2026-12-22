# Contributing

## Prerequisites

- Node.js (v24 or higher)
- npm

## Installation

```bash
npm install
```

## Scripts

- `npm run dev`: Run the CLI tool locally using `tsx`.
- `npm run build`: Compile the TypeScript source code to `dist/`.
- `npm run start`: Run the compiled CLI tool from `dist/`.
- `npm run lint`: Run ESLint across the project.
- `npm run format:fix`: Format the codebase with Prettier.
- `npm test`: Run the test suite using Vitest.

## Template Development

The starter that every generated project is copied from lives in `template/`. Edit it directly.
It is a standalone project with its own `package.json`, ESLint and Prettier config; this repo's
lint and format checks skip it.

The `dsCreator.include` list in `template/package.json` decides which paths are copied into a
generated project. A new top-level file in `template/` must be added there, or it is left out.

CI scaffolds a project from the starter and runs its install, lint, format check, tests, build
and Storybook build (the `starter` job in `.github/workflows/main.yml`). To do the same locally:

```bash
npm run build
cd "$(mktemp -d)" && node /path/to/ds-creator/dist/index.js my-ds < /dev/null
cd my-ds && npm install && npm run lint && npm run format && npm test && npm run build
```

## Quality Checks

This project uses **Husky**, **lint-staged**, and **commitlint** to ensure code quality:

- **Pre-commit Hook**: Automatically runs `lint-staged` (Prettier and ESLint) and `npm test` before every commit.
- **Commit Message Hook**: Ensures all commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (required for automated versioning).
