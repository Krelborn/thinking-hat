# Contributing

## Component Module Convention

Every reusable component lives in its own directory under `src/components/<Name>/`. The `Button` component is the canonical reference:

```
src/components/Button/
├── Button.tsx          # component implementation
├── Button.test.tsx     # co-located unit tests
├── Button.stories.tsx  # co-located Storybook stories
├── Button.module.css   # scoped styles (CSS Modules)
└── index.ts            # barrel export
```

`index.ts` re-exports the component and its types:

```ts
export { Button } from "./Button";
export type { ButtonProps } from "./Button";
```

Import components via the barrel:

```ts
import { Button } from "./components/Button";
```

Follow this pattern for every new component added to the project.

## Test Philosophy

Test behavior through rendered output and user interactions — not implementation internals. Ask: _what does the user see and do?_ not _what does the function return?_

- Render the component with RTL
- Assert on visible text, roles, and accessible labels
- Simulate user events with `@testing-library/user-event`
- Avoid testing state, refs, or internal methods directly

## Coverage Requirement

`npm run test:coverage` must pass before merging. It enforces 80% thresholds on branches, functions, lines, and statements. The run exits non-zero if any threshold is not met.

Use `npm run test` (watch mode) during development. Switch to `npm run test:coverage` before opening a pull request.

## Storybook Requirement

Every component must have a Storybook story file co-located in its directory (`<Name>.stories.tsx`). Stories use CSF3 format:

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: "primary", children: "Click me" },
};
```

## Formatting

Prettier is the authoritative formatter. Never manually reformat code, and never add ESLint rules that enforce formatting — `eslint-config-prettier` intentionally disables those.

Run `npm run format` before committing to ensure consistent formatting across all files.
