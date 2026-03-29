# Technical Design: Web Project Starter Template

## Summary

A GitHub template repository that scaffolds a production-ready React + TypeScript web application. Built by layering Playwright, Storybook, coverage enforcement, and Claude Code setup on top of the established `create-vite-react-project` skill baseline. Every tool is configured, integrated, and verified working before a developer writes their first line of application logic.

The example code (a simple landing page and a reusable `Button` component with co-located tests and story) is intentionally minimal — it exists to validate the toolchain, not to constrain application architecture.

---

## Goals

- Zero-configuration start: clone, `npm install`, all scripts work
- Every tool proven working with example code
- Coverage thresholds enforced as a hard gate — failing threshold = failing test run
- Co-located test and story files as the established convention
- Claude Code configured with project context from day one
- Usable as a GitHub template repository (one-click bootstrap)

## Non-Goals

- CI pipeline — per-project decision
- CSS framework or component library — per-project decision
- State management library — per-project decision
- Backend or API layer
- Deployment configuration

---

## Repository Structure

```
web-project-starter/
├── .claude/
│   ├── settings.json           # hooks and permissions
│   └── commands/
│       └── check.md            # /check command: lint → typecheck → test:coverage
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── .vscode/
│   └── settings.json           # format-on-save with Prettier
├── e2e/
│   ├── landing-page.spec.ts    # Playwright smoke test
│   └── tsconfig.json           # separate tsconfig for Playwright node types
├── memory/
│   ├── MEMORY.md               # Claude Code memory index
│   └── project_conventions.md # co-location pattern, barrel exports, CSS Modules
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Button/
│   │       ├── Button.tsx
│   │       ├── Button.test.tsx
│   │       ├── Button.stories.tsx
│   │       ├── Button.module.css
│   │       └── index.ts        # barrel export
│   ├── test/
│   │   └── setupTests.ts       # imports @testing-library/jest-dom/vitest
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── App.stories.tsx
│   └── main.tsx
├── .gitignore
├── .prettierrc
├── CLAUDE.md
├── CONTRIBUTING.md
├── README.md
├── eslint.config.js            # ESLint v9 flat config
├── index.html
├── package.json
├── playwright.config.ts
├── tsconfig.app.json           # application source (excludes test files)
├── tsconfig.json               # solution root — references app, node, test
├── tsconfig.node.json          # vite.config.ts and other Node tooling
├── tsconfig.test.json          # test files with vitest/globals types
└── vite.config.ts
```

**Component module convention:** every reusable component lives in its own directory with co-located `.tsx`, `.test.tsx`, `.stories.tsx`, `.module.css`, and `index.ts` barrel. Large features get their own `src/features/<name>/` directory following the same pattern. The `Button` module is the canonical reference.

---

## Key Decisions

| Decision            | Options Considered                       | Choice                           | Rationale                                                                           |
| ------------------- | ---------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------- |
| Build tool          | Webpack, Vite, Parcel                    | **Vite**                         | Native ESM, fast HMR, first-class React/TS support                                  |
| Vite template       | `react-ts`, `react-compiler-ts`          | **`react-compiler-ts`**          | Includes React Compiler; matches `create-vite-react-project` skill baseline         |
| Test runner         | Jest, Vitest                             | **Vitest**                       | Native Vite config reuse, ESM-native, faster than Jest with identical API           |
| Component testing   | Enzyme, RTL                              | **@testing-library/react**       | Tests behavior not implementation; industry standard                                |
| E2E                 | Cypress, Playwright                      | **Playwright**                   | Cross-browser, faster CI, better parallelism, first-class TypeScript                |
| Linter              | ESLint v8 (legacy), ESLint v9 (flat)     | **ESLint v9 flat config**        | Future-proof; legacy config deprecated; cleaner single-file setup                   |
| Formatter           | Prettier                                 | **Prettier**                     | Pairs with ESLint via `eslint-config-prettier` to avoid rule conflicts              |
| Component explorer  | Storybook v7, v8                         | **Storybook v8**                 | Vite builder built-in, CSF3 format, better TS inference                             |
| CSS                 | CSS Modules, Tailwind, styled-components | **CSS Modules**                  | Zero runtime, scoped by default, Vite native, no framework lock-in                  |
| tsconfig strategy   | Single file, project references          | **Project references**           | Three files (app/node/test) prevent type leakage between contexts                   |
| E2E tsconfig        | Shared app tsconfig                      | **Separate `e2e/tsconfig.json`** | Playwright uses Node types incompatible with Vite ESM app types                     |
| Coverage provider   | Istanbul, V8                             | **V8**                           | Native, zero instrumentation overhead, matches `create-vite-react-project` baseline |
| Dependency versions | Pin in package.json, install via npm     | **Install via `npm install`**    | Always installs latest published version at project creation time                   |

---

## Toolchain

All packages installed via `npm install` — no version numbers written to `package.json` directly. Versions below are minimum targets at time of authoring; latest available will be used.

| Tool                        | Min Version  |
| --------------------------- | ------------ |
| Node                        | 20 (LTS)     |
| Vite                        | 6.x          |
| React                       | 19.x         |
| TypeScript                  | 5.x          |
| Vitest                      | 3.x          |
| @testing-library/react      | 16.x         |
| @testing-library/user-event | 14.x         |
| @testing-library/jest-dom   | 6.x          |
| Playwright                  | 1.x (latest) |
| ESLint                      | 9.x          |
| Prettier                    | 3.x          |
| Storybook                   | 8.x          |

---

## Scripts

| Script            | Command                 | Notes                                 |
| ----------------- | ----------------------- | ------------------------------------- |
| `dev`             | `vite`                  | Dev server                            |
| `build`           | `tsc -b && vite build`  | Production build with full type check |
| `preview`         | `vite preview`          | Preview production build locally      |
| `typecheck`       | `tsc -b --noEmit`       | Type check without build              |
| `lint`            | `eslint .`              | Lint all source files                 |
| `format`          | `prettier --write .`    | Format all files                      |
| `format:check`    | `prettier --check .`    | Format check (non-destructive)        |
| `test`            | `vitest`                | Watch mode — no coverage thresholds   |
| `test:run`        | `vitest run`            | Single-pass — no coverage thresholds  |
| `test:coverage`   | `vitest run --coverage` | Single-pass — thresholds enforced     |
| `test:e2e`        | `playwright test`       | Run Playwright E2E suite              |
| `test:e2e:ui`     | `playwright test --ui`  | Playwright interactive UI             |
| `storybook`       | `storybook dev -p 6006` | Storybook dev server                  |
| `build:storybook` | `storybook build`       | Static Storybook build                |

---

## Baseline: create-vite-react-project Skill

The implementation starts by running the `create-vite-react-project` skill, which delivers:

- Vite scaffolded with `react-compiler-ts` template
- Prettier configured with `.prettierrc`: `singleQuote: false`, `trailingComma: "es5"`, `tabWidth: 2`, `printWidth: 120`
- ESLint v9 flat config + `eslint-config-prettier`
- Vitest with `jsdom` environment, globals, and `@vitest/coverage-v8`
- `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`
- Three-file tsconfig: `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.test.json`
- `.vscode/settings.json` with format-on-save
- `src/App.tsx` Hello World + passing `src/App.test.tsx`

The template then layers the following on top.

---

## Coverage Thresholds

Coverage enforcement is a hard gate on `test:coverage`. The run exits non-zero if any threshold is not met.

Added to `vite.config.ts`:

```ts
coverage: {
  provider: "v8",
  reporter: ["text", "html"],
  thresholds: {
    branches: 80,
    functions: 80,
    lines: 80,
    statements: 80,
  },
},
```

- 80% is the template default. Real projects should raise this — aim for 100% where achievable.
- `test` (watch) and `test:run` do not enforce thresholds — uninterrupted development flow.
- `test:coverage` is the gate; it must pass before merging (documented in CONTRIBUTING.md).

---

## TypeScript Configuration

Three project reference files prevent type leakage between contexts:

| File                 | Covers                          | Key addition                  |
| -------------------- | ------------------------------- | ----------------------------- |
| `tsconfig.app.json`  | `src/**` excluding test files   | —                             |
| `tsconfig.node.json` | `vite.config.ts`, tooling       | `node` types                  |
| `tsconfig.test.json` | `src/**/*.test.*`, `src/test/*` | `"types": ["vitest/globals"]` |
| `tsconfig.json`      | Solution root                   | References all three          |

`tsconfig.test.json` copies `compilerOptions` from `tsconfig.app.json` verbatim and adds `vitest/globals` — it must be re-read from the generated file rather than hardcoded, as Vite template compiler options change between versions.

---

## Testing Architecture

### Unit / Component Tests (Vitest + RTL)

- **Location:** co-located with source (`Button.test.tsx` next to `Button.tsx`)
- **Setup file:** `src/test/setupTests.ts` — imports `@testing-library/jest-dom/vitest`; referenced in `vite.config.ts` via `setupFiles`
- **Environment:** `jsdom`
- **Globals:** enabled — no explicit `import { describe, it, expect }` needed
- **Pattern:** test behavior via rendered output and user interactions, not implementation internals

### E2E Tests (Playwright)

- **Location:** `e2e/` directory, separate from `src/`
- **Config:** `playwright.config.ts` at root
  - `baseURL: http://localhost:5173`
  - `webServer` starts `vite dev` automatically — no manual server management
  - `reuseExistingServer: true` locally
- **Browsers:** Chromium only in template
- **`e2e/tsconfig.json`:** separate config scoped to `e2e/**` with `node` types; not referenced from root `tsconfig.json`
- **Smoke test:** navigates to `/`, asserts heading visible, asserts Button visible, clicks Button

### Storybook

- **Location:** stories co-located with components (`Button.stories.tsx`)
- **Format:** CSF3 with typed `Meta<typeof Component>` and `StoryObj<typeof Component>`
- **Framework:** `@storybook/react-vite` (Vite builder — shares Vite config)
- **Addons:** `@storybook/addon-essentials` (controls, actions, docs, viewport, backgrounds) + `@storybook/addon-a11y`
- **Every component must have stories** — documented in CONTRIBUTING.md

---

## ESLint Configuration

`eslint.config.js` (flat config) includes:

- `@eslint/js` — base recommended rules
- `typescript-eslint` — TypeScript-aware rules
- `eslint-plugin-react-hooks` — hooks rules
- `eslint-plugin-react-refresh` — HMR safety
- `eslint-plugin-storybook` — Storybook best-practice rules (`flat/recommended`)
- `eslint-config-prettier` — applied last, disables rules conflicting with Prettier
- `globalIgnores(["coverage", "dist", "storybook-static"])` — excludes generated artifacts

---

## Prettier Configuration

`.prettierrc`:

```json
{
  "singleQuote": false,
  "trailingComma": "es5",
  "tabWidth": 2,
  "printWidth": 120
}
```

Prettier is the authoritative formatter. Do not manually reformat code or configure ESLint rules to enforce formatting — `eslint-config-prettier` intentionally disables those.

---

## Claude Code Setup

### `CLAUDE.md`

Documents the following for every Claude Code session:

- Project purpose (GitHub template — intentional boilerplate)
- Tech stack with key notes (React Compiler, Vitest globals, CSS Modules)
- Repository structure
- Component module convention with Button as the canonical example
- Script reference and when to use each (`test` vs `test:run` vs `test:coverage`)
- Coverage threshold note: 80% default, raise it on real projects
- Formatting rule: Prettier is authoritative

### `.claude/settings.json`

Post-edit hook: after any Edit or Write tool call, runs `eslint --fix` and `prettier --write` on the modified file. Keeps the working tree clean without a manual format step.

### `.claude/commands/check.md`

Defines the `/check` slash command. Runs `lint → typecheck → test:coverage` in sequence and reports the first failure or overall success. Used as a pre-commit sanity check.

### Memory Scaffolding

`memory/project_conventions.md` — a `project`-type memory documenting the component module co-location convention, barrel export pattern, and CSS Modules as the styling primitive. Loaded automatically by Claude Code from `memory/MEMORY.md` so conventions are understood from the first session without re-discovery.

---

## .gitignore

All generated artifacts excluded, in addition to Vite template defaults:

```
# Test & coverage
coverage/
test-results/
playwright-report/
blob-report/

# Build artifacts
storybook-static/

# Logs
*.log
npm-debug.log*

# MCP
.mcp.json
```

`.vscode/settings.json` is explicitly un-ignored (Vite template ignores `.vscode` by default):

```
!.vscode/settings.json
```

---

## Human Documentation

### `README.md`

- What this template is and what's included
- Prerequisites (Node ≥ 20)
- Getting started: use template on GitHub → clone → `npm install`
- All scripts documented with purpose
- Project structure overview
- Link to CONTRIBUTING.md

### `CONTRIBUTING.md`

- Component module convention with example (Button as reference)
- Test philosophy: test behavior not implementation
- Coverage requirement: `test:coverage` must pass before merging
- Storybook requirement: every component needs stories
- Formatting: Prettier is authoritative, run `npm run format` before committing

---

## Implementation Order

1. Run `create-vite-react-project` skill to lay the baseline
2. Add coverage thresholds to `vite.config.ts`
3. Install and configure Playwright; add `e2e/` directory and smoke test
4. Install and configure Storybook; add `App.stories.tsx`
5. Replace Hello World with Button component module and landing page App
6. Update `App.test.tsx` and `App.stories.tsx` for the landing page
7. Write `CLAUDE.md`, `.claude/settings.json`, `.claude/commands/check.md`
8. Write memory scaffolding (`memory/MEMORY.md`, `memory/project_conventions.md`)
9. Write `README.md` and `CONTRIBUTING.md`
10. Update `.gitignore` with all artifact patterns
11. Run full verification: lint, format:check, typecheck, test:coverage, build, test:e2e, build:storybook

---

## Risks and Mitigations

| Risk                                                                | Likelihood | Impact | Mitigation                                                                     |
| ------------------------------------------------------------------- | ---------- | ------ | ------------------------------------------------------------------------------ |
| `storybook init` output changes between versions                    | Medium     | Medium | Document manual fixups in implementation notes                                 |
| Playwright `webServer` port conflict                                | Low        | Medium | `reuseExistingServer: true` locally; document port override in README          |
| Coverage thresholds fail on fresh clone                             | Low        | High   | Verify all example code hits 80% as part of step 11                            |
| React Compiler breaks a Storybook or test dependency                | Low        | Medium | Inherit whatever `create-vite-react-project` skill uses; document in CLAUDE.md |
| `tsconfig.test.json` compilerOptions drift from `tsconfig.app.json` | Medium     | Low    | Implementation must read app tsconfig before writing test tsconfig             |
