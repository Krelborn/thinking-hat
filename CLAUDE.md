# CLAUDE.md

## Project Purpose

This is a GitHub template repository for bootstrapping React + TypeScript web projects. It is intentional boilerplate — every file exists to validate the toolchain or serve as a canonical reference, not as application logic. When derived projects are created from this template, they replace the example code with real application code while keeping the toolchain configuration intact.

## Tech Stack

| Tool                   | Notes                                                           |
| ---------------------- | --------------------------------------------------------------- |
| Vite 6                 | Build tool and dev server                                       |
| React 19               | UI framework                                                    |
| TypeScript 5           | Static typing                                                   |
| Vitest 3               | Unit test runner (globals enabled — no explicit imports needed) |
| @testing-library/react | Component testing (RTL)                                         |
| Playwright             | E2E testing                                                     |
| Storybook 10           | Component explorer                                              |
| ESLint 9               | Code quality (flat config)                                      |
| Prettier 3             | Formatting (authoritative)                                      |
| CSS Modules            | Scoped styles (Vite native, zero runtime)                       |

**Key notes:**

- **React Compiler** is enabled in app mode and disabled during tests (`mode !== "test"` guard in `vite.config.ts`). This prevents the compiler's memoization branches from appearing as uncovered in V8 coverage.
- **Vitest globals** are enabled — `describe`, `it`, `expect`, `vi`, etc. are available in test files without explicit imports.
- **CSS Modules** are the only styling primitive. No CSS-in-JS, no Tailwind. Every component has its own `.module.css` file.

## Repository Structure

```
web-project-starter/
├── .claude/
│   ├── settings.json           # PostToolUse hook: eslint --fix + prettier --write
│   └── commands/
│       └── check.md            # /check command: lint → typecheck → test:coverage
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── .vscode/
│   └── settings.json           # format-on-save with Prettier
├── e2e/
│   ├── landing-page.spec.ts    # Playwright smoke test
│   └── tsconfig.json           # separate tsconfig (Playwright Node types)
├── memory/
│   ├── MEMORY.md               # Claude Code memory index
│   └── project_conventions.md  # co-location pattern, barrel exports, CSS Modules
├── src/
│   ├── components/
│   │   └── Button/             # canonical component module example
│   │       ├── Button.tsx
│   │       ├── Button.test.tsx
│   │       ├── Button.stories.tsx
│   │       ├── Button.module.css
│   │       └── index.ts        # barrel export
│   ├── test/
│   │   └── setupTests.ts       # @testing-library/jest-dom/vitest matchers
│   ├── App.tsx
│   ├── App.test.tsx
│   └── App.stories.tsx
├── CLAUDE.md                   # this file
├── CONTRIBUTING.md
├── README.md
├── eslint.config.js
├── playwright.config.ts
├── vite.config.ts
└── tsconfig*.json              # app / node / test project references
```

## Component Module Convention

Every reusable component lives in its own directory under `src/components/<Name>/`:

```
Button/
├── Button.tsx          # component implementation
├── Button.test.tsx     # co-located unit tests (Vitest + RTL)
├── Button.stories.tsx  # co-located Storybook stories (CSF3)
├── Button.module.css   # scoped styles (CSS Modules)
└── index.ts            # barrel export: export { Button } from "./Button"
```

The `Button` component is the canonical reference — use it as the template for every new component.

## Script Reference

| Script            | Command                 | When to use                                       |
| ----------------- | ----------------------- | ------------------------------------------------- |
| `dev`             | `vite`                  | Local development                                 |
| `build`           | `tsc -b && vite build`  | Production build                                  |
| `typecheck`       | `tsc -b --noEmit`       | Type check without build                          |
| `lint`            | `eslint .`              | Lint all source files                             |
| `format`          | `prettier --write .`    | Format all files                                  |
| `format:check`    | `prettier --check .`    | CI format check                                   |
| `test`            | `vitest`                | Watch mode — active development, no coverage gate |
| `test:run`        | `vitest run`            | Single-pass run, no coverage gate                 |
| `test:coverage`   | `vitest run --coverage` | **Pre-merge gate** — enforces 80% thresholds      |
| `test:e2e`        | `playwright test`       | E2E suite                                         |
| `test:e2e:ui`     | `playwright test --ui`  | Playwright interactive UI                         |
| `storybook`       | `storybook dev -p 6006` | Component explorer                                |
| `build:storybook` | `storybook build`       | Static Storybook build                            |

Use `test` during development. Use `test:run` for a quick single pass. Use `test:coverage` before committing — it is the gate.

## Coverage Thresholds

`test:coverage` enforces 80% on branches, functions, lines, and statements. The run exits non-zero if any threshold is not met — this is the pre-merge gate.

80% is the template default. Raise it on real projects; aim for 100% where achievable. `test` (watch) and `test:run` do not enforce thresholds.

## Formatting Rule

Prettier is the authoritative formatter. Never manually reformat code. Never add ESLint rules that enforce formatting — `eslint-config-prettier` intentionally disables those rules. Run `npm run format` if you need to reformat the whole project.
