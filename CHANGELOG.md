# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.4.1](https://github.com/Wyrobowa/ds-creator/compare/v0.4.0...v0.4.1) (2026-12-23)

### Bug Fixes

- every colour pair Button uses now reaches 4.5:1 contrast in both themes; the default brand is `#2360e6`, success `#178a43`, warning `#c2660a`, danger `#dc2626`, and the dark theme uses lighter shades (`400`) for brand and intent colours

- make the default brand colour meet WCAG AA ([a46523c](https://github.com/Wyrobowa/ds-creator/commit/a46523cbfce2966b199475e47f9c85cfd1fd1a9b))
- make the starter's intent colours meet WCAG AA: success, warning and danger buttons now use `--ds-text-on-intent` instead of the brand's text colour ([58ba34f](https://github.com/Wyrobowa/ds-creator/commit/58ba34f6905fe81caef902b688c2e35ab4f22c1b))

## [0.4.0](https://github.com/Wyrobowa/ds-creator/compare/v0.3.3...v0.4.0) (2026-12-23)

### Features

- add --yes and --unit flags ([441c134](https://github.com/Wyrobowa/ds-creator/commit/441c13439ee651c96be56ee0789f4d1f8bb1e9c7))
- add AGENTS.md and CLAUDE.md to the starter ([bdf6d34](https://github.com/Wyrobowa/ds-creator/commit/bdf6d3420010985cf175b893acdcf0a60ef713a2))
- ask for the brand colour ([e2172c2](https://github.com/Wyrobowa/ds-creator/commit/e2172c202bbd8bab0c140c1da0da2abe54b78c0f))
- create a git repository with a first commit ([925f0f4](https://github.com/Wyrobowa/ds-creator/commit/925f0f4b8b6f2f356170f196d4223e01277ab1c6))
- install dependencies automatically with the detected package manager ([7128d68](https://github.com/Wyrobowa/ds-creator/commit/7128d6871d7fd15d8743a0b8716c1cd9bc26e52d))

### Changed behaviour

- dependencies are now installed right after the project is created; pass `--no-install` to skip it
- the new project gets a git repository with a first commit; pass `--no-git` to skip it

### Bug Fixes

- generated projects now include `.gitignore`: npm never publishes `.gitignore` files, so the starter ships it as `_gitignore` and it's renamed on copy ([925f0f4](https://github.com/Wyrobowa/ds-creator/commit/925f0f4b8b6f2f356170f196d4223e01277ab1c6))
- keep the new project's git calls out of the caller's repository ([56a82f4](https://github.com/Wyrobowa/ds-creator/commit/56a82f44c89a204e2e25471115d9b39c3422c18c))

### [0.3.3](https://github.com/Wyrobowa/ds-creator/compare/v0.3.2...v0.3.3) (2026-12-23)

### Maintenance

- README links to [Tharaday](https://github.com/Wyrobowa/tharaday) as an example of a full design system built on the same stack ([ad01686](https://github.com/Wyrobowa/ds-creator/commit/ad01686))
- removed a leftover check for Tharaday metadata that no longer applied to the starter ([109f209](https://github.com/Wyrobowa/ds-creator/commit/109f209))

### [0.3.2](https://github.com/Wyrobowa/ds-creator/compare/v0.3.1...v0.3.2) (2026-12-22)

### Dependencies

- starter template: Storybook 11, Vitest 5, jsdom 31, jest-dom 8, vite-plugin-dts 5 and React 19.3, plus minor and patch updates; `@types/node` pinned to v24 to match `engines.node` ([11b454e](https://github.com/Wyrobowa/ds-creator/commit/11b454e))

### [0.3.1](https://github.com/Wyrobowa/ds-creator/compare/v0.3.0...v0.3.1) (2026-12-22)

## [0.3.0](https://github.com/Wyrobowa/ds-creator/compare/v0.2.4...v0.3.0) (2026-12-22)

### ⚠ BREAKING CHANGES

- ds-creator now requires Node.js 24 or newer.

### Features

- require Node 24 and upgrade execa to 10 ([d23c672](https://github.com/Wyrobowa/ds-creator/commit/d23c672d6f56611dac2278116ac5d287b4a527fd))

### [0.2.4](https://github.com/Wyrobowa/ds-creator/compare/v0.2.3...v0.2.4) (2026-12-21)

### Bug Fixes

- match repository URL case so npm provenance validates ([eedb74f](https://github.com/Wyrobowa/ds-creator/commit/eedb74f7682a65980ab24b70434c0883bc4c0d91))

### [0.2.3](https://github.com/wyrobowa/ds-creator/compare/v0.2.2...v0.2.3) (2026-12-21)

### Features

- add --verbose flag for detailed scaffolding output ([b92bc98](https://github.com/wyrobowa/ds-creator/commit/b92bc985e1a3a6a4f4b43e7a5abcc035dcf54e0a))
- add .ds-creator.json config file support for unit and force defaults ([c9c0f3b](https://github.com/wyrobowa/ds-creator/commit/c9c0f3b8c78416ff652da20c82e44886319accd3))
- differentiate exit codes for input, template, and system errors ([952d872](https://github.com/wyrobowa/ds-creator/commit/952d872afd2bddc5b1040a0a08d40c8a659fb593))
- warn when headless mode silently applies defaults ([6b3d6c4](https://github.com/wyrobowa/ds-creator/commit/6b3d6c4a0986154c3b0cbc1d989ad804a715ea77))

### Bug Fixes

- **prompt:** validate project name rejects ., .., and absolute paths at prompt time ([145a8a5](https://github.com/wyrobowa/ds-creator/commit/145a8a5265916e4af5eb65639bad103657f10be0))
- **ui:** include failed command in runCommand error message ([53f3722](https://github.com/wyrobowa/ds-creator/commit/53f372265bcbe81322d303731150de14a7b34c4a))

### [0.2.2](https://github.com/wyrobowa/ds-creator/compare/v0.2.1...v0.2.2) (2026-04-03)

### [0.2.1](https://github.com/wyrobowa/ds-creator/compare/v0.2.0...v0.2.1) (2026-03-29)

### Bug Fixes

- **template:** fix Storybook decorator, update semantic colors ([3386a90](https://github.com/wyrobowa/ds-creator/commit/3386a90395f66b1afac928dc1a6de552ac5ddd3a))

## [0.2.0](https://github.com/wyrobowa/ds-creator/compare/v0.1.0...v0.2.0) (2026-03-27)

### Features

- replace tharaday-based template with minimal generic design system starter ([57bdbb5](https://github.com/wyrobowa/ds-creator/commit/57bdbb5d0f92e3f4f8d51a3431deef433c381e96))
- **template:** add Button loading state with spinner ([c077522](https://github.com/wyrobowa/ds-creator/commit/c077522b2a9ed1967111fc84991b61fe51bba16a))

### Bug Fixes

- override handlebars to resolve moderate vulnerability, exclude template from vitest ([2cd9389](https://github.com/wyrobowa/ds-creator/commit/2cd93897564a5813c10142e38549cf9836ab02d9))
- remove empty Environment section from help text ([2c23030](https://github.com/wyrobowa/ds-creator/commit/2c2303031e0136bb62d8716455e4d32bdc06a695))
- strip release-it from scaffolded project package.json ([dcf955e](https://github.com/wyrobowa/ds-creator/commit/dcf955ecf9ec1fa3c4295ec7460e1196407507c7))
- **template:** always render Tooltip element for stable aria-describedby ([761d22e](https://github.com/wyrobowa/ds-creator/commit/761d22ef8358fa48f97e89d47d00de2f7b2600cf))
- **template:** fix CSS side-effect import error in storybook preview ([98d1f94](https://github.com/wyrobowa/ds-creator/commit/98d1f94b37babefb530e0609ff17129e57a27330))
- **template:** fix TypeScript errors for test and storybook files ([aeac5e9](https://github.com/wyrobowa/ds-creator/commit/aeac5e92d2b29bd85fe44856276994a01e62438c))
- **template:** move storybook tsconfig into .storybook/ directory ([9fcbd9b](https://github.com/wyrobowa/ds-creator/commit/9fcbd9bbc1a1a0328559a5c71927613a951b7231))
- **template:** remove noUncheckedSideEffectImports, simplify tsconfigs ([356a0e7](https://github.com/wyrobowa/ds-creator/commit/356a0e79011068ce11e5790cb156360033a583db))
- **template:** use named KeyboardEvent import in Dropdown ([c540d01](https://github.com/wyrobowa/ds-creator/commit/c540d0137a9faefbff39cbc40a6881483f98fbb2))

## [0.1.0](https://github.com/wyrobowa/ds-creator/compare/v0.0.14...v0.1.0) (2026-03-26)

### Refactoring

- Extract `templatePruning` module, convert bundle script to TypeScript, clean up types ([dd0b09f](https://github.com/wyrobowa/ds-creator/commit/dd0b09f))

### Chores

- Add `release:patch/minor/major/alpha/beta` scripts ([ca2856a](https://github.com/wyrobowa/ds-creator/commit/ca2856a))

### [0.0.14](https://github.com/wyrobowa/ds-creator/compare/v0.0.13...v0.0.14) (2026-03-26)

### Features

- Add List and Tree components, enhance Slider with inputs and step support ([5e68213](https://github.com/wyrobowa/ds-creator/commit/5e68213))

### [0.0.13](https://github.com/wyrobowa/ds-creator/compare/v0.0.12...v0.0.13) (2026-03-25)

### Chores

- Bump packages ([0061b02](https://github.com/wyrobowa/ds-creator/commit/0061b02))

### [0.0.12](https://github.com/wyrobowa/ds-creator/compare/v0.0.11...v0.0.12) (2026-03-13)

### Chores

- Auto-release tharaday updates ([4f412e5](https://github.com/wyrobowa/ds-creator/commit/4f412e5))

### [0.0.11](https://github.com/wyrobowa/ds-creator/compare/v0.0.10...v0.0.11) (2026-03-13)

### Chores

- Update packages ([cd9d4a5](https://github.com/wyrobowa/ds-creator/commit/cd9d4a5))

### [0.0.10](https://github.com/wyrobowa/ds-creator/compare/v0.0.9...v0.0.10) (2026-02-26)

### Features

- Update processing of copied template files ([c644abb](https://github.com/wyrobowa/ds-creator/commit/c644abb))
- Update tharaday design system package ([9266980](https://github.com/wyrobowa/ds-creator/commit/9266980))

### [0.0.9](https://github.com/wyrobowa/ds-creator/compare/v0.0.8...v0.0.9) (2026-02-01)

### Features

- Remove hardcoded template source path ([38d8664](https://github.com/wyrobowa/ds-creator/commit/38d8664))

### [0.0.8](https://github.com/wyrobowa/ds-creator/compare/v0.0.7...v0.0.8) (2026-02-01)

### Chores

- Update GitHub repo links and publishing cleanup ([702704a](https://github.com/wyrobowa/ds-creator/commit/702704a))

### [0.0.7](https://github.com/wyrobowa/ds-creator/compare/v0.0.6...v0.0.7) (2026-01-31)

### Features

- Update package scopes and npm publishing configuration ([b6f4bbe](https://github.com/wyrobowa/ds-creator/commit/b6f4bbe))

### [0.0.6](https://github.com/wyrobowa/ds-creator/compare/v0.0.5...v0.0.6) (2026-01-31)

### Bug Fixes

- Fix npm publishing process — set npm registry correctly ([6d77a2e](https://github.com/wyrobowa/ds-creator/commit/6d77a2e))

### [0.0.5](https://github.com/wyrobowa/ds-creator/compare/v0.0.4...v0.0.5) (2026-01-31)

### Bug Fixes

- Fix npm publishing process ([9e90bdd](https://github.com/wyrobowa/ds-creator/commit/9e90bdd))

### [0.0.4](https://github.com/wyrobowa/ds-creator/compare/v0.0.3...v0.0.4) (2026-01-31)

### Bug Fixes

- Fix release process ([dc1887f](https://github.com/wyrobowa/ds-creator/commit/dc1887f))

### [0.0.3](https://github.com/wyrobowa/ds-creator/compare/v0.0.2...v0.0.3) (2026-01-31)

### Chores

- Update docs ([dc09a3a](https://github.com/wyrobowa/ds-creator/commit/dc09a3a))

### 0.0.2 (2026-01-31)

### Features

- Initial CLI — project scaffolding from template ([f4a9278](https://github.com/wyrobowa/ds-creator/commit/f4a9278))
