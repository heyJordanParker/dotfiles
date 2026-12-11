#!/usr/bin/env python3
"""Put the loop's whole Process and state into the loop's session on every tick.

/create-loop copies this file unchanged to `.claude/loop/hook.py`. A tick's cron prompt
is its name alone, and this hook puts the rest in, as one message: `loop.md`, read from
disk on each tick, then `tick.py`'s short status report. An Agent can skip loading a
Skill, and a tick it runs from memory of an older Process runs the wrong stages, so
nothing here waits on the Agent. Any prompt that is not a tick gets nothing.

    hook.py install    write the hook entry into .claude/settings.json
    hook.py            UserPromptSubmit: loop.md and tick.py's output, on a tick

Claude Code swaps a hook message over 10,000 characters for a file path and a
2,000-character preview, so a message over LIMIT carries only the error that says to cut
loop.md. It stops a command hook after 60 seconds, so tick.py gets STATE_TIMEOUT.

The Precedent is php#'s maintain tick (.claude/hooks/maintain_tick.py), which runs this
way on a 30-minute cron.
"""
import json
import os
import re
import subprocess
import sys

TICKS = ("Loop tick", "Loop retro")
LIMIT = 10_000
STATE_TIMEOUT = 50
HOOK = "hook.py"


def process(folder):
    path = os.path.join(folder, "loop.md")
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read().strip()
    except OSError as error:
        return f"TICK INPUT MISSING: {path} could not be read: {error}. Fix that before any other step."


def state(folder):
    script = os.path.join(folder, "tick.py")
    try:
        run = subprocess.run([sys.executable, script], capture_output=True, text=True,
                             timeout=STATE_TIMEOUT, cwd=os.path.dirname(os.path.dirname(folder)))
    except subprocess.TimeoutExpired:
        return f"TICK INPUT MISSING: tick.py took over {STATE_TIMEOUT} s. Fix tick.py before any other step."
    if run.returncode:
        return f"TICK INPUT MISSING: tick.py exited {run.returncode}: {run.stderr.strip()[-400:]}. Fix tick.py first."
    return run.stdout.strip()


def install(project):
    """Write this file's hook entry into .claude/settings.json, replacing any it wrote before."""
    path = os.path.join(project, ".claude", "settings.json")
    try:
        with open(path, encoding="utf-8") as fh:
            settings = json.load(fh)
    except FileNotFoundError:
        settings = {}
    ours = {"type": "command", "command": f'python3 "$CLAUDE_PROJECT_DIR/.claude/loop/{HOOK}"', "timeout": 60}
    hooks = settings.setdefault("hooks", {})
    for event in ("UserPromptSubmit", "SessionStart"):
        groups = [group for group in hooks.get(event, [])
                  if not any(f".claude/loop/{HOOK}" in hook.get("command", "") for hook in group.get("hooks", []))]
        hooks[event] = groups
        if not groups:
            del hooks[event]
    hooks["UserPromptSubmit"] = hooks.get("UserPromptSubmit", []) + [{"hooks": [ours]}]
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(settings, fh, indent=2)
        fh.write("\n")
    print(f"Wrote 1 UserPromptSubmit hook to {path}")
    return 0


def main():
    if sys.argv[1:] == ["install"]:
        return install(os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd())
    try:
        event = json.load(sys.stdin)
    except ValueError:
        return 0
    prompt = event.get("prompt", "").strip()
    name = prompt.split("\n", 1)[0].strip()
    if event.get("hook_event_name") != "UserPromptSubmit" or name not in TICKS:
        return 0
    project = os.environ.get("CLAUDE_PROJECT_DIR") or event.get("cwd", "")
    folder = os.path.join(project, ".claude", "loop")
    report = state(folder)
    context = f"=== .claude/loop/loop.md ===\n\n{process(folder)}\n\n=== tick.py ===\n\n{report}"
    if prompt != name:
        context = (f"TICK INPUT STALE: this tick's prompt is more than `{name}`. CronDelete its job and CronCreate "
                   f"it again with exactly `{name}` as the prompt.\n\n{context}")
    if len(context) > LIMIT:
        context = (f"TICK INPUT TOO LONG: loop.md and tick.py's report come to {len(context)} characters, and a "
                   f"hook message holds {LIMIT}. Cut loop.md, or shorten tick.py's report, before any other step."
                   f"\n\n=== tick.py ===\n\n{report[:2000]}")
    output = {"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": context}}
    stages = re.search(r"^STAGES:.*$", report, re.M)
    if stages:
        output["systemMessage"] = stages.group(0)
    json.dump(output, sys.stdout)
    return 0


if __name__ == "__main__":
    sys.exit(main())
