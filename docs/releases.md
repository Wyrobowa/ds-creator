# Releases

## Workflow

The project uses a single **Main Workflow** that handles verification for the CLI.

- **On Pull Requests**: Only the `verify` job runs to ensure the code is safe to merge.
- **On Push to `main`**: The `verify` job runs. Releases are handled manually from the terminal.
- **On tag `v*`**: The `release` workflow runs to create a GitHub Release.

## Releases (manual)

1.  **Verify**: Run checks locally as needed.
2.  **Release & Tag**: Run locally when you want to ship:
    - It runs `standard-version` to bump the version and update the `CHANGELOG.md`.
    - It creates a new Git tag.
    - **Push the tag**: Once pushed, GitHub Actions automatically handles the rest.
3.  **Automatic Release**:
    - The `release` workflow triggers on `v*` tags.
    - It creates a GitHub Release with generated release notes.
    - It automatically publishes the package to the public npm registry.

### Manual Releases (for overrides or pre-releases)

Use these to specify a version bump (e.g., `major`) or create pre-releases (alpha/beta):

#### Release

```bash
# Standard patch/minor/major
npm run release
git push --follow-tags

# Pre-release (alpha/beta)
npm run release -- --prerelease alpha
git push --follow-tags
```
