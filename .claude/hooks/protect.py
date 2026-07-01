#!/usr/bin/env python3
"""PreToolUse guard for destructive commands and immutable project files."""

import json
import re
import sys

BASH_DENY_PATTERNS = [
    (r"rm\s+-rf\s+/", "rm -rf / is forbidden"),
    (r"rm\s+-rf\s+\.", "rm -rf . is forbidden"),
    (r"git\s+push\s+.*--force", "force push is forbidden"),
    (r"git\s+reset\s+--hard", "git reset --hard is forbidden"),
    (r"git\s+clean\s+-f", "git clean -f is forbidden"),
]

IMMUTABLE_PATHS = [
    "memory/",
    ".Codex/project-dna.md",
    ".claude/settings.json",
    "AGENTS.md",
]


def deny(reason: str) -> None:
    print(json.dumps({"permissionDecision": "deny", "reason": f"GUARD: {reason}"}))
    sys.exit(0)


def main() -> None:
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    tool = data.get("tool_name", "")
    payload = data.get("tool_input", {})

    if tool == "Bash":
        command = payload.get("command", "")
        for pattern, reason in BASH_DENY_PATTERNS:
            if re.search(pattern, command, re.IGNORECASE):
                deny(reason)

    if tool in ("Write", "Edit", "MultiEdit", "NotebookEdit"):
        path = payload.get("file_path", "")
        for immutable in IMMUTABLE_PATHS:
            if immutable in path:
                deny(f"{path} is immutable by default")


if __name__ == "__main__":
    main()
