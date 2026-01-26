# Design System

Welcome to your new Design System! This project was generated to help you build and maintain a consistent UI library.

## Quick Start

```bash
npm install
npm run storybook
```

Storybook is available at http://localhost:6006.

## Use in an app

Import the styles once at your app root and use the components.

```tsx
import '@your-scope/your-ds/styles.css';

import { Button } from '@your-scope/your-ds';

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
- `src/styles/` - Global styles and design tokens:
  - `tokens.css` - Core design tokens (colors, spacing, etc.)
  - `semantic.css` - Semantic tokens mapping tokens to usage
  - `themes/` - Light and dark theme definitions
- `.storybook/` - Storybook configuration

## Styling

The design system uses CSS Modules and CSS Variables for styling.

## Available Scripts

- `npm run dev` - Run Vite in development mode
- `npm run build` - Build the design system for production (outputs to `dist/`)
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build static Storybook site
- `npm run lint` - Run ESLint
- `npm run format:fix` - Format code with Prettier
