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
- **AI Code Review**: Integrated ChatGPT-based code reviews for Pull Requests using `magnificode-ltd/chatgpt-code-reviewer`.

When running the CLI from this repo root, generated projects are created in `output/`.

### 🚀 Unified Workflow

The project uses a single **Main Workflow** that handles both verification and releases. It is robust against `git commit --amend` and force-pushes, automatically bumping to the next available version if a tag conflict is detected.

- **On Pull Requests**: Only the `verify` job runs to ensure the code is safe to merge.
- **On Push to `main`**:
  1. The `verify` job runs first.
  2. If it passes, the `release` job automatically handles versioning and tagging (Stable release).
- **On Push to `dev`**:
  1. The `verify` job runs.
  2. If it passes, it automatically triggers an **ALPHA** pre-release (e.g., `0.1.2-alpha.0`).
- **On Tag Creation**: Specific release workflows build and publish the packages to GitHub Packages.

## 📦 GitHub Actions & Automated Releases

This project uses a unified **Continuous Delivery** workflow.

### Automated Workflow

1.  **Verify**: On every push and Pull Request, the **`verify`** job runs:
    - Installs dependencies (root and design system).
    - Lints and builds both the CLI and the template.
    - Runs all tests.
2.  **Release**: Only when code is merged into the `main` branch **and** the `verify` job passes:
    - GitHub Actions detects whether the changes were in the CLI, the Design System, or both.
    - It runs `standard-version` to bump the version and update the `CHANGELOG.md`.
    - It creates a new Git tag and a GitHub Release.
    - It pushes the tag back to the repository, which triggers the publishing workflows.
3.  **Publish**: When a new tag is pushed:
    - The `Release CLI` or `Release Design System` workflow triggers.
    - It builds the package and publishes it to GitHub Packages.

### Manual Releases (for overrides or pre-releases)

While the process is automated on `main`, you can still run releases manually to specify a version bump (e.g., `major`) or create pre-releases (alpha/beta):

#### Release CLI

```bash
# Standard patch/minor/major
npm run release:cli
git push --follow-tags

# Pre-release (alpha/beta)
npm run release:cli -- --prerelease alpha
git push --follow-tags
```

#### Release Design System

```bash
# Standard patch/minor/major
npm run release:ds
git push --follow-tags

# Pre-release (alpha/beta)
npm run release:ds -- --prerelease beta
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

### 🤖 AI Code Review Setup

To enable automated AI code reviews for your Pull Requests:

1.  **OpenAI API Key**: Obtain an API key from [platform.openai.com](https://platform.openai.com/).
2.  **GitHub Secret**: Add the key as a Repository Secret named `OPENAI_API_KEY` (Settings > Secrets and variables > Actions).
3.  **Automatic Operation**: Once the secret is added, the **AI Code Review** workflow will automatically post comments on new or updated Pull Requests, suggesting improvements and catching potential issues.

### Using the Template as a Package

You can install the design system directly if it's published:

```bash
npm install @wyrobowa/design-system
```

## 📄 License

MIT
