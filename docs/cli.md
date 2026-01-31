# CLI Documentation

## Quick Start

Run with `npx` (no install needed):

```bash
npx ds-creator my-design-system
```

If you omit the project name, the CLI will prompt you. It will create the project in your current directory.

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
