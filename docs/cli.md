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

- `[project-name]`: Output directory name (default with `--yes`: `my-design-system`).
- `-y, --yes`: Skip all questions and use the defaults.
- `--unit <rem|em|px>`: CSS unit for the design tokens (default: `rem`).
- `--brand <hex>`: Brand colour, for example `--brand "#e11d48"` (default: `#2360e6`). Every brand shade is mixed from it, and text on brand surfaces switches to white or dark in each theme, whichever reads better.
- `--no-install`: Don't install dependencies. By default they're installed with the package manager that ran ds-creator (`npx`, `pnpm dlx`, `yarn dlx` or `bunx`).
- `--no-git`: Don't create a git repository. By default the project gets one with a first commit, unless it's inside an existing repository.
- `--force`: Overwrite an existing directory.
- `--verbose`: Print detailed scaffolding information.
- `-h, --help`: Show help info.

## Saved defaults

Put a `.ds-creator.json` in the folder you run the CLI from to skip questions you always answer
the same way. Flags still win over it.

```json
{ "unit": "px", "brand": "#e11d48", "force": false }
```

## Output Location

The CLI creates the new design system in your current working directory.

## Public Access

The `ds-creator` package is published to the public npm registry. You do not need any special authentication or registry configuration to run the tool via `npx`.

## Template Source

The CLI always uses the starter bundled in the package (the `template/` directory of this repo),
so it works offline and needs no registry access. Custom templates are not supported.
