# Web Project Starter

A GitHub template repository for bootstrapping React + TypeScript web projects. Clone it and start writing application code immediately — all tooling is pre-configured and verified working.

## What's Included

- **Vite 6** — fast dev server and production build
- **React 19** with React Compiler enabled
- **TypeScript 5** with three-file project references (app / node / test)
- **Vitest 3** — unit tests with jsdom, globals, and 80% coverage thresholds
- **@testing-library/react** — component testing
- **Playwright** — E2E tests with automatic Vite dev server startup
- **Storybook 10** — component explorer with docs and accessibility addons
- **ESLint 9** — flat config with TypeScript and React Hooks rules
- **Prettier 3** — authoritative formatter, format-on-save in VS Code
- **CSS Modules** — scoped styles, zero runtime, Vite native
- **Claude Code** setup — `CLAUDE.md`, PostToolUse hooks, `/check` command, memory scaffolding

## Prerequisites

- **Node.js ≥ 20** (LTS)
- **npm**

## Getting Started

1. Click **Use this template** on GitHub to create a new repository
2. Clone your new repository
3. Run `npm install`

All scripts are ready to use immediately — no additional configuration required.

## Scripts

| Script                    | Purpose                                              |
| ------------------------- | ---------------------------------------------------- |
| `npm run dev`             | Start Vite development server                        |
| `npm run build`           | Production build with full TypeScript type check     |
| `npm run preview`         | Preview production build locally                     |
| `npm run typecheck`       | Type check without building                          |
| `npm run lint`            | Lint all source files                                |
| `npm run format`          | Format all files with Prettier                       |
| `npm run format:check`    | Check formatting without writing (CI)                |
| `npm run test`            | Run unit tests in watch mode (no coverage gate)      |
| `npm run test:run`        | Run unit tests once (no coverage gate)               |
| `npm run test:coverage`   | Run unit tests with 80% coverage thresholds enforced |
| `npm run test:e2e`        | Run Playwright E2E suite                             |
| `npm run test:e2e:ui`     | Open Playwright interactive UI                       |
| `npm run storybook`       | Start Storybook on port 6006                         |
| `npm run build:storybook` | Build static Storybook                               |

## Project Structure

```
web-project-starter/
├── .claude/                    # Claude Code configuration
│   ├── settings.json           # PostToolUse hook: auto-fix on edit
│   └── commands/check.md       # /check: lint → typecheck → test:coverage
├── .storybook/                 # Storybook configuration
├── .vscode/                    # VS Code settings (format-on-save)
├── e2e/                        # Playwright E2E tests
├── memory/                     # Claude Code memory scaffolding
├── src/
│   ├── components/
│   │   └── Button/             # canonical component module example
│   ├── test/setupTests.ts      # jest-dom matchers
│   ├── App.tsx                 # landing page (replace with your app)
│   └── main.tsx
├── CLAUDE.md                   # Claude Code project context
├── CONTRIBUTING.md             # contribution guidelines
└── vite.config.ts
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for component conventions, test philosophy, and formatting rules.
