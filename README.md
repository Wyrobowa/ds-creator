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
- `npm run ds-storybook`: Run Storybook within the design system directory for testing component changes.

### Quality Checks

This project uses **Husky**, **lint-staged**, and **commitlint** to ensure code quality:

- **Pre-commit Hook**: Automatically runs `lint-staged` (Prettier and ESLint) and `npm test` before every commit.
- **Commit Message Hook**: Ensures all commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (required for automated versioning).

When running the CLI from this repo root, generated projects are created in `output/`.

### 🚀 CI Workflow

Runs on every push and pull request to `main` or `master`. It performs:

- Dependency installation
- Linting (root and design system)
- Building (root and design system)
- Testing (root)

## 📦 GitHub Actions & Automated Releases

This project uses **Continuous Delivery**. When you merge code into the `main` branch, GitHub Actions automatically handles the release process.

### Automated Workflow

1.  **Develop**: Work on a separate branch (e.g., `dev` or a feature branch).
2.  **Commit**: Use [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat:`, `fix:`).
3.  **Merge**: Create a Pull Request and merge it into `main`.
4.  **Automatic Release**:
    - GitHub Actions detects the changes.
    - It runs `standard-version` to bump the version and update the `CHANGELOG.md`.
    - It creates a new Git tag and a GitHub Release.
    - It publishes the updated package(s) to GitHub Packages.

### Manual Releases (for emergency or specific versions)

While the process is automated, you can still trigger releases manually if needed:

#### Release CLI

```bash
npm run release:cli
git push --follow-tags
```

#### Release Design System

```bash
npm run release:ds
git push --follow-tags
```

#### Synchronized Release

```bash
npm run release:all
git push --follow-tags
```

### 🔐 Prerequisites for Automation

To allow GitHub Actions to push version updates back to the repository:

1.  Create a **Personal Access Token (PAT)** with `repo` permissions.
2.  Add it as a Repository Secret named `RELEASE_TOKEN`.
3.  If `RELEASE_TOKEN` is not provided, the workflow will use the default `GITHUB_TOKEN`, but it might not trigger subsequent workflows (like publishing) due to GitHub's recursive action prevention. Using a PAT is recommended for a fully automated flow.

### Using the Template as a Package

You can install the design system directly if it's published:

```bash
npm install @wyrobowa/design-system
```

## 📄 License

MIT
