#!/usr/bin/env bash
#
# check-agent-config.sh
#
# Verifies single-source-of-truth invariants for agent rules, skill bridges,
# tool mirrors, and worktree-pr-harness settings.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
AGENTS_FILE="${REPO_ROOT}/AGENTS.md"
CLAUDE_FILE="${REPO_ROOT}/CLAUDE.md"
LEGACY_CLAUDE_FILE="${REPO_ROOT}/.claude/CLAUDE.md"
GEMINI_SETTINGS="${REPO_ROOT}/.gemini/settings.json"
GEMINI_MIRROR="${REPO_ROOT}/GEMINI.md"
HARNESS_CONFIG="${REPO_ROOT}/.agents/skills/worktree-pr-harness/config.json"
MAX_AGENTS_BYTES=32768

fail() {
  echo "FAIL: $1" >&2
  exit 1
}

# 1. Skill bridges must be in sync
"${REPO_ROOT}/scripts/install-agent-skills.sh" --check

# 2. AGENTS.md must exist and stay under Codex project_doc_max_bytes (32 KiB)
[[ -f "$AGENTS_FILE" ]] || fail "AGENTS.md is missing"
agents_bytes="$(wc -c < "$AGENTS_FILE" | tr -d ' ')"
if (( agents_bytes >= MAX_AGENTS_BYTES )); then
  fail "AGENTS.md is ${agents_bytes} bytes (limit: ${MAX_AGENTS_BYTES} bytes)"
fi
echo "ok   AGENTS.md (${agents_bytes}/${MAX_AGENTS_BYTES} bytes)"

# 3. Root CLAUDE.md must import @AGENTS.md and not @.claude/CLAUDE.md
[[ -f "$CLAUDE_FILE" ]] || fail "CLAUDE.md is missing"
grep -qx '@AGENTS\.md' "$CLAUDE_FILE" || fail "CLAUDE.md must contain @AGENTS.md"
if grep -q '@\.claude/CLAUDE\.md' "$CLAUDE_FILE"; then
  fail "CLAUDE.md must not import @.claude/CLAUDE.md"
fi
echo "ok   CLAUDE.md imports @AGENTS.md only"

# 4. No second rules file at .claude/CLAUDE.md
if [[ -e "$LEGACY_CLAUDE_FILE" ]]; then
  fail ".claude/CLAUDE.md still exists; archive or remove it so AGENTS.md is the only rules file"
fi
echo "ok   .claude/CLAUDE.md absent"

# 5. Gemini CLI config or GEMINI.md mirror must point to AGENTS.md
if [[ -e "$GEMINI_MIRROR" || -L "$GEMINI_MIRROR" ]]; then
  if [[ -L "$GEMINI_MIRROR" ]]; then
    resolved_mirror="$(cd "$(dirname "$GEMINI_MIRROR")" && realpath "$(readlink "$GEMINI_MIRROR")" 2>/dev/null || true)"
    resolved_agents="$(realpath "$AGENTS_FILE")"
    [[ "$resolved_mirror" == "$resolved_agents" ]] || fail "GEMINI.md symlink does not resolve to AGENTS.md"
    echo "ok   GEMINI.md symlink -> AGENTS.md"
  else
    cmp -s "$GEMINI_MIRROR" "$AGENTS_FILE" || fail "GEMINI.md is not byte-identical to AGENTS.md"
    echo "ok   GEMINI.md matches AGENTS.md"
  fi
fi

[[ -f "$GEMINI_SETTINGS" ]] || fail ".gemini/settings.json is missing"
node -e '
  const fs = require("node:fs");
  const cfg = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  const fn = cfg?.context?.fileName;
  const ok = fn === "AGENTS.md" || (Array.isArray(fn) && fn.includes("AGENTS.md"));
  if (!ok) process.exit(1);
' "$GEMINI_SETTINGS" || fail ".gemini/settings.json must set context.fileName to AGENTS.md"
echo "ok   .gemini/settings.json points to AGENTS.md"

# 6. Harness config.json must be valid and contain runner, baseBranch, remote, and phase models
[[ -f "$HARNESS_CONFIG" ]] || fail ".agents/skills/worktree-pr-harness/config.json is missing"
HARNESS_MODELS="$(node -e '
  const fs = require("node:fs");
  const cfg = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  if (!cfg.runner || !cfg.baseBranch || !cfg.remote) process.exit(1);
  const p = cfg?.models?.planning;
  const e = cfg?.models?.execution;
  if (!p?.model || !p?.reasoning || !p?.sandbox || !e?.model || !e?.reasoning || !e?.sandbox) process.exit(1);
  console.log(p.model);
  console.log(e.model);
' "$HARNESS_CONFIG")" || fail "Invalid harness config in .agents/skills/worktree-pr-harness/config.json"
echo "ok   harness config.json valid"

# 7. Harness model names must not appear outside config.json, harness tests, or _archive/
while IFS= read -r model_name; do
  [[ -n "$model_name" ]] || continue
  matches="$(git -C "$REPO_ROOT" grep -n -F "$model_name" -- \
    ':!.agents/skills/worktree-pr-harness/config.json' \
    ':!scripts/worktree-pr-harness.test.ts' \
    ':!**/_archive/**' || true)"
  if [[ -n "$matches" ]]; then
    echo "$matches" >&2
    fail "Harness model '${model_name}' found outside config.json"
  fi
done <<< "$HARNESS_MODELS"
echo "ok   harness model names live only in config.json"
