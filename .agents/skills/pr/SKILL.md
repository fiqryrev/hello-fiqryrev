---
name: pr
description: >
  Open a GitHub pull request against main with validation results, file summary,
  and convention checklist. Use when a feature branch is ready for review.
---

# Create Pull Request

Create a GitHub pull request following the rules in `AGENTS.md`.

## Procedure

1. Verify GitHub CLI authentication (`gh auth status`) and branch state (`git status`, `git branch --show-current`, `git fetch origin`).
2. Confirm there are no uncommitted changes and that all commits on the branch are reviewed (`git log origin/main..HEAD --oneline`, `git diff origin/main...HEAD --stat`).
3. Run all quality gates:
   - `npm run lint` (zero warnings)
   - `npm run type-check`
   - `npm run test`
   - `npm run build`
   - `./scripts/check-agent-config.sh`
4. Push the branch without force (`git push -u origin <branch>`) only after explicit user authorization.
5. Create the pull request against `main` with `gh pr create --base main`:
   - Title: conventional commit format (`<type>: <subject>`).
   - Body: summary of changes, files touched, verification commands and results, what was not verified, and any PRD IDs closed.
   - Include no exact former-employer figures, client names, or secrets in PR text.
6. Return the PR URL and stop. Never merge the PR yourself.
