#!/bin/bash
# Ralph - Codex/Claude execution loop for Malay Kucing
# Usage: ./ralph.sh [--tool codex|claude] [max_iterations]

set -euo pipefail

TOOL="codex"
MAX_ITERATIONS=10

while [[ $# -gt 0 ]]; do
  case "$1" in
    --tool)
      TOOL="$2"
      shift 2
      ;;
    --tool=*)
      TOOL="${1#*=}"
      shift
      ;;
    *)
      if [[ "$1" =~ ^[0-9]+$ ]]; then
        MAX_ITERATIONS="$1"
      fi
      shift
      ;;
  esac
done

if [[ "$TOOL" != "codex" && "$TOOL" != "claude" ]]; then
  echo "Error: --tool must be 'codex' or 'claude'."
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PRD_FILE="$SCRIPT_DIR/prd.json"
PROGRESS_FILE="$SCRIPT_DIR/progress.txt"
PROMPT_FILE="$SCRIPT_DIR/ralph-prompt.md"

if [[ ! -f "$PRD_FILE" ]]; then
  echo "Missing prd.json"
  exit 1
fi

if [[ ! -f "$PROMPT_FILE" ]]; then
  echo "Missing ralph-prompt.md"
  exit 1
fi

if [[ ! -f "$PROGRESS_FILE" ]]; then
  cat > "$PROGRESS_FILE" <<'EOF'
# Ralph Progress Log
Started: auto-created

## Codebase Patterns
- Story execution source of truth lives in `prd.json`, `progress.txt`, and git commits.
- Build gate is `npm run build`.

---
EOF
fi

echo "Starting Ralph - Tool: $TOOL - Max iterations: $MAX_ITERATIONS"

for i in $(seq 1 "$MAX_ITERATIONS"); do
  echo ""
  echo "==============================================================="
  echo "  Ralph Iteration $i of $MAX_ITERATIONS ($TOOL)"
  echo "==============================================================="

  if [[ "$TOOL" == "codex" ]]; then
    codex exec \
      --dangerously-bypass-approvals-and-sandbox \
      --dangerously-bypass-hook-trust \
      -C "$SCRIPT_DIR" \
      - < "$PROMPT_FILE" 2>&1 | tee /dev/stderr || true
  else
    claude --dangerously-skip-permissions --print < "$PROMPT_FILE" 2>&1 | tee /dev/stderr || true
  fi

  # Terminal condition is prd.json state, not grepped output text —
  # the prompt file itself contains the literal "<promise>COMPLETE</promise>"
  # string as an instruction example, so grepping raw output false-positives
  # even on a failed iteration that just echoed the prompt back.
  REMAINING=$(jq '[.userStories[] | select(.passes != true)] | length' "$PRD_FILE")
  if [[ "$REMAINING" -eq 0 ]]; then
    echo ""
    echo "Ralph completed all tasks!"
    echo "Completed at iteration $i of $MAX_ITERATIONS"
    exit 0
  fi

  echo "Iteration $i complete. Continuing..."
  sleep 2
done

echo ""
echo "Ralph reached max iterations ($MAX_ITERATIONS) without completing all tasks."
echo "Check $PROGRESS_FILE for status."
exit 1
