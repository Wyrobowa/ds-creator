# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [Unreleased]

### Features

- Replace tharaday-based template with minimal generic design system starter — single Button reference component, generic token system (neutral + brand/semantic palettes, spacing, typography), light/dark themes ([57bdbb5](https://github.com/wyrobowa/ds-creator/commit/57bdbb5))

### Bug Fixes

- Fix TypeScript errors in template: consolidate to single `tsconfig.json` covering src, .storybook, vite.config.ts, vitest.config.ts ([a98fd00](https://github.com/wyrobowa/ds-creator/commit/a98fd00))
- Strip release-it metadata from scaffolded project `package.json` ([dcf955e](https://github.com/wyrobowa/ds-creator/commit/dcf955e))
- Override handlebars to resolve moderate vulnerability; exclude template from vitest ([2cd9389](https://github.com/wyrobowa/ds-creator/commit/2cd9389))
- Remove empty Environment section from help text ([2c23030](https://github.com/wyrobowa/ds-creator/commit/2c23030))

### Refactoring

- Drive theme pruning from `dsCreator.themes` config instead of hardcoded names ([5adbe2f](https://github.com/wyrobowa/ds-creator/commit/5adbe2f))
- Extract `templatePruning` module, convert bundle script to TypeScript ([dd0b09f](https://github.com/wyrobowa/ds-creator/commit/dd0b09f))

### Chores

- Remove auto-release on Dependabot merge workflow ([9481a34](https://github.com/wyrobowa/ds-creator/commit/9481a34))
- Add vitest coverage with v8 provider ([a4b36fb](https://github.com/wyrobowa/ds-creator/commit/a4b36fb))
- Add unit tests for `applyTokensUnit` (rem→px, rem→em conversions) ([75a0696](https://github.com/wyrobowa/ds-creator/commit/75a0696))
- Fix eslint config: add coverage/ ignore, remove stale scripts/ block ([f04d2f8](https://github.com/wyrobowa/ds-creator/commit/f04d2f8))

## [0.1.0](https://github.com/wyrobowa/ds-creator/compare/v0.0.14...v0.1.0) (2026-03-26)

### [0.0.14](https://github.com/wyrobowa/ds-creator/compare/v0.0.13...v0.0.14) (2026-03-26)

### Features

- add List and Tree components, enhance Slider with inputs and step support ([5e68213](https://github.com/wyrobowa/ds-creator/commit/5e68213e3bef429c0238d4dbb5defcedcf164b7f))

### [0.0.13](https://github.com/wyrobowa/ds-creator/compare/v0.0.12...v0.0.13) (2026-03-25)

### [0.0.12](https://github.com/wyrobowa/ds-creator/compare/v0.0.11...v0.0.12) (2026-03-13)

### [0.0.11](https://github.com/wyrobowa/ds-creator/compare/v0.0.10...v0.0.11) (2026-03-13)

### [0.0.10](https://github.com/wyrobowa/ds-creator/compare/v0.0.9...v0.0.10) (2026-02-26)

### Features

- remove template files ([dda25de](https://github.com/wyrobowa/ds-creator/commit/dda25de209f2ba0fb0ecd025cb606382be7a9ee2))
- update copied template files ([0ff5eec](https://github.com/wyrobowa/ds-creator/commit/0ff5eec320eaff0adbb8d056e39abdf58fe37e5e))
- update processing copied files ([c644abb](https://github.com/wyrobowa/ds-creator/commit/c644abb1c756e0e31a204ecf582811f01f334d3f))
- update tharaday ds pkg ([9266980](https://github.com/wyrobowa/ds-creator/commit/9266980562a4538c3bbb305171e036aa370cc120))

### [0.0.9](https://github.com/wyrobowa/ds-creator/compare/v0.0.8...v0.0.9) (2026-02-01)

### Features

- remove changing template source ([38d8664](https://github.com/wyrobowa/ds-creator/commit/38d8664c0271f992974c7b344e4c620b0b857603))

### [0.0.8](https://github.com/wyrobowa/ds-creator/compare/v0.0.7...v0.0.8) (2026-02-01)

### [0.0.7](https://github.com/wyrobowa/ds-creator/compare/v0.0.6...v0.0.7) (2026-01-31)

### Features

- update scopes and publishing to npm ([b6f4bbe](https://github.com/wyrobowa/ds-creator/commit/b6f4bbed5ed449c62d0dce23658f745a54bf534a))

### [0.0.6](https://github.com/wyrobowa/ds-creator/compare/v0.0.5...v0.0.6) (2026-01-31)

### Bug Fixes

- npm publishing process with setting npm registry ([6d77a2e](https://github.com/wyrobowa/ds-creator/commit/6d77a2ea5137f7ef50406fe0be5bc424d7244175))

### [0.0.5](https://github.com/wyrobowa/ds-creator/compare/v0.0.3...v0.0.5) (2026-01-31)

### Bug Fixes

- npm publishing process ([9e90bdd](https://github.com/wyrobowa/ds-creator/commit/9e90bdd1cf824169f07590f41ed715c41d489144))
- release process ([2334d95](https://github.com/wyrobowa/ds-creator/commit/2334d9561fccf5e526faff806bc2166354a990a9))

## [0.0.4](https://github.com/wyrobowa/ds-creator/compare/v0.0.3...v0.0.4) (2026-01-31)

### Bug Fixes

- release process ([dc1887f](https://github.com/wyrobowa/ds-creator/commit/dc1887fb968ee39c71f75ca5ccf993defa2d7c44))

## [0.0.3](https://github.com/wyrobowa/ds-creator/compare/v0.0.2...v0.0.3) (2026-01-31)

### Chores

- update docs ([dc09a3a](https://github.com/Wyrobowa/ds-creator/commit/dc09a3a4356ee27f80195416873a8cc1ba13f9c1))

## 0.0.2 (2026-01-31)

### Features

- update cli usage and handling template ([f4a9278](https://github.com/wyrobowa/ds-creator/commit/f4a92788f2be7943d59bfa6fd44ad4a8097ddb38))
