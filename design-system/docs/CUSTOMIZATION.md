# Customization Guide

This design system is intentionally small. Most changes happen in tokens, themes, and components.

## Where to customize

- `src/styles/tokens.css` for core scales (colors, spacing, typography)
- `src/styles/semantic.css` for semantic tokens (intent, text, surface)
- `src/styles/themes/` for light and dark theme values
- `src/components/` for component APIs and styles

## Add a new component

1) Create a folder under `src/components/YourComponent/`
2) Add `YourComponent.tsx`, `YourComponent.module.css`, and `YourComponent.types.ts`
3) Add `YourComponent.stories.tsx` for docs and usage
4) Export the component and types from `src/index.ts`

## Update global styles

`src/styles/ds.css` stitches together tokens, themes, and resets. If you add new token files or themes, import them here.

## Consumers and theming

Components read CSS variables, so consumers can override them in their app shell or via data attributes.

Example:

```css
:root {
  --color-brand-500: #0057ff;
}

[data-theme='dark'] {
  --color-surface-100: #0b0d12;
}
```
