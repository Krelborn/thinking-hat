Run the full pre-commit check sequence in order. Stop and report the first failure:

1. `npm run lint` — ESLint
2. `npm run typecheck` — TypeScript
3. `npm run test:coverage` — Vitest with 80% coverage thresholds

If all pass, report success.
