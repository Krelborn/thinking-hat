# Iterate: Work on a GitHub issue

Takes a GitHub issue number or URL as `$ARGUMENTS`.

## Step 1 — Resolve the issue

```bash
gh issue view $ARGUMENTS --json number,title,body,state,labels
```

If the issue is closed, stop and inform the user.

## Step 2 — Check for sub-issues

Use `gh` to check if the issue body contains sub-issues (tasklist items linking to other issues). Parse the issue body for patterns like `- [ ] #<number>` or `- [ ] https://github.com/...issues/<number>`.

- **If sub-issues exist:** read the parent issue body for any priority guidance (explicit ordering instructions, priority labels, or sequencing notes). Select the highest-priority **open** sub-issue. If there is no explicit priority guidance, use the order the sub-issues appear in the body (first open item wins). Fetch that sub-issue's details — it becomes the **work item**.
- **If no sub-issues:** the specified issue itself is the **work item**.

Record whether there is a parent issue so you can update it later.

## Step 3 — Implement

Work **only** on the single work item identified above. Use the issue title and body for requirements, context, and acceptance criteria. Do not work on anything else.

## Step 4 — Verify

Run the pre-commit check sequence in order. Stop and fix any failures before proceeding:

1. `npm run lint` — ESLint
2. `npm run typecheck` — TypeScript
3. `npm run test:coverage` — Vitest with 80% coverage thresholds

## Step 5 — Commit

Create a git commit with a descriptive message summarizing the work. Reference the issue number in the commit message (e.g. `Fixes #42`).

## Step 6 — Close and report

Close the work item with a comment summarizing what was done:

```bash
gh issue close <number> --comment "summary of work"
```

Then check completion:

- **Work item has no parent issue:** output `SHIP IT` and stop.
- **Work item is a sub-issue:** add a comment on the parent issue noting the sub-issue was completed. Then check if **all** sub-issues of the parent are now closed:
  - **All closed:** close the parent issue with a summary comment. Output `SHIP IT` and stop.
  - **Some still open:** stop (do not continue to the next sub-issue).

## Constraints

- ONLY WORK ON A SINGLE ISSUE — do not continue to the next issue after committing
- All requirements, context, and file references must come from the GitHub issue body — not from local tracking files
