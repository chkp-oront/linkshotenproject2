#!/bin/bash
# new-skill.sh — scaffold a new skill directory with a SKILL.md template.
#
# Usage: ./new-skill.sh <skill-name> ["short description"]
#
# Creates .agents/skills/<skill-name>/SKILL.md relative to the repository root.
set -euo pipefail

NAME="${1:-}"
DESCRIPTION="${2:-Describe what this skill does and when to use it.}"

if [ -z "$NAME" ]; then
  echo "Usage: $0 <skill-name> [\"short description\"]" >&2
  exit 1
fi

# Enforce kebab-case names.
if ! printf '%s' "$NAME" | grep -Eq '^[a-z0-9]+(-[a-z0-9]+)*$'; then
  echo "Error: skill name must be kebab-case (e.g. my-skill), got: $NAME" >&2
  exit 1
fi

# Resolve repository root (two levels up from this script's skill dir).
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"
SKILL_DIR="$REPO_ROOT/.agents/skills/$NAME"

if [ -e "$SKILL_DIR" ]; then
  echo "Error: $SKILL_DIR already exists." >&2
  exit 1
fi

mkdir -p "$SKILL_DIR"

cat > "$SKILL_DIR/SKILL.md" <<EOF
---
name: $NAME
description: >-
  $DESCRIPTION Use when the user mentions "<trigger phrase>", "<another
  phrase>", or asks to "<do X>".
---

# $NAME

Describe the concise, actionable guidance the agent should follow when this
skill is triggered.
EOF

echo "Created $SKILL_DIR/SKILL.md"
echo "Next: edit the description trigger phrases and body, then restart the CLI."
