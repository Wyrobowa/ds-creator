# Contributing

## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation

```bash
npm install
```

If you rely on GitHub Packages for `@wyrobowa` scope, set `NODE_AUTH_TOKEN` before installing.

## Scripts

- `npm run dev`: Run the CLI tool locally using `tsx`.
- `npm run build`: Compile the TypeScript source code to `dist/`.
- `npm run start`: Run the compiled CLI tool from `dist/`.
- `npm run lint`: Run ESLint across the project.
- `npm run format:fix`: Format the codebase with Prettier.
- `npm test`: Run the test suite using Vitest.

## Template Development

For local template testing, point the CLI at a template directory:

```bash
DS_TEMPLATE_DIR=/absolute/path/to/template npm run dev
```

## Quality Checks

This project uses **Husky**, **lint-staged**, and **commitlint** to ensure code quality:

- **Pre-commit Hook**: Automatically runs `lint-staged` (Prettier and ESLint) and `npm test` before every commit.
- **Commit Message Hook**: Ensures all commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (required for automated versioning).
