# Releases

## Workflow

The project uses a single **Main Workflow** that handles verification for the CLI.

- **On Pull Requests**: Only the `verify` job runs to ensure the code is safe to merge.
- **On Push to `main`**: The `verify` job runs. Releases are handled manually from the terminal.
- **On tag `v*`**: The `release` workflow runs to create a GitHub Release.

## Releases (manual)

1.  **Verify**: Run checks locally as needed.
2.  **Release & Tag**: Run locally when you want to ship:
    - It runs lint, build, and tests, then calls `standard-version` to bump the version and update `CHANGELOG.md`.
    - It creates a new Git tag and pushes it automatically.
3.  **Automatic Release**:
    - The `release` workflow triggers on `v*` tags.
    - It publishes the package to the public npm registry.
    - Only after a successful publish does it create a GitHub Release with generated release notes, so a failed publish never leaves a release behind.

### Release scripts

```bash
# Patch release (0.0.x) — same as npm run release
npm run release:patch

# Minor release (0.x.0)
npm run release:minor

# Major release (x.0.0)
npm run release:major

# Pre-releases
npm run release:alpha
npm run release:beta
```

Each script runs lint + build + tests before bumping the version and pushing the tag.
