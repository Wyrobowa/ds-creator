# Releases

## Workflow

The project uses a single **Main Workflow** that handles verification and releases for the CLI.

- **On Pull Requests**: Only the `verify` job runs to ensure the code is safe to merge.
- **On Push to `main`**:
  1. The `verify` job runs first.
  2. If it passes, the `release` job handles versioning and tagging (Stable release).
- **On Push to `dev`**:
  1. The `verify` job runs.
  2. If it passes, it triggers an **ALPHA** pre-release (e.g., `0.1.2-alpha.0`).
- **On Tag Creation**: The Release workflow publishes the CLI package to GitHub Packages.

## GitHub Actions & Automated Releases

This project uses a unified **Continuous Delivery** workflow.

### Automated Workflow

1.  **Verify**: On every push and Pull Request, the **`verify`** job runs:
    - Installs dependencies.
    - Lints and builds the CLI.
    - Runs all tests.
2.  **Release**: Only when code is merged into the `main` branch **and** the `verify` job passes:
    - It runs `standard-version` to bump the version and update the `CHANGELOG.md`.
    - It creates a new Git tag and a GitHub Release.
    - It pushes the tag back to the repository, which triggers the publishing workflow.
3.  **Publish**: When a new tag is pushed:
    - The `Release CLI` workflow triggers.
    - It builds the package and publishes it to GitHub Packages.

### Manual Releases (for overrides or pre-releases)

While the process is automated on `main`, you can still run releases manually to specify a version bump (e.g., `major`) or create pre-releases (alpha/beta):

#### Release

```bash
# Standard patch/minor/major
npm run release
git push --follow-tags

# Pre-release (alpha/beta)
npm run release -- --prerelease alpha
git push --follow-tags
```

## Prerequisites for Automation

To allow GitHub Actions to push version updates back to the repository:

1.  Create a **Personal Access Token (PAT)** with `repo` permissions.
2.  Add it as a Repository Secret named `RELEASE_TOKEN`.
3.  If `RELEASE_TOKEN` is not provided, the workflow will use the default `GITHUB_TOKEN`, but it might not trigger subsequent workflows (like publishing) due to GitHub's recursive action prevention. Using a PAT is recommended for a fully automated flow.
