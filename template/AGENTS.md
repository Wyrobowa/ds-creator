# Working on this design system

Instructions for AI coding agents (Claude Code, Cursor, Codex, Copilot and others) and for
people. Follow them when adding or changing components, tokens or themes.

## Commands

- `npm run storybook`: Storybook at http://localhost:6006
- `npm test`: unit tests (Vitest + Testing Library)
- `npm run lint` and `npm run format`: ESLint and Prettier checks (`lint:fix`, `format:fix` to fix)
- `npm run build`: type-check, then build the library into `dist/`

Before finishing a change, run `npm run lint`, `npm run format` and `npm test`, and make sure
`npm run build` passes.

## Components

Every component lives in `src/components/<Name>/` with exactly these five files. Copy
`src/components/Button/` as the pattern:

- `<Name>.tsx`: the component, a named export
- `<Name>.types.ts`: its props type (`<Name>Props`) and any union types
- `<Name>.module.css`: styles, as a CSS Module
- `<Name>.stories.tsx`: Storybook stories, titled `Components/<Name>`, with `tags: ['autodocs']`
- `<Name>.test.tsx`: tests

Then export the component and its types from `src/index.ts`.

Rules:

- Extend the matching native element's attributes (as `ButtonProps` extends
  `ButtonHTMLAttributes<HTMLButtonElement>`), spread the remaining props onto it and accept
  `className`, combined with `clsx`.
- Use the native element that already has the right behaviour (`button`, `input`, `a`,
  `dialog`) before adding ARIA roles.
- Variants are props with string unions (`variant`, `size`, `intent`), mapped to CSS Module
  classes. Prefer adding a variant to an existing component over creating a near-duplicate.
- Import with the file extension: `./Button.tsx`, `./Button.types.ts`.
- Always use braces for `if` blocks (ESLint `curly: all`).

## Styling and tokens

- `src/styles/tokens.css` holds the colour palettes (`--neutral-*`, `--brand-*`, …) and the
  scales components use directly: `--ds-space-*`, `--ds-radius-*`, `--ds-font-*`,
  `--ds-line-*`, `--ds-shadow-*` and `--ds-transition-*`. `--brand` is the one brand colour;
  every `--brand-50` … `--brand-950` shade is mixed from it.
- `src/styles/themes/light.css` (`:root`) and `dark.css` (`[data-theme='dark']`) map them to
  semantic tokens: `--ds-surface-*`, `--ds-text-*`, `--ds-border-*`, `--ds-brand*`, `--ds-ring`,
  and the intents (`--ds-success`, `--ds-warning`, `--ds-danger`, …). Text on a brand surface uses
  `--ds-text-on-brand`; text on an intent surface uses `--ds-text-on-intent`.
- Components use `--ds-*` tokens only, never palette tokens or hard-coded values, so both
  themes and the chosen unit (rem, em or px) keep working. If a component needs a value that doesn't exist yet, add a
  semantic token to both theme files.
- Every interactive element needs a visible focus style using `--ds-ring`.
- Text and its background must reach 4.5:1 contrast (WCAG AA) in both themes;
  `src/styles/themes/` already pairs the tokens that way.

## Tests

- Query by role and accessible name (`getByRole('button', { name: 'Save' })`) or by label, not by
  class names or test ids.
- Drive interactions with `@testing-library/user-event` and assert callbacks with `vi.fn()`.
- Cover keyboard use for anything interactive (Enter, Space, Escape and Tab where they apply)
  and the disabled state.
- No snapshot tests.

## Stories

- One story per meaningful state or variant, plus one showing them side by side.
- Use `fn()` from `storybook/test` for callback args.
- The accessibility add-on runs on every story; fix its violations rather than disabling it.
