# CLI Documentation

## Quick Start

The fastest way to use `ds-creator` is with `npx`. This allows you to run the tool from any directory without installing it as a dependency in your project or globally.

### 📋 Prerequisites for `npx`

Since this package is hosted on **GitHub Packages**, you must tell `npm` how to authenticate. Create or update your `~/.npmrc` (global) or `.npmrc` (project-local) with:

```text
@wyrobowa:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

Replace `YOUR_GITHUB_PAT` with a [Personal Access Token](https://github.com/settings/tokens) that has `read:packages` scope.

### Running the Command

```bash
# Run and be prompted for a name
npx @wyrobowa/ds-creator

# Run with a specific name
npx @wyrobowa/ds-creator my-design-system
```

> **Important:** `npx` will download the latest version of `@wyrobowa/ds-creator` and its dependencies to a temporary cache. It does not "install" it into your current project's `package.json`.

### Options

- `[project-name]`: Output directory name.
- `--force`: Overwrite an existing directory.
- `-h, --help`: Show help info.

## Output Location

By default, the CLI creates the new design system in your current working directory.

## Template Sources

By default, the CLI uses the bundled `@wyrobowa/thales` template. This means it works offline and without needing to authenticate with private registries for basic usage.

You can override the source using environment variables:

- `DS_TEMPLATE_PACKAGE`: Use a different installed template package.

## Template Allowlist

Template packages can define an allowlist in their `package.json`:

```json
{
  "dsCreator": {
    "include": ["package.json", "src", ".storybook"]
  }
}
```

When `include` is present, only those paths are copied into the generated project.
