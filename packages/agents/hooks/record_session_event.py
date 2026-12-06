#!/usr/bin/env python3
"""Record a session's start and its mode, driving the session_state store.

Replaces the inline jq blocks that used to live in settings.json. Claude Code hands
this hook the SessionStart event JSON on stdin; the hook reads it once and drives
the existing store to record the session, its transcript path, and its mode.

The store is driven in-process (its cmd_* functions imported directly). The hook
never blocks: it returns 0 on every path, including malformed/empty payloads and a
missing session id.
"""

import sys

from lib.event import field, read_event
from lib.session_mode import declared_mode, is_launched_by_cmod
from lib.session_state import cmd_start, load_state, merge_state

LAUNCH_SOURCES = ("startup", "resume")

BINDING = {
    "events": {
        "SessionStart": [],
    },
    "harness": "all",
}


def main():
    event = read_event()
    if field(event, "hook_event_name", "") != "SessionStart":
        return 0
    session_id = field(event, "session_id", "")
    if session_id:
        cmd_start([session_id, "--transcript-path", field(event, "transcript_path", "")])
        typed = load_state(session_id).get("mode_typed") is True
        if is_launched_by_cmod() and field(event, "source", "") in LAUNCH_SOURCES and not typed:
            merge_state(session_id, {"mode": "build", "mode_typed": True, "state": "execute"})
        elif not typed:
            merge_state(session_id, {"mode": declared_mode(event), "mode_typed": False})
    return 0


if __name__ == "__main__":
    sys.exit(main())
