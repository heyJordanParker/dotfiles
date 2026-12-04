#!/usr/bin/env python3
"""Transition session state to "execute" after plan approval."""

import sys

from lib.event import field, read_event
from lib.session_mode import is_dispatched
from lib.session_state import merge_state

BINDING = {
    "events": {"PostToolUse": ["ExitPlanMode"]},
    "timeout": 5,
    "harness": "claude",
}


def main():
    event = read_event()
    session_id = field(event, "session_id", "")
    if not session_id or is_dispatched(event):
        return 0
    merge_state(session_id, {"state": "execute"})
    return 0


if __name__ == "__main__":
    sys.exit(main())
