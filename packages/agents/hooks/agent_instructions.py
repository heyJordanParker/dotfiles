#!/usr/bin/env python3
"""Give a folder agent's INSTRUCTIONS.md to every session and subagent running it.

An agent is a folder: AGENT.md holds only its front matter, so Claude Code keeps
its own system prompt, and INSTRUCTIONS.md beside it holds the agent's
instructions. Claude Code names the running agent as `agent_type` at startup,
/clear, compaction, a resume that names `--agent`, and each subagent's start, so
this hook answers each with the instructions, every `@` import expanded the way
Claude Code expands a CLAUDE.md's. A plain resume or fork names no agent and
keeps the note the session already holds, as it keeps CLAUDE.md.
"""

import os
import re
import sys

from lib import agent_definition, feedback
from lib.event import agent_name, field, read_event

BINDING = {
    "events": {"SessionStart": ["startup", "clear", "compact", "resume"], "SubagentStart": []},
    "harness": "claude",
    "roots": "all",
    "standalone": True,
}

NAME = "agent_instructions"

PREAMBLE = ("Agent instructions are shown below. Be sure to adhere to these instructions. "
            "IMPORTANT: These instructions OVERRIDE any default behavior and you MUST follow "
            "them exactly as written.")

LIMIT = 9_500

MAX_DEPTH = 4

IMPORT = re.compile(r"(?:^|\s)@((?:[^\s\\]|\\ )+)")

FENCE = re.compile(r"^\s*(```|~~~)")

CODE_SPAN = re.compile(r"`[^`]*`")

COMMENT = re.compile(r"<!--.*?-->\n?", re.S)


def instructions_of(definition):
    if os.path.basename(definition) != "AGENT.md":
        return ""
    path = os.path.join(os.path.dirname(definition), "INSTRUCTIONS.md")
    return path if os.path.isfile(path) else ""


def project_of(definition):
    marker = os.sep + os.path.join(".claude", "agents") + os.sep
    return definition.split(marker)[0] if marker in definition else ""


def without_comments(text):
    out, prose, fenced = [], [], False
    for line in text.splitlines(keepends=True):
        if FENCE.match(line):
            if not fenced:
                out.append(COMMENT.sub("", "".join(prose)))
                prose = []
            fenced = not fenced
            out.append(line)
        elif fenced:
            out.append(line)
        else:
            prose.append(line)
    out.append(COMMENT.sub("", "".join(prose)))
    return "".join(out)


def imports_in(text):
    found, fenced = [], False
    for line in text.splitlines():
        if FENCE.match(line):
            fenced = not fenced
            continue
        if fenced:
            continue
        found.extend(match.replace("\\ ", " ") for match in IMPORT.findall(CODE_SPAN.sub("", line)))
    return found


def resolve(target, beside):
    if target.startswith("~/"):
        return os.path.join(os.path.expanduser("~"), target[2:])
    return target if os.path.isabs(target) else os.path.join(beside, target)


def within(path, root):
    return os.path.realpath(path).startswith(os.path.realpath(root) + os.sep)


def shared(path):
    return os.path.abspath(path).startswith(os.path.join(os.path.expanduser("~"), ".agents") + os.sep)


def files_from(path, project, depth=0, seen=None):
    seen = set() if seen is None else seen
    real = os.path.realpath(path)
    if real in seen or not os.path.isfile(path):
        return []
    if project and not within(path, project) and not shared(path):
        return []
    seen.add(real)
    with open(path, encoding="utf-8") as fh:
        text = without_comments(fh.read())
    files = [(path, text.rstrip("\n"))]
    if depth < MAX_DEPTH:
        for target in imports_in(text):
            files.extend(files_from(resolve(target, os.path.dirname(path)), project, depth + 1, seen))
    return files


def body_of(name, files):
    limit = feedback.CONTEXT_LIMIT - feedback.width(feedback.wrap(NAME, ""))
    blocks = ["Contents of %s (%s's instructions):\n\n%s" % (path, name, text) for path, text in files]
    reads = ["Read %s now: it is part of your instructions and did not fit here." % path for path, _ in files]
    total = sum(feedback.width(text) for _, text in files)
    cut = [] if total < LIMIT else [
        "Your instructions hold {:,} characters. A session start shows them whole only under {:,}, "
        "so cut them under {:,} with /agent-instructions.".format(total, LIMIT, LIMIT)]
    for shown in range(len(files), -1, -1):
        body = "\n\n".join([PREAMBLE] + blocks[:shown] + reads[shown:] + (cut if shown < len(files) else []))
        if feedback.width(body) <= limit:
            return body
    return "\n\n".join([PREAMBLE] + reads + cut)


def main():
    event = read_event()
    name = agent_name(event)
    path = instructions_of(agent_definition.definition_path(name))
    if not path:
        return 0
    files = files_from(path, project_of(path))
    return feedback.context(NAME, field(event, "hook_event_name", "SessionStart"), body_of(name, files))


if __name__ == "__main__":
    sys.exit(main())
