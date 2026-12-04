"""Behavioral tests for classify_intent.py's deterministic command handling."""

import classify_intent
import pytest
from lib.session_state import load_state


@pytest.fixture
def state_root(tmp_path, monkeypatch):
    root = tmp_path / "claude"
    monkeypatch.setenv("CLAUDE_DATA_ROOT", str(root))
    # The hook resolves the governing session through owner_session, which prefers the
    # environment, because the harness running pytest would otherwise lend these cases its own
    # session, and the payload's `ci1` would never be the session read back.
    for var in ("AGENT_SESSION_ID", "CODEX_THREAD_ID", "CLAUDE_CODE_SESSION_ID"):
        monkeypatch.delenv(var, raising=False)
    return root


def _run(monkeypatch, payload):
    monkeypatch.setattr(classify_intent, "read_event", lambda: payload)
    captured = {}
    monkeypatch.setattr(classify_intent, "emit_context",
                        lambda text: captured.setdefault("text", text))
    rc = classify_intent.main()
    return rc, captured.get("text")


def test_a_harness_authored_prompt_is_skipped(monkeypatch, state_root):
    rc, text = _run(monkeypatch, {"session_id": "ci1",
                                  "prompt": "<task-notification>x</task-notification>"})
    assert rc == 0
    assert text is None
    assert load_state("ci1") == {}


SCHEDULED_FIRE = [
    {"type": "assistant", "message": {"role": "assistant", "content": [{"type": "text", "text": "done"}]}},
    {"type": "system", "subtype": "turn_duration", "durationMs": 1000},
    {"type": "queue-operation", "operation": "enqueue"},
    {"type": "system", "subtype": "scheduled_task_fire", "content": "Running scheduled task (Nov 21 12:05pm)",
     "taskId": "f5aead05", "cron": "5 12 21 11 *", "prompt": "Cass tick /execute"},
]


def test_a_scheduled_fire_switches_no_state(monkeypatch, state_root, write_transcript):
    _run(monkeypatch, {"session_id": "ci1", "prompt": "/propose the parser"})
    _run(monkeypatch, {"session_id": "ci1", "prompt": "Cass tick /execute",
                       "transcript_path": write_transcript(SCHEDULED_FIRE)})
    assert load_state("ci1")["state"] == "propose"


def test_a_prompt_after_a_scheduled_turn_is_the_architects(monkeypatch, state_root, write_transcript):
    after_fire = SCHEDULED_FIRE + [
        {"type": "user", "message": {"role": "user", "content": "Cass tick /execute"}},
        {"type": "assistant", "message": {"role": "assistant", "content": [{"type": "text", "text": "ticked"}]}},
        {"type": "system", "subtype": "turn_duration", "durationMs": 1000},
    ]
    _run(monkeypatch, {"session_id": "ci1", "prompt": "/execute the parser",
                       "transcript_path": write_transcript(after_fire)})
    assert load_state("ci1")["state"] == "execute"


@pytest.mark.parametrize("command,mode", [("/orchestrate", "orchestrate"),
                                          ("/build", "build")])
def test_a_typed_mode_command_writes_the_mode_axis(monkeypatch, state_root, command, mode):
    """Mode is the axis the architect types."""
    _run(monkeypatch, {"session_id": "ci1", "prompt": "%s the parser" % command})
    state = load_state("ci1")
    assert state["mode"] == mode
    assert state["mode_typed"] is True


def test_untyped_turn_loads_the_default_proposing_state_skill(monkeypatch, state_root):
    """A turn with no typed command loads the Skill for the session's stored state.
    The stored state defaults to propose, so the proposing contract arrives from the
    session's first turn instead of only when the architect types /propose."""
    _, text = _run(monkeypatch,
                   {"session_id": "ci1", "prompt": "the save path drops the draft"})
    assert "This is a proposing-state turn. Use /propose now" in text


def test_untyped_turn_in_the_executing_state_orders_no_state_skill(monkeypatch, state_root):
    from lib.session_state import merge_state
    merge_state("ci1", {"state": "execute"})
    _, text = _run(monkeypatch,
                   {"session_id": "ci1", "prompt": "keep going"})
    assert "/execute" not in (text or "")
    assert "proposing-state" not in (text or "")


def test_a_mentioned_skill_is_not_ordered(monkeypatch, state_root):
    monkeypatch.setattr(classify_intent, "_available_skills", lambda: {"ask", "plan"})
    _, text = _run(monkeypatch,
                   {"session_id": "ci1", "prompt": "/ask and /plan still name the tool"})
    assert "Use /ask" not in text


def test_an_unchanged_state_is_announced_once(monkeypatch, state_root):
    _run(monkeypatch, {"session_id": "ci1", "prompt": "first"})
    _, text = _run(monkeypatch, {"session_id": "ci1", "prompt": "second"})
    assert text is None


# The two real messages that exposed the positional recognition, taken verbatim
# from the session transcript (records 1670 and 1969 of
# 933f5da9-a2c3-474c-afb2-3b5ba98c64ec.jsonl).
INCIDENT_BATCH_APPROVAL = 'Ready to execute: already approved by you; one go confirms the batch\n\n1. Delete the never-fired model-call logging in session_state.py and model_call.py\n2. Delete packages/codex/rules/default.rules\n3. Delete debug/SKILL.md\'s superpowers plugin citations, its five unreached reference files, and its unattributed timing numbers\n4. Delete Architecture.md\'s clause renaming files that never existed\n5. Fix cto.md\'s stale "hardened for Opus 4.8" description line\n6. Make the diff-block form /pcc\'s single Template; /propose and proposals.md point at it; their divergent Templates and the two false "the cto Prompt covers this" references die\n7. Fold .claude/rules/prompts.md into global prompt-writing.md, keeping the full instruction set (load /cc, read Domain.md and the Architecture, place blocks per allowance, trace every term)\n8. Delete validate_subagent_prompt.py (measured: 20.8% of 903 dispatches blocked, ~27% precision, 96% of the worst prompts passed, 60s model call per dispatch)\n\n\nokay /execute those\n\nOption 1: Delete the ritual now\ndo that one too\n\n\non the rest:\nCall 1: the two Stop judges (babysitter.py, validate_completion.py)\nThis is stupid; instead of thinking delete yes/no – we should be thinking how can we IMPROVE the harness. You lack research on those, you completely ignore their content, and you assume they\'re all fluff while OBVIOUSLY I wrote those with agents to solve actual problems. The fact that they don\'t solve them WELL doesn\'t mean the problems weren\'t or aren\'t there.\n\nCall 2: the session-state tool\nSTOP WITH THE FUCKING CLI VS MCP TOOL. It\'s fucking cli as I said. DO WE NEED THE TOOL? HOW DO WE ARCHITECTURE IT? WHAT DO WE ADD?? THERE ARE SO MANY CRITICAL CHOICES HERE & YOU\'RE STUCK ON THE LITERALLY ONLY INCONSQEUNTIAL ONE THAT WILL NOT CHANGE THE QUALITY OF THE HARNESs BY ONE FUCKING PERCENT.\n\nCall 4: the always-on rules layer (the article\'s core claim)\nthis is also a retarded choice – it\'s literally "do we do stupid & YOLO it" or "do we put some marginal effort to make this not shit" – HOW do we trim those WHAT do we fucking trim? what problem are you solving & how is the harness getting fucking better? WHAT is the fucking proposal here? what the fuck does "trim" mean? the first 30 lines? be fucking specific & do the fukcing work.\n\nCall 5: classify_intent.py\'s model half\nwhat does the model half do? do we need it? how do we compensate if we delete it? does anything regress? what the fuck are you deciding? what the fuck are my inputs? I KNOW WE CAN EITHER KEEP OR DELETE FUCKING FILES. THAT\'S NOT FUCKING USEFUL.\n\ndon\'t act on the options I commented on. YOur thinking is clearly retarded there. Iterate until I\'m happy that you GET the problems and you weren\'t a lazy shit.'

INCIDENT_ENTER_EXECUTE = 'oh, enter /execute for the execution\n\n- unverified whether permission prompts function under your bypassPermissions default; codex has no plan mode, so cross-harness mode inheritance dies; your typed /propose becomes a harness UI mode\ncodex has planning mode\n\nbut, you\'re hititng a good point – I very much want to keep my MODES, that\'s something I use and want to use\nso delete everything is out\nkeep everything is a noop option (& thus stupid because I\'m discussing this which clearly means action is needed) so it\'s out too\n\nthe question is how muc hwe reduce\nexplore that & give me the options; be specific – i can\'t review shit like "keep the spine" or "full reduction"; those are unclear'


def test_incident_batch_approval_enters_executing(monkeypatch, state_root):
    # "okay /execute those" sits mid-message after a numbered list whose item 6
    # mentions /propose; /execute is typed later, so last-wins holds executing.
    _, text = _run(monkeypatch,
                   {"session_id": "ci1", "prompt": INCIDENT_BATCH_APPROVAL})
    assert load_state("ci1")["state"] == "execute"
    assert "proposing-state" not in (text or "")


def _turn(prompt, reply):
    return [{"type": "user", "message": {"role": "user", "content": prompt}},
            {"type": "assistant", "message": {"role": "assistant",
                                              "content": [{"type": "text", "text": reply}]}}]


# The reply the pasted finding in INCIDENT_ENTER_EXECUTE came from, as the agent wrote
# it in markdown. The terminal drew it without the backticks and the bold.
INCIDENT_REPLY = ("**Costs of the full reduction:**\n\n- unverified whether permission prompts "
                  "function under your `bypassPermissions` default; codex has no plan mode, so "
                  "cross-harness mode inheritance dies; your typed `/propose` becomes a harness UI mode")


def test_a_line_quoted_from_a_recent_reply_is_not_a_typed_command(monkeypatch, state_root,
                                                                  write_transcript):
    # The architect copied a reply while the agent kept working, so the quoted reply is
    # one turn older than the newest.
    path = write_transcript(_turn("weigh the modes", INCIDENT_REPLY)
                            + _turn("and the hooks?", "The hooks stay."))
    _run(monkeypatch, {"session_id": "ci1", "prompt": INCIDENT_ENTER_EXECUTE,
                       "transcript_path": path})
    assert load_state("ci1")["state"] == "execute"


def test_a_command_typed_beside_a_quoted_reply_still_counts(monkeypatch, state_root,
                                                            write_transcript):
    path = write_transcript(_turn("weigh the modes", INCIDENT_REPLY))
    _run(monkeypatch, {"session_id": "ci1", "transcript_path": path,
                       "prompt": "/execute\n\n- unverified whether permission prompts function "
                                 "under your bypassPermissions default\n\nno, /propose first"})
    assert load_state("ci1")["state"] == "propose"
