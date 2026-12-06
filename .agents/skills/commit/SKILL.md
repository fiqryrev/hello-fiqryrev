---
name: commit
description: >
  Create a conventional git commit after running repository quality and security
  checks. Use when staging and committing verified changes.
---

# Commit

Create a conventional git commit following the rules in `AGENTS.md`.

## Procedure

1. Inspect repository state:
   - `git status`
   - `git diff --staged`
   - `git diff`
   - `git log --oneline -5`
2. Stage only intended files with `git add <files>`.
   - Never stage `.env*`, secrets, credentials, `.next/`, `node_modules/`, `*.tsbuildinfo`, `.worktrees/`, or `development_plan/`.
3. Run quality gates before committing:
   - `npm run lint` (zero warnings)
   - `npm run type-check`
   - `npm run test`
   - `npm run build`
   - `./scripts/check-agent-config.sh`
4. Scan staged changes for secrets, hardcoded API URLs, and `console.log`. Stop if any blocking check fails.
5. Commit using conventional commit format:
   - `<type>: <subject>` (imperative mood, lowercase, no trailing period, max 72 chars)
   - Types: `feat`, `fix`, `docs`, `refactor`, `style`, `chore`, `perf`
   - Include any attribution lines required by the active harness.
6. Verify with `git status`.

## Rules

- Never use `--no-verify` or skip hooks.
- Never amend pushed commits without explicit user request.
- Never commit without user authorization.
