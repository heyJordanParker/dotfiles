#!/usr/bin/env python3
"""Put the agent back on a governing Skill it has run past, before every model request.

A Skill's steps hold at the start of a session and get looser as it runs. The text
is still in the conversation the whole time. The harness answers a second use with
`instructions unchanged`, so nothing has been lost. What decays is adherence, and
what fixes it is being told to use the Process again, which is what the architect
does by hand when he repeats the Skill.

The model is called after a prompt arrives or after a tool batch resolves, and the
hook runs on both, so a session the architect walked away from is measured the same
as one he types into: 70% of every transcript byte sits between two of his prompts,
and the turns in between are task notifications, SendMessage deliveries and tool
batches. A compaction gets its own order, because the harness restores a used Skill
only as background text, cut at 5,000 tokens: every Skill in use is named again so
its next use is a live invocation. Claude only: PostToolBatch is Claude's event and
the transcript shape is Claude's.

Nothing here reads a list of what governs, because two libraries already answer it.
`transcript.skill_arrivals` says which Skills reached the conversation and where,
covering the ones the architect typed, the ones the agent used itself, and the ones
this hook ordered. An order counts, so an overdue Skill is ordered once per
distance, not once per request. `frontmatter.declared` says what each Skill asks
for, as `reload-every: 5 turns` in its own file. This hook owns one thing: the
distance between those two answers.

The window is a preset 100 turns, so a turn is one percent of it and nothing here
counts messages: a session where the architect walks away for twenty hours and one
where he types every minute spend a turn on the same volume of conversation.

A Skill with no `reload-every` is never named again by distance, so a Skill nobody
has tuned costs nothing. Nothing is stored per Skill either: using it writes a fresh
arrival, which is what resets the distance.
"""

import json
import os
import re
import subprocess
import sys

from lib import feedback, frontmatter, transcript
from lib.event import field, read_event

BINDING = {
    "events": {"UserPromptSubmit": [], "PostToolBatch": [], "SessionStart": ["compact"]},
    "harness": "claude",
}

# One turn of the preset 100-turn window: 10k tokens of conversation, counted as
# characters at the standard four per token, because the transcript carries text.
TURN_CHARS = 40000

COMPACT_PREAMBLE = ("### Use the Skills the compaction cut\n"
                    "The compaction kept these Skills only as background text, cut short. "
                    "They still govern this session.")

_LEADING_COUNT = re.compile(r"\d+")

SKILLS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "skills")
_COMMANDS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "commands")

# A skill token counts only when its slash follows start-or-whitespace, so a name
# embedded in a path (.../skills/architecture) never matches.
_SKILL_TOKEN = re.compile(r"(?:^|\s)/([a-z][a-z0-9-]*)")

_FENCED_SPAN = re.compile(r"```.*?```", re.DOTALL)
# Inline delimiters pair only within one line, so a stray unpaired backtick or
# quote can never swallow a command typed on a later line.
_INLINE_SPAN = re.compile(r"`[^`\n]*`|\"[^\"\n]*\"")

# Spans blank to a non-whitespace filler: blanking to spaces would manufacture a
# whitespace-preceded token out of a glued path ("see`x`/commit").
_SPAN_FILLER = "#"


def _fill(match):
    return "".join("\n" if ch == "\n" else _SPAN_FILLER for ch in match.group(0))


def blank_spans(prompt):
    """`prompt` with its code and quoted spans blanked, which discuss a Skill rather than type it."""
    return _INLINE_SPAN.sub(_fill, _FENCED_SPAN.sub(_fill, prompt))


def _available_skills():
    names = set()
    for directory, suffix in ((SKILLS_DIR, None), (_COMMANDS_DIR, ".md")):
        try:
            entries = os.listdir(directory)
        except OSError:
            continue
        for entry in entries:
            if suffix is None:
                if os.path.isdir(os.path.join(directory, entry)):
                    names.add(entry)
            elif entry.endswith(suffix):
                names.add(entry[:-len(suffix)])
    return names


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


def typed_skills(prompt):
    available = _available_skills()
    found = []
    seen = set()
    for match in _SKILL_TOKEN.finditer(prompt):
        token = "/" + match.group(1)
        if match.group(1) not in available or token in seen:
            continue
        seen.add(token)
        if _skill_disables_model_invocation(match.group(1)):
            continue
        found.append(token)
    return found


def skills_directive(skills):
    """The order that puts the agent back on a Skill.

    The Skill is named the way every Prompt in this repository names one, `/<name>`.
    A second use answers `instructions unchanged` rather than the text, which is the
    harness saying the Process is still in the conversation: what the order buys is
    the agent going back to it, not the bytes arriving twice.
    """
    contract = "its contract governs" if len(skills) == 1 else "their contracts govern"
    return ("Use %s now, before anything else, so %s this turn."
            % (", ".join(skills), contract))

def reload_every(name):
    """The Skill's distance in turns, or 0 when it is never named again.

    The value carries its own unit (`5 turns`) and only the number is read, so
    `never` and a missing key answer the same 0.
    """
    try:
        with open(skill_file(name), encoding="utf-8") as fh:
            declared = frontmatter.declared(fh.read(), "reload-every")
    except OSError:
        return 0
    count = _LEADING_COUNT.match(declared or "")
    return int(count.group(0)) if count else 0


def chars_after(recs):
    """chars_after[i]: characters of conversation after record i.

    Whole records, not their text: a turn's tool results and thinking occupy the
    same context the steps have to compete with, and measuring text alone read this
    session as three turns deep when it was past forty. Serialized once, however
    many Skills are measured, because this runs on every tool batch.
    """
    sizes = [len(json.dumps(r, separators=(",", ":"))) for r in recs]
    out = [0] * len(recs)
    total = 0
    for i in range(len(recs) - 1, -1, -1):
        out[i] = total
        total += sizes[i]
    return out


def named_this_turn(prompt):
    """The Skills the architect typed in this prompt.

    His typed /<name> expands into the conversation after this hook runs, so
    without this a Skill he just typed is ordered twice in one turn. A
    machine-authored prompt names nothing.
    """
    if not prompt or transcript.harness_authored(prompt):
        return set()
    return {token.lstrip("/") for token in typed_skills(blank_spans(prompt))}


def overdue(recs, skip):
    after = chars_after(recs)
    out = []
    for name, index in transcript.skill_arrivals(recs).items():
        if name in skip:
            continue
        turns = reload_every(name)
        if turns and after[index] >= turns * TURN_CHARS:
            out.append("/" + name)
    return out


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


def main():
    event = read_event()

    # A dispatched agent gets its Skills at dispatch, and its Process is the one its
    # founding prompt named, not the session's.
    session_id = field(event, "session_id", "")
    if not session_id or field(event, "agent_id", ""):
        return 0

    hook = field(event, "hook_event_name", "")
    recs = transcript.records(field(event, "transcript_path", ""))

    if hook == "SessionStart":
        if field(event, "source", "") != "compact":
            return 0
        return compact_order(recs, session_id)

    # No readable transcript is no measurement, and unmeasured is not overdue.
    if not recs:
        return 0
    due = overdue(recs, named_this_turn(field(event, "prompt", "")))
    if due:
        feedback.context("reload_stale_skills", hook, skills_directive(due))
    return 0


if __name__ == "__main__":
    sys.exit(main())
