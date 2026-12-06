---
name: pre-commit
description: >
  Run local quality, type, test, build, agent-config, and security checks
  without committing. Use to validate changes before creating a commit or PR.
---

# Pre-Commit Check

Run repository validation checks without committing.

## Checks

1. Inspect changed files (`git status --short`, `git diff --cached --name-only`, `git diff --name-only`).
2. Run blocking quality gates:
   - `./scripts/check-agent-config.sh`
   - `npm run lint` (zero warnings)
   - `npm run type-check`
   - `npm run test`
   - `npm run build`
3. Scan diff for policy issues:
   - Potential secrets or `.env*` files staged
   - Any file under `development_plan/` or `.worktrees/` staged
   - `console.log` in added lines
   - Raw `<img>` tags (must use `next/image`)
   - Unescaped apostrophes in JSX (`react/no-unescaped-entities`)
   - Arbitrary hex color classes (`bg-[#...]`, `text-[#...]`)
   - Em-dash characters in user-visible strings
4. Report pass/fail per check. Do not commit or suggest committing if any blocking check fails.
