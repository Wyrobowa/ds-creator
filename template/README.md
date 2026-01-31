# Thales Design System

Welcome to the Thales design system! This project was created to help you build and maintain a consistent UI library.

## Quick Start

```bash
npm install
npm run storybook
```

Storybook is available at http://localhost:6006.

## Use in an app

Import the styles once at your app root and use the components.

```tsx
import '@wyrobowa/thales/styles.css';

import { Button } from '@wyrobowa/thales';

export function Example() {
  return <Button>Click me</Button>;
}
```

## Docs

- `docs/GETTING_STARTED.md` for setup and dev workflows
- `docs/CUSTOMIZATION.md` for components, tokens, and theming
- `docs/TOKENS_AND_THEMES.md` for token structure and theme mapping
- `docs/PUBLISHING.md` for build and release

## Project Structure

- `src/components/` - Your React components. Each component has its own folder with:
  - `.tsx` - Implementation
  - `.module.css` - Scoped styles
  - `.stories.tsx` - Storybook stories
  - `.types.ts` - TypeScript definitions
- `src/layouts/` - App-level layout components (shells, page scaffolding)
- `src/styles/` - Global styles and design tokens:
  - `tokens.css` - Core design tokens (colors, spacing, etc.)
  - `semantic.css` - Semantic tokens mapping tokens to usage
  - `themes/` - Light and dark theme definitions
- `.storybook/` - Storybook configuration

## Styling

The Thales design system uses CSS Modules and CSS Variables for styling.

## Available Scripts

- `npm run build` - Build the Thales design system for production (outputs to `dist/`)
- `npm run build-storybook` - Build static Storybook site
- `npm run storybook` - Start Storybook
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Check formatting with Prettier
- `npm run format:fix` - Format code with Prettier
- `npm run release` - Bump version, update changelog, and tag a release
- `npm run release:alpha` - Create an alpha prerelease tag
- `npm run release:beta` - Create a beta prerelease tag
- `npm run release:patch` - Release a patch version
- `npm run release:minor` - Release a minor version
- `npm run release:major` - Release a major version
