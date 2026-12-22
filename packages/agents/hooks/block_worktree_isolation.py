#!/usr/bin/env python3
"""Hold every session and subagent in the folder its session started in.

Two surfaces make a throwaway worktree: the EnterWorktree tool, and an Agent
dispatch carrying isolation: "worktree". One policy, so one gate.
"""

import sys

from lib import feedback
from lib.event import field, read_event

BINDING = {
    "events": {"PreToolUse": ["EnterWorktree", "Agent"]},
    "timeout": 5,
    "harness": "claude",
}

MSG = """BLOCKED: %s is BANNED.

### Work in the folder your session started in
A session and its subagents share that folder, so each sees the others' files.
A throwaway worktree hides them. Each builder is a session with its own lasting
worktree, as collaboration.md says, and its orchestrator starts it there."""


def main():
    event = read_event()
    if field(event, "tool_name", "") == "EnterWorktree":
        return feedback.block("block_worktree_isolation", MSG % "EnterWorktree")
    if field(event, "tool_input.isolation", "") == "worktree":
        return feedback.block("block_worktree_isolation", MSG % 'isolation: "worktree"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
