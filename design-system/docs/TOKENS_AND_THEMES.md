# Tokens and Themes

This design system is built on CSS variables.

## Core tokens

Edit `src/styles/tokens.css` to adjust the base scales:

- Color palette
- Spacing
- Typography
- Radii
- Shadows

## Semantic tokens

Edit `src/styles/semantic.css` to map the base scales to semantic usage:

- Surface/background levels
- Text and icon colors
- Border and focus rings
- Intent (success, warning, danger)

## Themes

Theme values live in `src/styles/themes/`:

- `light.css`
- `dark.css`

You can add more themes and swap them by setting a `data-theme` attribute.

```html
<body data-theme="dark">
```

## How styles are assembled

`src/styles/ds.css` imports tokens, semantic mappings, and themes. That file is the one exported as `styles.css` by the package.
