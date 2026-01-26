# Design System Creator (ds-creator)

`ds-creator` is a CLI tool designed to scaffold a modern, production-ready Design System in seconds. It provides a pre-configured environment with React, Storybook, CSS Modules, and TypeScript, allowing you to focus on building components instead of setting up tooling.

## 🌟 Features

- **🚀 Instant Scaffolding**: Get a complete design system setup with a single command.
- **🎨 Built-in Design Tokens**: Pre-configured CSS variables for colors, spacing, and typography.
- **🌗 Dark Mode Support**: Out-of-the-box support for light and dark themes.
- **📚 Storybook Integration**: Fully configured Storybook for component documentation and testing.
- **🛠 Modern Tech Stack**: Powered by Vite, TypeScript, and ESLint.
- **📦 Clean Architecture**: Organized project structure that follows best practices.

## 🚀 Quick Start

You can use `ds-creator` directly via `npx` without installation:

```bash
npx ds-creator [project-name]
```

If you don't provide a project name, the CLI will prompt you for one.

### Options

- `[project-name]`: The name of the directory where your design system will be created.
- `--force`: Overwrite the target directory if it already exists.
- `-h, --help`: Show help information.

## 📦 What's Included?

The generated design system comes with:

- **React 19**: The latest React features.
- **Storybook 8+**: Industry-standard component documentation.
- **Vite**: Ultra-fast build tool and dev server.
- **CSS Modules**: Scoped styling for components.
- **Design Tokens**: A robust system of tokens (semantic and core).
- **Example Components**: Pre-built components like `Button`, `Box`, `ProgressBar`, `Avatar`, etc., to get you started.

## 🛠 Development (for ds-creator contributors)

If you want to contribute to `ds-creator` or run it locally for development:

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Scripts

- `npm run dev`: Run the CLI tool locally using `tsx`.
- `npm run build`: Compile the TypeScript source code to `dist/`.
- `npm run start`: Run the compiled CLI tool from `dist/`.
- `npm run lint`: Run ESLint across the project.
- `npm run format:fix`: Format the codebase with Prettier.
- `npm test`: Run the test suite using Vitest.
- `npm run design-system-storybook`: Run Storybook within the design system directory for testing component changes.

When running the CLI from this repo root, generated projects are created in `output/`.

## 📦 GitHub Actions & Package Publishing

This project includes GitHub Actions workflows to automate CI/CD:

### CI Workflow
Runs on every push and pull request to `main` or `master`. It performs:
- Dependency installation
- Linting (root and design system)
- Building (root and design system)
- Testing (root)

### Release Design System Workflow
Allows publishing the design system in the `design-system` folder as an independent package to GitHub Packages.

To publish a new version:
1. Update the version in `design-system/package.json`.
2. Create and push a tag:
   ```bash
   git tag design-system-v0.0.1
   git push origin design-system-v0.0.1
   ```
The workflow will automatically build and publish the package to GitHub Packages under the `@wyrobowa` scope.

### Using the Template as a Package
You can install the default design system directly if it's published:
```bash
npm install @wyrobowa/design-system
```

## 📄 License

MIT
