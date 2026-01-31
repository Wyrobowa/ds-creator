# Releases

## Workflow

The project uses a single **Main Workflow** that handles verification for the CLI.

- **On Pull Requests**: Only the `verify` job runs to ensure the code is safe to merge.
- **On Push to `main`**: The `verify` job runs. Releases are handled manually from the terminal.
- **On tag `v*`**: The `release` workflow runs to create a GitHub Release.

## Releases (manual)

1.  **Verify**: Run checks locally as needed.
2.  **Release**: Run locally when you want to ship:
    - It runs `standard-version` to bump the version and update the `CHANGELOG.md`.
    - It creates a new Git tag.
    - You push the tag, then GitHub Actions creates a GitHub Release.
3.  **Publish to npm**: Publish the package to the public npm registry:
    - Ensure you're logged in: `npm login`
    - `npm publish --access public --registry https://registry.npmjs.org`

### Manual Releases (for overrides or pre-releases)

Use these to specify a version bump (e.g., `major`) or create pre-releases (alpha/beta):

#### Release

```bash
# Standard patch/minor/major
npm run release
git push --follow-tags
npm publish --access public --registry https://registry.npmjs.org

# Pre-release (alpha/beta)
npm run release -- --prerelease alpha
git push --follow-tags
npm publish --access public --tag alpha --registry https://registry.npmjs.org
```
