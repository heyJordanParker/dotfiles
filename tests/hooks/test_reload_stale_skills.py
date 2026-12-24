"""Behavioral tests for reload_stale_skills.py, the orders that put an agent back on a Skill.

These pin what the architect can observe: a compaction names every Skill in use once,
nothing is named in a session totalrecall rebuilds, a Skill that sets a distance is
named again once per distance, and any other event reads no conversation at all.
"""

import pytest
import reload_stale_skills as hook

TURN = hook.TURN_CHARS


def _user(text):
    return {"type": "user", "message": {"content": text}}


def _summary():
    return {"type": "user", "isCompactSummary": True, "message": {"content":
            "<artifact-content-authored-by-others/>\nThis session is being continued from a previous"}}


def _assistant(text):
    return {"type": "assistant", "message": {"content": [{"type": "text", "text": text}]}}


def _typed(name):
    """The architect typing /<name>: the harness expands the Skill itself."""
    return _user("Base directory for this skill: /Users/x/.claude/skills/%s\n\n# %s"
                 % (name, name))


def _used(name):
    """The agent using the Skill, which the transcript keeps whatever the tool answers."""
    return {"type": "assistant", "message": {"content": [
        {"type": "tool_use", "name": "Skill", "input": {"skill": name}}]}}


def _ordered(text, hook_name="PostToolBatch"):
    """This hook's own order, as the harness stores a hook's context."""
    return {"type": "attachment", "attachment": {
        "type": "hook_additional_context", "hookName": hook_name, "hookEvent": hook_name,
        "content": ["<reload_stale_skills_agent>\n%s\n</reload_stale_skills_agent>" % text]}}


def _run(monkeypatch, payload, user_only=(), recall=False, args=()):
    monkeypatch.setattr(hook.sys, "argv", ["reload_stale_skills.py", *args])
    monkeypatch.setattr(hook, "recall_is_on", lambda session_id: recall)
    monkeypatch.setattr(hook, "_skill_disables_model_invocation", lambda name: name in user_only)
    monkeypatch.setattr(hook, "read_event", lambda: payload)
    captured = {}
    monkeypatch.setattr(hook.feedback, "context",
                        lambda name, event, body: captured.update(event=event, text=body))
    rc = hook.main()
    return rc, captured.get("text"), captured.get("event")


def _payload(transcript_path, prompt="carry on", hook_event="UserPromptSubmit", **extra):
    payload = {"session_id": "r1", "transcript_path": transcript_path,
               "hook_event_name": hook_event}
    if prompt is not None:
        payload["prompt"] = prompt
    payload.update(extra)
    return payload


def _batch(transcript_path):
    return _payload(transcript_path, prompt=None, hook_event="PostToolBatch",
                    tool_calls=[{"tool_name": "Bash"}])


def _compact(transcript_path):
    return _payload(transcript_path, prompt=None, hook_event="SessionStart", source="compact")


def test_a_compaction_names_every_skill_in_use(monkeypatch, write_transcript):
    """At SessionStart:compact the boundary is not written yet, so the whole window
    that just closed is the in-use set: every Skill typed or used, however long ago."""
    path = write_transcript([_typed("naming"), _used("review"), _assistant("x" * TURN)])
    _, text, event = _run(monkeypatch, _compact(path))
    assert event == "SessionStart"
    assert text.startswith("### Use the Skills the compaction cut")
    assert ("Use /naming, /review now to load them again, and follow each one when its "
            "work comes up.") in text


def test_a_recall_compaction_names_nothing(monkeypatch, write_transcript):
    """totalrecall rebuilds every request from its own view, so a recall session
    held no earlier Skill text before the compaction and lost none in it."""
    path = write_transcript([_typed("naming"), _used("review"), _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _compact(path), recall=True)
    assert text is None


def test_a_compaction_names_each_skill_once(monkeypatch, write_transcript):
    """Two Skills in use: one block, each named once."""
    path = write_transcript([_used("orchestrate"), _used("review"),
                             _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _compact(path))
    assert text.count("/orchestrate") == 1
    assert text.count("/review") == 1


def test_a_compaction_order_counts_a_use_but_not_an_earlier_order(monkeypatch, write_transcript):
    """A Skill the agent stopped obeying is not carried from compaction to
    compaction on the strength of this hook's own earlier order."""
    path = write_transcript([_summary(),
                             _ordered("Use /naming now.", "SessionStart"),
                             _used("review"), _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _compact(path))
    assert "/review" in text
    assert "/naming" not in text


def test_a_compaction_in_the_previous_window_is_not_in_use(monkeypatch, write_transcript):
    path = write_transcript([_typed("naming"),
                             _summary(),
                             _used("review"), _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _compact(path))
    assert "/review" in text
    assert "/naming" not in text


def test_a_compaction_never_orders_a_skill_the_agent_cannot_use(monkeypatch, write_transcript):
    """A `disable-model-invocation` Skill the architect typed is in use, and an
    order to use it dead-ends on the Skill tool."""
    path = write_transcript([_typed("handoff"), _used("review"), _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _compact(path), user_only=("handoff",))
    assert "/review" in text
    assert "/handoff" not in text


def test_a_compaction_with_no_transcript_names_nothing(monkeypatch):
    """No records is no Skill in use."""
    _, text, _ = _run(monkeypatch, _compact("/no/such/transcript.jsonl"))
    assert text is None


def test_a_session_start_that_is_not_a_compaction_orders_nothing(monkeypatch, write_transcript):
    path = write_transcript([_typed("naming"), _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _payload(path, prompt=None, hook_event="SessionStart",
                                            source="resume"))
    assert text is None


@pytest.mark.parametrize("event", ["UserPromptSubmit", "PostToolBatch"])
def test_a_prompt_and_a_tool_batch_never_read_the_conversation(monkeypatch, write_transcript, event):
    """A session opened before the hook left these events still runs it on them, and the
    agent waits for each run."""
    path = write_transcript([_typed("naming"), _assistant("x" * (90 * TURN))])
    read = []
    monkeypatch.setattr(hook.transcript, "records", lambda path: read.append(path) or [])
    _, text, _ = _run(monkeypatch, _payload(path, hook_event=event))
    assert text is None
    assert read == []


def test_a_recently_used_skill_is_left_alone(monkeypatch, write_transcript):
    path = write_transcript([_typed("maintain"), _assistant("x" * (4 * TURN))])
    _, text, _ = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text is None


@pytest.mark.parametrize("use", [_typed, _used])
def test_a_skill_past_its_distance_is_ordered_again(monkeypatch, write_transcript, use):
    path = write_transcript([use("maintain"), _assistant("x" * (5 * TURN))])
    _, text, event = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text.startswith("Use /maintain now, before anything else")
    assert event == "PostToolBatch"


def test_the_hooks_own_order_resets_the_distance(monkeypatch, write_transcript):
    path = write_transcript([_typed("maintain"), _assistant("x" * (5 * TURN)),
                             _ordered("Use /maintain now, before anything else, so its contract governs this turn."),
                             _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text is None


def test_a_mention_inside_another_order_resets_nothing(monkeypatch, write_transcript):
    path = write_transcript([_typed("maintain"), _assistant("x" * (5 * TURN)),
                             _ordered("Use /review now, and escalate with /maintain."),
                             _assistant("x" * TURN)])
    _, text, _ = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text.startswith("Use /maintain now")


def test_a_skill_from_before_the_compaction_is_left_to_its_order(monkeypatch, write_transcript):
    path = write_transcript([_typed("maintain"), _assistant("x" * (9 * TURN)),
                             _summary(), _assistant("still here")])
    _, text, _ = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text is None


def test_a_distance_reads_no_further_back_than_itself(monkeypatch, write_transcript):
    """The agent waits for this run, so its time never grows with the conversation."""
    path = write_transcript([_typed("maintain")] + [_assistant("x" * TURN)] * 90)
    read = []
    newest_first = hook.transcript.newest_first
    monkeypatch.setattr(hook.transcript, "newest_first",
                        lambda p: (read.append(1) or r for r in newest_first(p)))
    _, text, _ = _run(monkeypatch, _batch(path), args=("maintain", "5"))
    assert text.startswith("Use /maintain now")
    assert len(read) == 5
