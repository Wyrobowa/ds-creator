# CLI Documentation

## Quick Start

Run with `npx` (no install needed):

```bash
npx ds-creator my-design-system
```

If you omit the project name, the CLI will prompt you.

### Options

- `[project-name]`: Output directory name.
- `--force`: Overwrite an existing directory.
- `-h, --help`: Show help info.

## Output Location

When running the CLI from this repo root, generated projects are created in `output/`.

## Template Sources

By default, the CLI uses the `@wyrobowa/thales` template package. You can override the source:

- `DS_TEMPLATE_PACKAGE`: Use a different installed template package.
- `DS_TEMPLATE_DIR`: Use a local template directory (absolute path recommended).

`DS_TEMPLATE_DIR` takes precedence over `DS_TEMPLATE_PACKAGE` if both are set.

Make sure the template package is installed in the environment where you run the CLI
(e.g., `npm install @wyrobowa/thales`).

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
