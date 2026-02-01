# CLI Documentation

## Quick Start

The fastest way to use `ds-creator` is with `npx`. This allows you to run the tool from any directory without installing it as a dependency in your project or globally.

### Running the Command

```bash
# Run and be prompted for a name
npx ds-creator

# Run with a specific name
npx ds-creator my-design-system
```

> **Important:** `npx` will download the latest version of `ds-creator` and its dependencies to a temporary cache. It does not "install" it into your current project's `package.json`.

### Install Globally

```bash
npm install -g ds-creator
ds-creator my-design-system
```

### Options

- `[project-name]`: Output directory name.
- `--force`: Overwrite an existing directory.
- `-h, --help`: Show help info.

## Output Location

The CLI creates the new design system in your current working directory.

## Public Access

The `ds-creator` package is published to the public npm registry. You do not need any special authentication or registry configuration to run the tool via `npx`.

## Template Sources

By default, the CLI uses the bundled `tharaday` template. This means it works offline and without needing to authenticate with private registries for basic usage.

You can override the source using environment variables:

- `DS_TEMPLATE_PACKAGE`: Use a different installed template package. (Default: `tharaday`)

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
