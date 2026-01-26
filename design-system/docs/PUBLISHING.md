# Publishing

This package is set up to publish a compiled build from `dist/`.

## Build

```bash
npm run build
```

## Publish

Update `package.json` name, version, and registry settings to match your target registry.

```json
{
  "name": "@your-scope/your-ds",
  "version": "0.1.0"
}
```

Then publish:

```bash
npm publish
```

## Using a local package in another repo

From a consuming app, point to the local path:

```json
{
  "dependencies": {
    "@your-scope/your-ds": "file:../path-to-your-ds"
  }
}
```

Rebuild the design system after changes so the consumer picks up new output.
