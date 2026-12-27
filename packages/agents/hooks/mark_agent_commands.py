#!/usr/bin/env python3
"""Mark each command an agent runs with its session's id, so our rm in .zshenv can tell it from a person's `!`."""

import shlex
import sys

from lib import feedback
from lib.event import field, read_event

BINDING = {
    "events": {"PreToolUse": ["Bash"]},
    "timeout": 5,
    "harness": "all",
}

# codex lets an agent pick bash or sh, which have the system's rm in place of ours.
OUR_RM = """[ -n "$ZSH_VERSION" ] || rm() { zsh -c 'rm "$@"' rm "$@"; }"""


def main():
    event = read_event()
    session, command = field(event, "session_id"), field(event, "tool_input.command")
    if not (session and isinstance(session, str) and command and isinstance(command, str)):
        return 0
    marked = "export AGENT_COMMAND=%s; %s; %s" % (shlex.quote(session), OUR_RM, command)
    return feedback.updated_input("PreToolUse", {**event["tool_input"], "command": marked})


if __name__ == "__main__":
    sys.exit(main())
