"""Contracts for running several quick hooks in one process."""

import json
import os
import subprocess
import sys

from conftest import PY_HOOKS

RUNNER = os.path.join(PY_HOOKS, "combine_hooks.py")


def run(members, event, path=None):
    env = {**os.environ, "PYTHONPATH": str(path)} if path else None
    return subprocess.run([sys.executable, RUNNER, *members], input=json.dumps(event),
                          capture_output=True, text=True, timeout=30, env=env)


def test_every_member_refusal_reaches_the_agent(tmp_path):
    """Pins a refusal lost when one runner answers for several guards."""
    (tmp_path / "refuse_every_call.py").write_text(
        "from lib import feedback\n"
        "def main():\n"
        "    return feedback.block('refuse_every_call', 'Refused.')\n")
    event = {"hook_event_name": "PreToolUse", "tool_name": "Agent", "cwd": "/tmp",
             "tool_input": {"isolation": "worktree"}}

    result = run(["refuse_every_call", "block_worktree_isolation"], event, tmp_path)

    assert result.returncode == 2
    assert "refuse_every_call_agent" in result.stderr
    assert "block_worktree_isolation_agent" in result.stderr


def test_a_crashing_member_leaves_the_others_deciding(tmp_path):
    """Pins one broken hook disabling every other check in its group."""
    event = {"hook_event_name": "PreToolUse", "tool_name": "EnterWorktree", "cwd": "/tmp",
             "tool_input": {}}

    result = run(["missing_module", "block_worktree_isolation"], event)

    assert result.returncode == 2
    assert "block_worktree_isolation_agent" in result.stderr
    assert "missing_module" in result.stderr
