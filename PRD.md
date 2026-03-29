# Requirements: Web Project Starter Template

## Problem Statement

Starting a new web project requires significant upfront configuration work: installing and wiring together a build tool, test runners, linters, formatters, a component explorer, and E2E testing — then validating that they all integrate correctly. This takes hours and the result varies between projects. This template eliminates that tax by providing a single, opinionated, pre-validated starting point for every new React + TypeScript web project.

## User Stories

- As a developer starting a new project, I want to clone a template and run `npm install` so that I have a fully working development environment immediately.
- As a developer, I want unit tests, coverage enforcement, E2E tests, and Storybook pre-configured so that I can write code and tests without any tooling setup.
- As a developer using Claude Code, I want the project conventions and toolchain documented in `CLAUDE.md` so that Claude understands the project from the first session without needing to re-discover conventions.
- As a developer, I want a `Button` component with co-located tests and stories as a working example so that I have a canonical reference when adding new components.
- As a contributor or maintainer, I want `README.md` and `CONTRIBUTING.md` so that the project conventions are documented for humans as well as Claude.

---

## Functional Requirements

### FR-1: Vite + React + TypeScript Baseline

- **Priority:** Must Have
- **Description:** The project is scaffolded using the `react-compiler-ts` Vite template. All dependencies are installed via `npm install` — never written directly to `package.json` — so that the latest published versions are always used at project creation time.
- **Acceptance Criteria:**
  - [x] `npm run dev` starts a Vite development server without errors
  - [x] `npm run build` produces a production build with full TypeScript type checking
  - [x] `npm run typecheck` runs `tsc -b --noEmit` and exits clean

### FR-2: Prettier + ESLint

- **Priority:** Must Have
- **Description:** Prettier is the authoritative formatter. ESLint handles code quality rules. `eslint-config-prettier` disables any ESLint rules that conflict with Prettier. `eslint-plugin-storybook` enforces Storybook best practices in story files. VS Code is configured to format on save using Prettier.
- **Acceptance Criteria:**
  - [x] `.prettierrc` present with: `singleQuote: false`, `trailingComma: "es5"`, `tabWidth: 2`, `printWidth: 120`
  - [x] `eslint.config.js` uses ESLint v9 flat config with `eslint-config-prettier` applied last
  - [x] `eslint-plugin-storybook` flat/recommended config is included for Storybook best-practice rules
  - [x] `globalIgnores` in ESLint config includes `coverage`, `dist`, and `storybook-static`
  - [x] `.vscode/settings.json` configures format-on-save with Prettier for TS, TSX, and JSON
  - [x] `npm run lint` exits clean on the template codebase
  - [x] `npm run format:check` exits clean on the template codebase

### FR-3: Vitest with Coverage Thresholds

- **Priority:** Must Have
- **Description:** Vitest is configured as the unit test runner with `jsdom` environment and global test APIs. Coverage is provided by `@vitest/coverage-v8`. Coverage thresholds are enforced on `test:coverage` runs as a hard gate — the run exits non-zero if any threshold is not met.
- **Acceptance Criteria:**
  - [x] `npm run test:run` runs all unit tests in a single pass and exits clean
  - [x] `npm run test:coverage` runs all unit tests and generates a coverage report
  - [x] `npm run test:coverage` fails if branches, functions, lines, or statements fall below 80%
  - [x] Coverage thresholds are set to 80% for all four metrics in `vite.config.ts`
  - [x] `npm run test` (watch mode) does not enforce coverage thresholds
  - [x] `src/test/setupTests.ts` imports `@testing-library/jest-dom/vitest` matchers
  - [x] `@testing-library/react`, `@testing-library/user-event`, and `@testing-library/jest-dom` are installed

### FR-4: TypeScript Project References

- **Priority:** Must Have
- **Description:** TypeScript is configured using three project reference files to prevent type leakage between app, tooling, and test contexts.
- **Acceptance Criteria:**
  - [x] `tsconfig.app.json` covers application source, excludes test files
  - [x] `tsconfig.node.json` covers `vite.config.ts` and other Node tooling
  - [x] `tsconfig.test.json` covers test files with `vitest/globals` types added
  - [x] Root `tsconfig.json` references all three via project references
  - [x] No TypeScript errors across any tsconfig

### FR-5: Playwright E2E Tests

- **Priority:** Must Have
- **Description:** Playwright is configured for E2E testing against the Vite dev server. The `webServer` configuration starts Vite automatically before the test run, so no manual server management is required.
- **Acceptance Criteria:**
  - [x] `npm run test:e2e` runs the Playwright suite and exits clean
  - [x] `npm run test:e2e:ui` opens Playwright's interactive UI
  - [x] `playwright.config.ts` sets `baseURL` to `http://localhost:5173` and configures `webServer` to start Vite
  - [x] `e2e/tsconfig.json` is separate from app tsconfigs to isolate Playwright's Node types
  - [x] At least one passing E2E spec: navigates to `/`, asserts the heading and Button are visible, clicks the Button
  - [x] Chromium is the only browser configured in the template

### FR-6: Storybook

- **Priority:** Must Have
- **Description:** Storybook is configured with the Vite builder and includes the essentials addon pack and the accessibility addon. Stories are co-located with their components.
- **Acceptance Criteria:**
  - [x] `npm run storybook` starts Storybook on port 6006 without errors
  - [x] `npm run build:storybook` produces a static Storybook build without errors
  - [x] `.storybook/main.ts` uses `@storybook/react-vite` framework
  - [x] `@storybook/addon-essentials` and `@storybook/addon-a11y` are configured
  - [x] `App.stories.tsx` and `Button/Button.stories.tsx` are present and load without errors in Storybook

### FR-7: Button Component Module

- **Priority:** Must Have
- **Description:** A reusable `Button` component demonstrates the canonical component module structure. It serves as the reference implementation for all future components added to any project derived from this template.
- **Acceptance Criteria:**
  - [x] `src/components/Button/` contains: `Button.tsx`, `Button.test.tsx`, `Button.stories.tsx`, `Button.module.css`, `index.ts`
  - [x] `Button` accepts `variant: "primary" | "secondary"` and `children` props
  - [x] `Button.test.tsx` tests: renders with label, fires onClick, renders each variant
  - [x] `Button.stories.tsx` has CSF3 stories for Primary and Secondary variants with Controls wired
  - [x] `index.ts` is a barrel export of `Button` and `ButtonProps`
  - [x] `src/App.tsx` uses `Button` on the landing page

### FR-8: App Landing Page and Tests

- **Priority:** Must Have
- **Description:** `App.tsx` is a minimal landing page — enough to demonstrate the toolchain working end-to-end. It is not application code; it exists only to validate the setup and provide a Storybook story.
- **Acceptance Criteria:**
  - [x] `App.tsx` renders a heading and at least one `Button`
  - [x] `App.test.tsx` tests the landing page using RTL
  - [x] `App.stories.tsx` has at least one CSF3 story
  - [x] All App tests pass and contribute to coverage

### FR-9: Claude Code Setup

- **Priority:** Must Have
- **Description:** The project includes a standard Claude Code configuration so that Claude understands the conventions, can auto-fix files after editing, and has a `/check` command for pre-commit validation.
- **Acceptance Criteria:**
  - [x] `CLAUDE.md` is present at the repository root and covers: project purpose, tech stack, repository structure, component module convention, script reference, coverage threshold note, and formatting rule
  - [x] `.claude/settings.json` configures a `PostToolUse` hook that runs `eslint --fix` and `prettier --write` on any file modified by an Edit or Write tool call
  - [x] `.claude/commands/check.md` defines a `/check` command that runs `lint → typecheck → test:coverage` in sequence
  - [x] `memory/MEMORY.md` is present as a Claude Code memory index
  - [x] `memory/project_conventions.md` documents the co-location pattern, barrel exports, and CSS Modules convention as a `project`-type memory

### FR-10: Human Documentation

- **Priority:** Must Have
- **Description:** `README.md` and `CONTRIBUTING.md` document the project for human developers.
- **Acceptance Criteria:**
  - [x] `README.md` covers: what this template is, prerequisites, getting started (GitHub template → clone → install), all scripts with purpose, project structure, link to CONTRIBUTING
  - [x] `CONTRIBUTING.md` covers: component module convention with example, test philosophy, coverage requirement (`test:coverage` must pass), Storybook requirement (every component needs stories), formatting rule (Prettier is authoritative)

### FR-11: .gitignore

- **Priority:** Must Have
- **Description:** All generated build and test artifacts are excluded from version control.
- **Acceptance Criteria:**
  - [x] `.gitignore` excludes: `coverage/`, `test-results/`, `playwright-report/`, `blob-report/`, `storybook-static/`, `dist/`, `*.log`, `npm-debug.log*`, `.mcp.json`
  - [x] `.vscode/settings.json` is committed (explicitly un-ignored if Vite template ignores `.vscode`)

---

## Non-Functional Requirements

### NFR-1: Latest Dependency Versions

All dependencies are installed via `npm install` commands, never by writing version numbers directly to `package.json`. This ensures the latest published version of every package is used when the template is applied to a new project.

### NFR-2: Clean Slate Verification

The following commands must all exit clean on the template as committed, with zero manual intervention after `npm install`:

1. `npm run lint`
2. `npm run format:check`
3. `npm run typecheck`
4. `npm run test:coverage` (must meet 80% thresholds)
5. `npm run build`
6. `npm run test:e2e`
7. `npm run build:storybook`

### NFR-3: Node Compatibility

- **Minimum Node version:** 20 (LTS)
- Documented in `README.md`

---

## Constraints

- No CI pipeline in this template — per-project decision
- No CSS framework — CSS Modules only (Vite native, zero runtime)
- No state management library — per-project decision
- No routing library — per-project decision
- Chromium only for Playwright — cross-browser is a per-project addition

---

## Dependencies

- `create-vite-react-project` skill — used to lay the baseline before adding Playwright, Storybook, and Claude Code setup
- Node.js ≥ 20
- npm

---

## Out of Scope

- GitHub Actions / CI workflow
- CSS framework (Tailwind, styled-components, etc.)
- State management (Zustand, Jotai, MobX, etc.)
- Routing (React Router, TanStack Router, etc.)
- Backend or API layer
- Deployment configuration (Dockerfile, platform config)
- Custom Claude Code slash commands beyond `/check`
- Cross-browser Playwright configuration
- Storybook visual regression testing (Chromatic, Percy)

---

## Open Questions

- None. All design decisions confirmed.
