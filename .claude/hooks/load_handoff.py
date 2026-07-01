#!/usr/bin/env python3
"""SessionStart hook: emit a compact HANDOFF summary if present."""

import json
from pathlib import Path

HANDOFF = Path("/Users/melbertmaano/pasea-projects/malay-kucing/HANDOFF.md")

if HANDOFF.exists():
    lines = HANDOFF.read_text(encoding="utf-8").splitlines()[:12]
    summary = "\n".join(lines)
    print(json.dumps({"hookSpecificOutput": {"additionalContext": summary}}))
