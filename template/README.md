# Design System

Welcome to your new design system! This project is ready to build components, tokens, and themes with
Storybook and modern tooling out of the box.

## Quick Start

```bash
npm install
npm run storybook
```

Storybook runs at http://localhost:6006.

## Available Scripts

- `npm run storybook` - Start Storybook
- `npm test` - Run unit tests
- `npm run build` - Type-check and build the library into `dist/`
- `npm run build-storybook` - Build static Storybook site
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Check formatting with Prettier
- `npm run format:fix` - Format code with Prettier

## Project Structure

- `src/components/` - React components and stories
- `src/styles/` - Global styles, tokens, and themes
- `.storybook/` - Storybook configuration
- `.github/workflows/checks.yml` - Checks that run on GitHub

## Checks on GitHub

Every pull request and every push to `main` or `master` runs lint, format, tests, the build and the
Storybook build. The checks use npm. If you use another package manager, change the commands in
`.github/workflows/checks.yml` so they install the versions from your own lock file.

## Conventions

[AGENTS.md](AGENTS.md) describes how components, tokens, tests and stories are put together.
AI coding agents read it automatically (`CLAUDE.md` points Claude Code to the same file), so new
components follow the same pattern as `Button`.
