#!/bin/bash
set -euo pipefail

# Read the hook payload (JSON) from stdin.
INPUT=$(cat)

# Extract the "toolName" field from the payload.
TOOL_NAME=$(printf '%s' "$INPUT" | sed -n 's/.*"toolName"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')

# Only format when a file was created or edited.
if [ "$TOOL_NAME" = "create" ] || [ "$TOOL_NAME" = "edit" ]; then
  npx prettier --write .
fi
