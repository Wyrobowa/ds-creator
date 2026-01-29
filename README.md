# Design System Creator (ds-creator)

`ds-creator` is a CLI tool for creating a modern, production-ready Design System in seconds.
It scaffolds a new project from a template package (default: `@wyrobowa/thales`) or a local template
directory, so you can focus on building components instead of setting up tooling.

## 🌟 Features

- **Template-driven**: Uses a published package or local folder as the scaffold source.
- **Design tokens**: Can apply unit conversions (rem/em/px) to generated tokens.
- **Fast start**: Creates a ready-to-work project structure in seconds.

## 🚀 Quick Start

Run with `npx` (no install needed):

```bash
npx ds-creator my-design-system
```

If you omit the project name, the CLI will prompt you.

### Options

- `[project-name]`: Output directory name.
- `--force`: Overwrite an existing directory.
- `-h, --help`: Show help info.

## 📦 What's Included?

The generated design system matches whatever your template provides (components, tooling,
tokens, docs, etc.).

## 🔧 Template Sources

By default, `ds-creator` uses the `@wyrobowa/thales` package as the template.

You can override this with:

- `DS_TEMPLATE_PACKAGE`: Use a different installed template package.
- `DS_TEMPLATE_DIR`: Use a local template directory.

Make sure the template package is installed in the environment where you run the CLI
(e.g., `npm install @wyrobowa/thales`).

Template packages can define an allowlist in `package.json`:

```json
{
  "dsCreator": {
    "include": ["package.json", "src", ".storybook"]
  }
}
```

When `include` is provided, only those paths are copied into the generated project.

## 📚 Documentation

- CLI usage: `docs/cli.md`
- Contributing & local dev: `docs/contributing.md`
- Releases & automation: `docs/releases.md`

## 📄 License

MIT
