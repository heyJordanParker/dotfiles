#!/usr/bin/env python3
"""Put the agent back on a Skill it used: after a compaction, or a distance the Skill sets.

After a compaction Claude Code restores a used Skill only as background text, cut at
5,000 tokens, so every Skill in use is named again and its next use loads it whole.
settings.json runs the hook for that event alone, because it reads the whole
conversation that just closed.

A Skill whose steps get looser as a session runs asks for its own order, in its own
frontmatter, in any project:

    hooks:
      PostToolBatch:
        - hooks:
            - type: command
              command: python3 ~/.agents/hooks/reload_stale_skills.py <name> <turns>

Claude Code runs a Skill's own hooks only in a session that used it, so every other
session waits for nothing. A turn is one percent of a 100-turn window, and the hook
reads back no further than the distance the Skill gave. The order counts as a use, so
a Skill is named once per distance. Claude only: the transcript shape is Claude's.
"""

import json
import os
import subprocess
import sys

from lib import feedback, frontmatter, transcript
from lib.event import field, read_event

BINDING = {
    "events": {"SessionStart": ["compact"]},
    "harness": "claude",
}

# One turn of the 100-turn window: 10k tokens of conversation, counted as characters
# at the standard four per token, because the transcript carries text.
TURN_CHARS = 40000

COMPACT_PREAMBLE = ("### Use the Skills the compaction cut\n"
                    "The compaction kept these Skills only as background text, cut short. "
                    "They still govern this session.")

SKILLS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "skills")


def skill_file(name):
    """The SKILL.md the harness loads for /<name>.

    A personal Skill wins over a project's own one of the same name, as it does in
    Claude Code, and a project ships its Skills under `.claude/skills` in the folder
    the harness names as `CLAUDE_PROJECT_DIR`.
    """
    personal = os.path.join(SKILLS_DIR, name, "SKILL.md")
    project = os.environ.get("CLAUDE_PROJECT_DIR", "")
    if os.path.isfile(personal) or not project:
        return personal
    return os.path.join(project, ".claude", "skills", name, "SKILL.md")


def _skill_disables_model_invocation(name):
    """True when the Skill's SKILL.md sets `disable-model-invocation: true`.

    The Skill tool refuses such a Skill, so an order to use it dead-ends.
    """
    try:
        with open(skill_file(name), encoding="utf-8") as fh:
            declared = frontmatter.declared(fh.read(), "disable-model-invocation")
    except OSError:
        return False
    return (declared or "").lower() == "true"


def in_use(recs):
    """The Skills the architect typed or the agent used in these records.

    An order of this hook's own is not a use: a Skill the agent stops obeying falls
    out at the next compaction instead of being carried forever. A Skill the agent
    cannot use through the Skill tool is left out, or the order dead-ends.
    """
    return [name for name in transcript.skill_arrivals(recs, orders=False)
            if not _skill_disables_model_invocation(name)]


def reload_directive(skills):
    """The order that makes each in-use Skill live again after a compaction.

    It keeps the `Use /a, /b now` shape `transcript.ordered_skills` reads, and asks
    for the Skill to be loaded, not acted on: the work a Skill governs, such as a
    commit, waits until that work comes up.
    """
    if len(skills) == 1:
        return "Use %s now to load it again, and follow it when its work comes up." % skills[0]
    return ("Use %s now to load them again, and follow each one when its work comes up."
            % ", ".join(skills))


def recall_is_on(session_id):
    """Whether totalrecall rebuilds this session's every request from its own view.

    Such a request holds no Skill text from an earlier turn on either side of a
    compaction, so nothing was cut. totalrecall alone resolves recall and writes
    the answer to the session's metadata as `totalrecall.status`, the way a
    Kubernetes controller alone writes `.status`. `cmod sessions read state` reads
    it from this computer's history store without reaching cmod serve.
    """
    try:
        state = json.loads(subprocess.run(
            ["cmod", "sessions", "read", "state", session_id, "--json"],
            capture_output=True, text=True, timeout=1, check=True).stdout)
        status = state["metadata"]["metadata"]["totalrecall"]["status"]
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError):
        return False
    return status != "off"


def compact_order(recs, session_id):
    """Every Skill in use, named again in one block after a compaction."""
    if recall_is_on(session_id):
        return 0
    names = in_use(recs)
    if names:
        feedback.context("reload_stale_skills", "SessionStart",
                         COMPACT_PREAMBLE + "\n\n" + reload_directive(["/" + n for n in names]))
    return 0


def is_overdue(path, name, turns):
    """Whether `turns` of conversation ran since the Skill was last used or ordered.

    A Skill used before the last compaction is not overdue: the compaction's own
    order already named it.
    """
    distance = 0
    for record, length in transcript.newest_first(path):
        if name in transcript.skill_arrivals([record]):
            return False
        distance += length
        if distance >= turns * TURN_CHARS:
            return True
    return False


def main():
    event = read_event()

    # A dispatched agent gets its Skills at dispatch, and its Process is the one its
    # founding prompt named, not the session's.
    session_id = field(event, "session_id", "")
    if not session_id or field(event, "agent_id", ""):
        return 0

    path = field(event, "transcript_path", "")
    if len(sys.argv) == 3:
        name, turns = sys.argv[1], int(sys.argv[2])
        if is_overdue(path, name, turns):
            feedback.context("reload_stale_skills", field(event, "hook_event_name", ""),
                             "Use /%s now, before anything else, so its contract governs this turn."
                             % name)
        return 0

    if field(event, "source", "") != "compact":
        return 0
    return compact_order(transcript.records(path), session_id)


if __name__ == "__main__":
    sys.exit(main())
