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

## 📦 GitHub Actions & Package Publishing

This project includes GitHub Actions workflows to automate CI/CD:

### CI Workflow

Runs on every push and pull request to `main` or `master`. It performs:

- Dependency installation
- Linting (root and design system)
- Building (root and design system)
- Testing (root)

### Release CLI Workflow

Allows publishing the CLI tool (`ds-creator`) to GitHub Packages.
To publish a new version:

1. Run the release command:

   ```bash
   npm run release:cli
   ```

   By default, this tool uses [Conventional Commits](https://www.conventionalcommits.org/) to automatically determine the next version (patch, minor, or major) based on the commit history since the last release:
   - `fix:` commits trigger a **patch** bump.
   - `feat:` commits trigger a **minor** bump.
   - Commits with `BREAKING CHANGE` or `!` trigger a **major** bump.

   **Manual Override:**
   If you want to force a specific version bump, you can pass arguments to the underlying `standard-version`:

   ```bash
   npm run release:cli -- --release-as major
   # or
   npm run release:cli -- --release-as 1.2.3
   ```

2. Push the changes and the tag:
   ```bash
   git push --follow-tags
   ```

### Release Design System Workflow

Allows publishing the design system template as an independent package to GitHub Packages.
To publish a new version of the template only:

1. Run the design system release command:

   ```bash
   npm run release:ds
   ```

   Like the CLI release, this also uses Conventional Commits, but it only considers changes within the `design-system/` directory.

   **Manual Override:**

   ```bash
   npm run release:ds -- --release-as minor
   ```

2. Push the changes and the tag:
   ```bash
   git push --follow-tags
   ```

### Synchronized Release (Optional)

If you want to release both the CLI and the template with the same version:

```bash
npm run release:all
```

This will bump versions in both `package.json` and `design-system/package.json` and create a single `v*` tag.
The workflow will automatically build and publish the package to GitHub Packages under the `@wyrobowa` scope.

### 🔐 Prerequisites for Publishing

To ensure the GitHub Actions can publish to GitHub Packages:

- The repository must be hosted on GitHub.
- The `publishConfig` and `repository` fields in `package.json` must be correct (they have been pre-configured).
- The `GITHUB_TOKEN` (automatically provided by GitHub Actions) must have `packages: write` permissions, which is already configured in the workflow files.

### Using the Template as a Package

You can install the design system directly if it's published:

```bash
npm install @wyrobowa/design-system
```

## 📄 License

MIT
