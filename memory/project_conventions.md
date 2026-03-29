---
name: Project Conventions
description: Component co-location pattern, barrel exports, and CSS Modules as the styling primitive
type: project
---

Every reusable component lives in its own directory under `src/components/<Name>/` with:

- `<Name>.tsx` — component implementation
- `<Name>.test.tsx` — co-located unit tests (Vitest + RTL)
- `<Name>.stories.tsx` — co-located Storybook stories (CSF3 format)
- `<Name>.module.css` — scoped styles (CSS Modules, no runtime)
- `index.ts` — barrel export of component and its types

The `Button` component is the canonical reference implementation.

**Why:** Co-location keeps related files together, barrel exports provide clean import paths, CSS Modules provide scoped styles with zero runtime overhead.

**How to apply:** Follow this pattern for every new component. Use `Button` as the reference.
