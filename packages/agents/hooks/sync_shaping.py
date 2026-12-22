#!/usr/bin/env python3
"""Shaping ripple-check reminder on .md writes."""

import os
import sys

from lib import feedback
from lib.event import field, read_event

BINDING = {
    "events": {"PostToolUse": ["Write", "Edit"]},
    "timeout": 5,
    "harness": "all",
}

SHAPING_MSG = """Shaping ripple check:
- Changed Requirements? → update Fit Check + any Gaps, Open Questions by Part
- Changed Shape (A, B...) Parts? → update Fit Check + any Gaps, Open Questions by Part
- Changed Boundaries? → check the design still respects them
- Changed Work Streams Detail? → update Work Streams Mermaid"""

def main():
    event = read_event()
    f = field(event, "tool_input.file_path", "")
    if not (f.endswith(".md") and os.path.isfile(f)):
        return 0
    try:
        with open(f, encoding="utf-8", errors="replace") as fh:
            header = []
            for _ in range(5):
                line = fh.readline()
                if not line:
                    break
                header.append(line.rstrip("\n"))
    except Exception:
        return 0
    if any(line.startswith("shaping: true") for line in header):
        return feedback.context("sync_shaping", "PostToolUse", SHAPING_MSG)
    return 0


if __name__ == "__main__":
    sys.exit(main())
