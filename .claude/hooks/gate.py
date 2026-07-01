#!/usr/bin/env python3
"""Stop hook gate: block finish if the Vite build fails."""

import json
import subprocess
import sys

PROJECT_ROOT = "/Users/melbertmaano/pasea-projects/malay-kucing"
GATE_COMMANDS = [["npm", "run", "build"]]


def main() -> None:
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    if data.get("stop_hook_active"):
        sys.exit(0)

    failures = []
    for command in GATE_COMMANDS:
        result = subprocess.run(command, capture_output=True, text=True, cwd=PROJECT_ROOT)
        if result.returncode != 0:
            output = (result.stdout + result.stderr).strip()[-2000:]
            failures.append(f"FAILED: {' '.join(command)}\n{output}")

    if failures:
        print(
            json.dumps(
                {
                    "decision": "block",
                    "reason": "GATE FAILED — fix before finishing:\n\n" + "\n\n".join(failures),
                }
            )
        )


if __name__ == "__main__":
    main()
