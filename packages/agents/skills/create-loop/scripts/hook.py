#!/usr/bin/env python3
"""Put the loop's Process and state into the loop's session on every tick.

/create-loop copies this file unchanged to `.claude/loop/hook.py`. A tick's cron prompt
is its name alone, and these hooks put the rest in: `loop.md`, read from disk on each
tick, and `tick.py`'s output. An Agent can skip loading a Skill, and a tick it runs from
memory of an older Process runs the wrong stages, so nothing here waits on the Agent.

    hook.py install    write the hook entries into .claude/settings.json
    hook.py state      UserPromptSubmit: tick.py's output, on a tick
    hook.py part <n>   UserPromptSubmit and SessionStart: part n of loop.md

Claude Code swaps a hook message over 10,000 characters for a file path and a
2,000-character preview, so loop.md goes in as parts under PART_LIMIT, one hook each,
and the parts arrive in any order because Claude Code runs an event's hooks at once.
It stops a command hook after 60 seconds, so tick.py gets STATE_TIMEOUT.

The Precedent is php#'s maintain tick (.claude/hooks/maintain_tick.py), which runs this
way on a 30-minute cron.
"""
import json
import os
import re
import subprocess
import sys

TICKS = ("Loop tick", "Loop retro")
PART_LIMIT = 9_000
PARTS = 4
STATE_TIMEOUT = 50
HOOK = "hook.py"


def loop_folder(event):
    project = os.environ.get("CLAUDE_PROJECT_DIR") or event.get("cwd", "")
    return os.path.join(project, ".claude", "loop")


def parts(folder):
    """loop.md cut at paragraph breaks into parts of at most PART_LIMIT characters."""
    path = os.path.join(folder, "loop.md")
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read().strip()
    except OSError as error:
        return [f"TICK INPUT MISSING: {path} could not be read: {error}. Fix that before any other step."]
    found, current = [], ""
    for paragraph in text.split("\n\n"):
        if current and len(current) + len(paragraph) + 2 > PART_LIMIT:
            found.append(current)
            current = paragraph
        else:
            current = f"{current}\n\n{paragraph}" if current else paragraph
    return found + [current]


def orchestrator(folder):
    """The loop session's id, as queue.md's `- orchestrator: session <id>` line names it."""
    try:
        with open(os.path.join(folder, "queue.md"), encoding="utf-8") as fh:
            named = re.search(r"^- orchestrator: session ([0-9a-f-]{8,})", fh.read(), re.M)
    except OSError:
        return ""
    return named.group(1) if named else ""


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
    """Write this file's hook entries into .claude/settings.json, replacing any it wrote before."""
    path = os.path.join(project, ".claude", "settings.json")
    try:
        with open(path, encoding="utf-8") as fh:
            settings = json.load(fh)
    except FileNotFoundError:
        settings = {}
    command = f'python3 "$CLAUDE_PROJECT_DIR/.claude/loop/{HOOK}"'
    every_part = [{"type": "command", "command": f"{command} part {n}"} for n in range(1, PARTS + 1)]
    ours = {
        "UserPromptSubmit": [{"type": "command", "command": f"{command} state", "timeout": 60}] + every_part,
        "SessionStart": every_part,
    }
    hooks = settings.setdefault("hooks", {})
    for event, entries in ours.items():
        groups = [group for group in hooks.get(event, [])
                  if not any(f".claude/loop/{HOOK}" in hook.get("command", "") for hook in group.get("hooks", []))]
        hooks[event] = groups + [{"hooks": entries}]
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(settings, fh, indent=2)
        fh.write("\n")
    print(f"Wrote {len(ours['UserPromptSubmit'])} UserPromptSubmit and {PARTS} SessionStart hooks to {path}")
    return 0


def main():
    if sys.argv[1:] == ["install"]:
        return install(os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd())
    try:
        event = json.load(sys.stdin)
    except ValueError:
        return 0
    hook = event.get("hook_event_name", "")
    folder = loop_folder(event)
    prompt = event.get("prompt", "").strip()
    name = prompt.split("\n", 1)[0].strip()
    if hook == "UserPromptSubmit":
        if name not in TICKS:
            return 0
    elif hook == "SessionStart":
        owner = orchestrator(folder)
        if not owner or not event.get("session_id", "").startswith(owner):
            return 0
    else:
        return 0
    if sys.argv[1:] == ["state"]:
        if hook != "UserPromptSubmit":
            return 0
        report = state(folder)
        stages = re.search(r"^STAGES:.*$", report, re.M)
        output = {"hookSpecificOutput": {"hookEventName": hook, "additionalContext": f"=== tick.py ===\n\n{report}"}}
        if stages:
            output["systemMessage"] = stages.group(0)
        json.dump(output, sys.stdout)
        return 0
    if len(sys.argv) != 3 or sys.argv[1] != "part" or not sys.argv[2].isdigit():
        return 0
    found = parts(folder)
    number = int(sys.argv[2])
    if number > len(found):
        return 0
    context = found[number - 1]
    if number == 1:
        if len(found) > PARTS:
            context = (f"TICK INPUT MISSING: loop.md is {len(found)} parts and hook.py injects {PARTS}. Cut loop.md "
                       f"under {PARTS * PART_LIMIT} characters before any other step.\n\n{context}")
        if hook == "UserPromptSubmit" and prompt != name:
            context = (f"TICK INPUT STALE: this tick's prompt is more than `{name}`. CronDelete its job and CronCreate "
                       f"it again with exactly `{name}` as the prompt.\n\n{context}")
    label = f"=== .claude/loop/loop.md, part {number} of {len(found)}, read in part order ==="
    json.dump({"hookSpecificOutput": {"hookEventName": hook, "additionalContext": f"{label}\n\n{context}"}}, sys.stdout)
    return 0


if __name__ == "__main__":
    sys.exit(main())
