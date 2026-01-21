# Design System

Welcome to your new Design System! This project was generated to help you build and maintain a consistent UI library.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Run Storybook to see your components in action:

```bash
npm run storybook
```

Storybook will be available at [http://localhost:6006](http://localhost:6006).

## 📦 Project Structure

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

## 🎨 Styling

The design system uses CSS Modules and CSS Variables for styling. 

### Design Tokens

Tokens are defined in `src/styles/tokens.css`. We use a scale for spacing, colors, and typography.

### Themes

We support light and dark modes out of the box. Themes are defined in `src/styles/themes/`.

## 🛠 Available Scripts

- `npm run dev` - Run Vite in development mode
- `npm run build` - Build the design system for production (outputs to `dist/`)
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build static Storybook site
- `npm run lint` - Run ESLint
- `npm run format:fix` - Format code with Prettier

## 📚 Adding New Components

To add a new component, create a new folder in `src/components/` following the existing pattern. Make sure to:
1. Define types in `.types.ts`
2. Implement logic in `.tsx`
3. Add styles in `.module.css`
4. Create stories in `.stories.tsx` to document usage and variations.
