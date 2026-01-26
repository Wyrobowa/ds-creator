# Getting Started

This design system is a standalone React package built with Vite, Storybook, CSS Modules, and CSS variables.

## Prerequisites

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run Storybook

```bash
npm run storybook
```

Open http://localhost:6006 to explore components and tokens.

## Run the dev preview

```bash
npm run dev
```

## Build the package

```bash
npm run build
```

The build output is in `dist/`.

## Use the package in an app

If this package is published, install it and import styles once at the app root.

```tsx
import '@your-scope/your-ds/styles.css';

import { Button } from '@your-scope/your-ds';

export function Example() {
  return <Button>Click me</Button>;
}
```
