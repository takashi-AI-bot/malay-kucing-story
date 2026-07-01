#!/usr/bin/env python3
"""Stop hook: regenerate HANDOFF.md from project state."""

import json
import os
import sys
from datetime import datetime

PROJECT_ROOT = "/Users/melbertmaano/pasea-projects/malay-kucing"
GAPS_FILE = os.path.join(PROJECT_ROOT, ".Codex/.harness-gaps.json")
HANDOFF_FILE = os.path.join(PROJECT_ROOT, "HANDOFF.md")


def read_open_gaps() -> str:
    if not os.path.exists(GAPS_FILE):
        return "(run harness audit to generate gap report)"

    try:
        with open(GAPS_FILE, "r", encoding="utf-8") as handle:
            data = json.load(handle)
    except Exception as exc:
        return f"(error reading gap report: {exc})"

    gaps = [gap for gap in data.get("gaps", []) if gap.get("status") == "open"]
    if not gaps:
        return "(all tracked harness gaps resolved)"

    return "\n".join(
        f"- [{gap['severity']}] {gap['gap_id']}: {gap['title']}" for gap in gaps
    )


def main() -> None:
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    if data.get("stop_hook_active"):
        sys.exit(0)

    content = f"""# HANDOFF — {datetime.now().strftime('%Y-%m-%d %H:%M')}

## Project Intent
Public interactive storybook site for Malay Kucing. Boss first, public second.

## Open Harness Gaps
{read_open_gaps()}

## Resume Command
Continue from project DNA, then work the open checklist before adding new scope.

## Quality Gate
Run `npm run build` before claiming UI work complete.
"""

    with open(HANDOFF_FILE, "w", encoding="utf-8") as handle:
        handle.write(content)


if __name__ == "__main__":
    main()
