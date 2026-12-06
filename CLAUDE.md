@AGENTS.md

## Claude Code specifics

- Project skills live in `.claude/skills/`, symlinked to `.agents/skills/` by `./scripts/install-agent-skills.sh` via the `SessionStart` hook in `.claude/settings.json`. If a skill does not appear in `/skills`, run `./scripts/install-agent-skills.sh` and restart the session.
- Use plan mode before any multi-file restyle.
