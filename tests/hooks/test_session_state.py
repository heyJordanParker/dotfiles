"""Spine coverage for lib/session_state.py, the per-session state store every
hook reads and writes through.

This guards the store's load-bearing properties in-process: concurrent writes,
corrupt/empty/missing-state healing, and subagent nesting and resolution.

Every test runs against a per-test data root (CLAUDE_DATA_ROOT / CLAUDE_PROJECTS_ROOT
under tmp_path), so nothing touches the real ~/.claude.
"""

import json
import os
import sys
import threading

import pytest
from conftest import PY_HOOKS

# The module under test imports as a bare `session_state` from its own lib dir;
# put that dir on the path so both styles resolve to the one module.
sys.path.insert(0, os.path.join(PY_HOOKS, "lib"))

import session_state  # noqa: E402


@pytest.fixture
def root(tmp_path, monkeypatch):
    """Isolate the store under tmp_path and silence stderr noise from expected
    error paths. Returns the data root."""
    data_root = tmp_path / "claude"
    projects_root = tmp_path / "projects"
    projects_root.mkdir(parents=True)
    monkeypatch.setenv("CLAUDE_DATA_ROOT", str(data_root))
    monkeypatch.setenv("CLAUDE_PROJECTS_ROOT", str(projects_root))
    for var in ("AGENT_SESSION_ID", "CODEX_THREAD_ID", "CLAUDE_CODE_SESSION_ID"):
        monkeypatch.delenv(var, raising=False)
    return data_root


# the CLI dispatch under test; short alias keeps call sites tight
_run = session_state.main


def _state(root, *parts):
    return os.path.join(str(root), "sessions", *parts, "state.json")


def _read(path):
    with open(path) as fh:
        return json.load(fh)


def _stage_transcript(root_projects, agent_id, parent_id, project="proj"):
    """Mirror the harness's stage_subagent_transcript: write the empty subagent
    transcript that _resolve_parent_id globs for."""
    path = os.path.join(str(root_projects), project, parent_id,
                         "subagents", agent_id + ".jsonl")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w").close()
    return path


# ---------------------------------------------------------------------------
# Initialization + default schema
# ---------------------------------------------------------------------------

def test_start_creates_main_state_with_defaults(root):
    assert _run(["start", "main-1", "--transcript-path", "/foo/main-1.jsonl"]) == 0
    st = _read(_state(root, "main-1"))
    assert st["role"] == "main"
    assert st["session_id"] == "main-1"
    assert st["parent_session_id"] is None
    assert st["mode"] == "build"
    assert st["state"] == "propose"
    assert st["schema_version"] == 1


def test_start_is_idempotent(root):
    _run(["start", "m", "--transcript-path", "/foo/m.jsonl"])
    _run(["set", "m", "mode", "team"])
    _run(["start", "m", "--transcript-path", "/foo/m.jsonl"])
    assert session_state.cmd_get(["m", "mode"]) == 0  # exit only; value below
    st = _read(_state(root, "m"))
    assert st["mode"] == "team"  # re-start did not clobber the mutation


def test_start_without_transcript_is_main(root):
    _run(["start", "m", "--transcript-path", ""])
    assert _read(_state(root, "m"))["role"] == "main"


# ---------------------------------------------------------------------------
# Subagent resolution + nesting (DoD: agent-<id> nests under parent; main does not)
# ---------------------------------------------------------------------------

def test_subagent_nests_under_parent(root):
    _run(["start", "parent", "--transcript-path", "/p/parent/parent.jsonl"])
    _run(["start", "agent-xyz",
                        "--transcript-path", "/p/parent/subagents/agent-xyz.jsonl"])
    nested = _state(root, "parent", "subagents", "agent-xyz")
    assert os.path.isfile(nested)
    st = _read(nested)
    assert st["role"] == "subagent"
    assert st["session_id"] == "agent-xyz"
    assert st["parent_session_id"] == "parent"
    # subagent state omits the main-only control fields
    for omitted in ("mode", "state"):
        assert omitted not in st


def test_main_session_does_not_nest(root):
    _run(["start", "main-1", "--transcript-path", "/foo/main-1.jsonl"])
    assert os.path.isfile(_state(root, "main-1"))  # flat, top-level
    assert not os.path.isdir(os.path.join(str(root), "sessions", "main-1", "subagents"))


def test_subagent_resolves_parent_via_staged_transcript(root):
    """A lazy-create on an agent-* with no explicit --transcript-path resolves the
    parent by globbing the staged transcript under CLAUDE_PROJECTS_ROOT."""
    _run(["start", "lc-parent", "--transcript-path", "/p/lc-parent/lc-parent.jsonl"])
    _stage_transcript(root.parent / "projects", "agent-lcsub", "lc-parent")
    assert _run(["set", "agent-lcsub", "mode", "team"]) == 0
    nested = _state(root, "lc-parent", "subagents", "agent-lcsub")
    assert os.path.isfile(nested)
    st = _read(nested)
    assert st["role"] == "subagent"
    assert st["parent_session_id"] == "lc-parent"
    assert st["mode"] == "team"


def test_orphan_agent_without_parent_fails_loud(root, capsys):
    rc = _run(["set", "agent-orphan", "mode", "team"])
    assert rc == 1
    assert "no resolvable parent" in capsys.readouterr().err
    assert not os.path.isdir(os.path.join(str(root), "sessions", "agent-orphan"))


def test_out_of_order_subagent_then_parent(root):
    """Subagent starts before its parent: parent dir is created, parent state.json
    only materializes when the parent itself starts; the subagent survives that."""
    _run(["start", "agent-ooo",
                        "--transcript-path", "/p/main-300/subagents/agent-ooo.jsonl"])
    assert os.path.isfile(_state(root, "main-300", "subagents", "agent-ooo"))
    assert not os.path.isfile(_state(root, "main-300"))
    _run(["start", "main-300", "--transcript-path", "/p/main-300/main-300.jsonl"])
    assert os.path.isfile(_state(root, "main-300"))
    assert os.path.isfile(_state(root, "main-300", "subagents", "agent-ooo"))


def test_grandchild_subagent_rejected(root):
    """Two /subagents/ segments → the parser rejects and the glob finds nothing,
    so init fails rather than fabricating a nested grandchild."""
    _run(["start", "gc-main", "--transcript-path", "/p/gc-main/gc-main.jsonl"])
    _run(["start", "agent-gc1",
          "--transcript-path", "/p/gc-main/subagents/agent-gc1.jsonl"])
    rc = _run(["start", "agent-gc2", "--transcript-path",
               "/p/gc-main/subagents/agent-gc1/subagents/agent-gc2.jsonl"])
    assert rc == 1


# ---------------------------------------------------------------------------
# Healing: corrupt / empty / missing state.json recovers to defaults (DoD)
# ---------------------------------------------------------------------------

def _seed_session_dir(root, sid):
    d = os.path.join(str(root), "sessions", sid)
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, "state.json")


def test_set_heals_corrupt_state(root):
    path = _seed_session_dir(root, "rc")
    with open(path, "w") as fh:
        fh.write("this is not json")
    assert _run(["set", "rc", "mode", "team"]) == 0
    st = _read(path)
    assert st["role"] == "main"
    assert st["session_id"] == "rc"
    assert st["mode"] == "team"


def test_merge_heals_corrupt_state(root):
    path = _seed_session_dir(root, "rc2")
    with open(path, "w") as fh:
        fh.write("garbage")
    assert _run(["merge", "rc2", '{"mode":"team","intent":"approval"}']) == 0
    st = _read(path)
    assert st["mode"] == "team"
    assert st["intent"] == "approval"


def test_set_heals_empty_state(root):
    path = _seed_session_dir(root, "empty")
    open(path, "w").close()
    assert _run(["set", "empty", "mode", "team"]) == 0
    st = _read(path)
    assert st["mode"] == "team"
    assert st["role"] == "main"


def test_set_heals_array_shaped_state(root):
    path = _seed_session_dir(root, "arr")
    with open(path, "w") as fh:
        fh.write("[1,2,3]")
    assert _run(["set", "arr", "mode", "team"]) == 0
    st = _read(path)
    assert isinstance(st, dict)
    assert st["mode"] == "team"


def test_set_on_missing_state_lazy_creates(root):
    assert _run(["set", "fresh", "mode", "team"]) == 0
    st = _read(_state(root, "fresh"))
    assert st["role"] == "main"
    assert st["mode"] == "team"


def test_start_heals_corrupt_state(root):
    path = _seed_session_dir(root, "heal")
    with open(path, "w") as fh:
        fh.write("garbage not json")
    assert _run(["start", "heal", "--transcript-path", "/foo/heal.jsonl"]) == 0
    st = _read(path)
    assert st["role"] == "main"
    assert st["session_id"] == "heal"


def test_heal_preserves_the_prior_mode(root):
    # A truncated write leaves unparseable JSON; healing to defaults would drop the
    # architect's typed /execute back to proposing and block their edits.
    path = _seed_session_dir(root, "mode")
    with open(path, "w") as fh:
        fh.write('{"session_id":"mode","role":"main","state":"execute","appro')
    assert _run(["set", "mode", "mode", "solo"]) == 0
    st = _read(path)
    assert st["state"] == "execute"
    assert "prior_state_lost" not in st


def test_heal_flags_an_unrecoverable_mode(root):
    path = _seed_session_dir(root, "lost")
    with open(path, "w") as fh:
        fh.write("garbage not json")
    assert _run(["set", "lost", "mode", "solo"]) == 0
    st = _read(path)
    assert st["state"] == "propose"
    assert st["prior_state_lost"] is True


def test_get_on_corrupt_state_is_soft(root, capsys):
    path = _seed_session_dir(root, "soft")
    with open(path, "w") as fh:
        fh.write("not json")
    rc = _run(["get", "soft", "mode"])
    assert rc == 0
    assert capsys.readouterr().out == ""  # no value, no heal on a read


# ---------------------------------------------------------------------------
# set / merge type fidelity + field isolation
# ---------------------------------------------------------------------------

def test_set_parses_json_scalars(root):
    _run(["start", "s", "--transcript-path", "/foo/s.jsonl"])
    _run(["set", "s", "mode_typed", "true"])
    _run(["set", "s", "schema_version", "3"])
    st = _read(_state(root, "s"))
    assert st["mode_typed"] is True
    assert st["schema_version"] == 3


def test_set_falls_back_to_string(root):
    _run(["start", "s", "--transcript-path", "/foo/s.jsonl"])
    _run(["set", "s", "mode", "with multiple words"])
    assert _read(_state(root, "s"))["mode"] == "with multiple words"


def test_set_preserves_other_fields(root):
    _run(["start", "s", "--transcript-path", "/foo/s.jsonl"])
    _run(["set", "s", "mode", "team"])
    assert _read(_state(root, "s"))["state"] == "propose"


def test_merge_rejects_non_object(root):
    _run(["start", "m", "--transcript-path", "/foo/m.jsonl"])
    for frag in ('"a-string"', "[1,2,3]", "42", "null", "true"):
        assert _run(["merge", "m", frag]) == 1
    st = _read(_state(root, "m"))
    assert st["mode"] == "build"  # untouched by the rejected merges


def test_merge_empty_object_succeeds(root):
    _run(["start", "m", "--transcript-path", "/foo/m.jsonl"])
    assert _run(["merge", "m", "{}"]) == 0


# ---------------------------------------------------------------------------
# session_id validation / traversal guard
# ---------------------------------------------------------------------------

@pytest.mark.parametrize("bad", [
    "../foo", "..//foo", "/etc/passwd", "", "has space", "has;semi",
    "has$dollar", "has`tick", "has*glob", "has?q", "-leading-dash",
])
def test_invalid_session_ids_rejected(root, bad):
    assert _run(["start", bad, "--transcript-path", "/foo/x.jsonl"]) == 1
    assert _run(["set", bad, "mode", "team"]) == 1
    assert _run(["get", bad, "mode"]) == 1
    assert _run(["merge", bad, '{"mode":"team"}']) == 1


@pytest.mark.parametrize("good", [
    "12345", "x", "_underscore_first", "MIXED_Case-123",
    "0c76b915-3e91-442d-a033-9900ae991a75",
])
def test_valid_session_ids_accepted(root, good):
    assert _run(["start", good, "--transcript-path", "/foo/x.jsonl"]) == 0


# ---------------------------------------------------------------------------
# get behaviors
# ---------------------------------------------------------------------------

def test_get_missing_session_is_soft(root):
    assert _run(["get", "nope", "mode"]) == 0


def test_get_null_field_emits_nothing(root, capsys):
    _run(["start", "g", "--transcript-path", "/foo/g.jsonl"])
    session_state.cmd_get(["g", "parent_session_id"])
    assert capsys.readouterr().out == ""


def test_get_path_modes(root, capsys):
    session_state.cmd_get(["--path", "data-root"])
    assert capsys.readouterr().out.strip() == str(root)
    session_state.cmd_get(["--path", "sessions"])
    assert capsys.readouterr().out.strip() == os.path.join(str(root), "sessions")
    session_state.cmd_get(["--path", "shaping"])
    assert capsys.readouterr().out.strip() == os.path.join(str(root), "shaping")


def test_get_path_resolves_subagent(root, capsys):
    _run(["start", "p", "--transcript-path", "/p/p/p.jsonl"])
    _run(["start", "agent-s", "--transcript-path", "/p/p/subagents/agent-s.jsonl"])
    session_state.cmd_get(["--path", "agent-s"])
    out = capsys.readouterr().out.strip()
    assert out == os.path.join(str(root), "sessions", "p", "subagents", "agent-s")


# ---------------------------------------------------------------------------
# Concurrency (DoD: concurrent writers never corrupt the state file)
# ---------------------------------------------------------------------------

def test_concurrent_set_keeps_state_valid(root):
    _run(["start", "c", "--transcript-path", "/foo/c.jsonl"])

    def writer(field, prefix):
        def run():
            for i in range(25):
                _run(["set", "c", field, "%s-%d" % (prefix, i)])
        return run

    t1 = threading.Thread(target=writer("mode", "team"))
    t2 = threading.Thread(target=writer("intent", "appr"))
    t1.start()
    t2.start()
    t1.join()
    t2.join()
    st = _read(_state(root, "c"))
    assert st["mode"].startswith("team-")
    assert st["intent"].startswith("appr-")
    assert st["state"] == "propose"  # untouched field preserved


# ---------------------------------------------------------------------------
# end
# ---------------------------------------------------------------------------

def test_end_removes_session_and_cascades(root):
    _run(["start", "p", "--transcript-path", "/p/p/p.jsonl"])
    _run(["start", "agent-c", "--transcript-path", "/p/p/subagents/agent-c.jsonl"])
    _run(["end", "p"])
    assert not os.path.isdir(os.path.join(str(root), "sessions", "p"))


def test_end_subagent_keeps_parent(root):
    _run(["start", "p", "--transcript-path", "/p/p/p.jsonl"])
    _run(["start", "agent-c", "--transcript-path", "/p/p/subagents/agent-c.jsonl"])
    _run(["end", "agent-c"])
    sessions = os.path.join(str(root), "sessions")
    assert not os.path.isdir(os.path.join(sessions, "p", "subagents", "agent-c"))
    assert os.path.isdir(os.path.join(sessions, "p"))


def test_end_missing_session_is_idempotent(root):
    assert _run(["end", "nope"]) == 0


# ---------------------------------------------------------------------------
# dispatch
# ---------------------------------------------------------------------------

def test_unknown_command_exits_1(root):
    assert _run(["bogus"]) == 1


def test_no_command_exits_1(root):
    assert _run([]) == 1


# ---------------------------------------------------------------------------
# In-process accessors load_state / merge_state: the read/write path the
# guards use directly (cmd_merge delegation stays covered by the merge tests).
# ---------------------------------------------------------------------------

def test_load_state_returns_stored_fields(root):
    _run(["start", "ls1", "--transcript-path", "/foo/ls1.jsonl"])
    _run(["set", "ls1", "mode", "team"])
    st = session_state.load_state("ls1")
    assert st["mode"] == "team"
    assert st["state"] == "propose"
    assert st["session_id"] == "ls1"


def test_load_state_missing_session_is_empty(root):
    assert session_state.load_state("nope") == {}


def test_load_state_invalid_id_is_empty(root):
    assert session_state.load_state("../etc/passwd") == {}


def test_merge_state_applies_and_preserves(root):
    _run(["start", "ms1", "--transcript-path", "/foo/ms1.jsonl"])
    assert session_state.merge_state("ms1", {"mode": "team", "intent": "approval"}) is True
    st = _read(_state(root, "ms1"))
    assert st["mode"] == "team"
    assert st["intent"] == "approval"
    assert st["state"] == "propose"   # untouched control field preserved
    assert st["session_id"] == "ms1"    # identity/telemetry preserved


def test_merge_state_lazy_creates_session(root):
    assert session_state.merge_state("ms2", {"state": "execute"}) is True
    st = _read(_state(root, "ms2"))
    assert st["state"] == "execute"
    assert st["role"] == "main"


def test_merge_state_invalid_id_returns_false_no_write(root):
    assert session_state.merge_state("../bad", {"state": "execute"}) is False
    sessions = os.path.join(str(root), "sessions")
    assert not os.path.isdir(sessions) or os.listdir(sessions) == []


def test_merge_state_non_dict_fragment_returns_false(root):
    _run(["start", "ms3", "--transcript-path", "/foo/ms3.jsonl"])
    assert session_state.merge_state("ms3", "not a dict") is False
    assert session_state.merge_state("ms3", None) is False


def test_a_retired_interview_mode_migrates_to_build(root):
    path = _state(root, "retired")
    os.makedirs(os.path.dirname(path))
    with open(path, "w") as fh:
        json.dump({"session_id": "retired", "role": "main", "state": "propose",
                   "mode": "interview", "mode_typed": True}, fh)
    assert session_state.migrate_sessions() == 1
    st = _read(path)
    assert st["mode"] == "build"
    assert st["mode_typed"] is False
    assert session_state.migrate_sessions() == 0
