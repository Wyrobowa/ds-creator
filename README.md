# Design System Creator (ds-creator)

`ds-creator` is a CLI tool for creating a modern, production-ready Design System in seconds.
It scaffolds a new React component library from a starter bundled with the CLI, so you can
focus on building components instead of setting up tooling.

## 🌟 Features

- **Works offline**: The starter ships inside the package; nothing else is downloaded.
- **Design tokens**: Choose rem, em or px for the generated tokens.
- **Fast start**: Creates a ready-to-work project structure in seconds.

## 🚀 Quick Start

You can run `ds-creator` directly from any directory without installing it, using `npx`, or install it globally.

### 1. Run with `npx`

```bash
npx ds-creator my-design-system
```

If you omit the project name, the CLI will prompt you. It will create the project in your current directory.

### 2. Install globally (Optional)

```bash
npm install -g ds-creator
ds-creator my-design-system
```

> **Note:** `npx` will download the package to a temporary folder. It does **not** install it permanently in your project or globally.

### Options

- `[project-name]`: Output directory name (default with `--yes`: `my-design-system`).
- `-y, --yes`: Skip all questions and use the defaults.
- `--unit <rem|em|px>`: CSS unit for the design tokens (default: `rem`).
- `--brand <hex>`: Brand colour, for example `--brand "#e11d48"` (default: `#2360e6`). Every brand shade is mixed from it, and text on brand surfaces switches to white or dark in each theme, whichever reads better.
- `--no-install`: Don't install dependencies. By default they're installed with the package manager that ran ds-creator (`npx`, `pnpm dlx`, `yarn dlx` or `bunx`).
- `--no-git`: Don't create a git repository. By default the project gets one with a first commit, unless it's inside an existing repository.
- `--force`: Overwrite an existing directory.
- `--verbose`: Print detailed scaffolding information.
- `-h, --help`: Show help info.

Requires Node.js 24 or newer.

## 📦 What's Included?

The generated project is a small, working design system you can grow:

- React + TypeScript components, starting with a `Button`
- CSS design tokens with light and dark themes
- Storybook for documenting components
- Vitest + Testing Library for unit tests
- ESLint and Prettier
- A GitHub Actions workflow that runs all of these on every pull request
- A Vite library build that outputs `dist/ds.js` and `dist/ds.css`
- `AGENTS.md` (and a `CLAUDE.md` pointing to it) so AI coding agents follow the same conventions

For an example of where this setup can lead, see [Tharaday](https://github.com/Wyrobowa/tharaday),
a design system with 43 components built on the same stack ([live Storybook](https://wyrobowa.github.io/tharaday/)).

## 📚 Documentation

- CLI usage: [docs/cli.md](docs/cli.md)
- Contributing & local dev: [docs/contributing.md](docs/contributing.md)
- Releases & automation: [docs/releases.md](docs/releases.md)

## 📄 License

[MIT](LICENSE)
