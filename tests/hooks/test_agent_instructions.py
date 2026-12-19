"""Coverage for agent_instructions.py, which gives a folder agent's INSTRUCTIONS.md
to every session and subagent that runs that agent, imports expanded the way
Claude Code expands a CLAUDE.md's.
"""

import io
import json
import os
import sys

import pytest
from conftest import PY_HOOKS

sys.path.insert(0, PY_HOOKS)

import agent_instructions  # noqa: E402
from lib import feedback  # noqa: E402


@pytest.fixture
def home(tmp_path, monkeypatch):
    config = tmp_path / "config"
    project = tmp_path / "project"
    (config / "agents").mkdir(parents=True)
    (project / ".claude" / "agents").mkdir(parents=True)
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(config))
    monkeypatch.setenv("CLAUDE_PROJECT_DIR", str(project))
    monkeypatch.setenv("HOME", str(tmp_path))
    return tmp_path


def agent(folder, name, instructions, files=None):
    path = folder / name
    path.mkdir(parents=True)
    (path / "AGENT.md").write_text("---\nname: %s\ndescription: %s\n---\n" % (name, name))
    (path / "INSTRUCTIONS.md").write_text(instructions)
    for relative, text in (files or {}).items():
        target = path / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text)
    return path


def run(monkeypatch, capsys, event):
    monkeypatch.setattr(sys, "stdin", io.StringIO(json.dumps(event)))
    assert agent_instructions.main() == 0
    out = capsys.readouterr().out
    return json.loads(out)["hookSpecificOutput"] if out.strip() else None


def contents(path, name):
    return "Contents of %s (%s's instructions):" % (path, name)


def test_a_session_started_as_a_folder_agent_reads_its_instructions_and_every_import_in_order(home, monkeypatch, capsys):
    folder = agent(home / "config" / "agents", "jarvis", "You are Jarvis.\n\n@orchestration.md\n", {
        "orchestration.md": "Orchestrate.\n@deeper/one.md\n",
        "deeper/one.md": "One.\n",
    })
    shown = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "jarvis"})
    assert shown["hookEventName"] == "SessionStart"
    text = shown["additionalContext"]
    assert text.startswith("<agent_instructions_agent>\n")
    assert "IMPORTANT: These instructions OVERRIDE any default behavior" in text
    order = [contents(folder / "INSTRUCTIONS.md", "jarvis"), contents(folder / "orchestration.md", "jarvis"),
             contents(folder / "deeper" / "one.md", "jarvis")]
    assert [text.index(header) for header in order] == sorted(text.index(header) for header in order)
    assert "%s\n\nYou are Jarvis.\n\n@orchestration.md\n\n%s" % (order[0], order[1]) in text


def test_imports_follow_claude_md_rules(home, monkeypatch, capsys):
    folder = agent(home / "config" / "agents", "jarvis",
                   "Top.\n`@code.md` and @missing.md, mail me@example.com\n<!-- HIDDEN -->\n@d1.md\n"
                   "```\n@fenced.md\n```\n@~/shared.md\n@d1.md\n", {
                       "code.md": "CODE\n", "fenced.md": "FENCED\n",
                       "d1.md": "D1\n@d2.md\n", "d2.md": "D2\n@d3.md\n", "d3.md": "D3\n@d4.md\n",
                       "d4.md": "D4\n@d5.md\n", "d5.md": "D5\n",
                   })
    (home / "shared.md").write_text("SHARED\n")
    text = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "jarvis"})["additionalContext"]
    assert "CODE" not in text and "FENCED" not in text and "HIDDEN" not in text
    assert all(mark in text for mark in ("D1", "D2", "D3", "D4", "SHARED"))
    assert "D5" not in text
    assert text.count(contents(folder / "d1.md", "jarvis")) == 1


def test_a_project_agent_never_imports_a_file_outside_its_project(home, monkeypatch, capsys):
    (home / "outside.md").write_text("OUTSIDE\n")
    agent(home / "project" / ".claude" / "agents", "pm", "PM.\n@~/outside.md\n@notes.md\n", {"notes.md": "NOTES\n"})
    text = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "pm"})["additionalContext"]
    assert "NOTES" in text
    assert "OUTSIDE" not in text


def test_a_project_agent_imports_the_shared_instructions_under_dot_agents(home, monkeypatch, capsys):
    (home / ".agents").mkdir()
    (home / ".agents" / "orchestrator.md").write_text("CORE\n")
    agent(home / "project" / ".claude" / "agents", "pm", "PM.\n@~/.agents/orchestrator.md\n")
    text = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "pm"})["additionalContext"]
    assert "CORE" in text


def test_a_subagent_reads_its_own_agents_instructions(home, monkeypatch, capsys):
    agent(home / "config" / "agents", "helper", "Help.\n")
    shown = run(monkeypatch, capsys, {"hook_event_name": "SubagentStart", "agent_type": "helper", "agent_id": "a1"})
    assert shown["hookEventName"] == "SubagentStart"
    assert "Help." in shown["additionalContext"]


def test_a_plain_resume_names_no_agent_and_adds_nothing(home, monkeypatch, capsys):
    agent(home / "config" / "agents", "jarvis", "You are Jarvis.\n")
    assert run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "resume"}) is None


def test_an_agent_without_a_folder_adds_nothing(home, monkeypatch, capsys):
    (home / "config" / "agents" / "engineer.md").write_text("---\nname: engineer\n---\nYou build.\n")
    assert run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "engineer"}) is None


def test_files_past_what_a_hook_shows_whole_are_named_for_the_agent_to_read(home, monkeypatch, capsys):
    folder = agent(home / "config" / "agents", "jarvis", "Top.\n@big.md\n", {"big.md": "B" * feedback.CONTEXT_LIMIT})
    text = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "jarvis"})["additionalContext"]
    assert feedback.width(text) <= feedback.CONTEXT_LIMIT
    assert "Top." in text
    assert "Read %s now" % (folder / "big.md") in text


def test_instructions_the_edit_check_allows_arrive_whole(home, monkeypatch, capsys):
    text = "Run the sync script. It restows every package.\n"
    body = (text * agent_instructions.LIMIT)[: agent_instructions.LIMIT - 1]
    folder = agent(home / "project" / ".claude" / "agents", "project-manager", body)
    shown = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "project-manager"})["additionalContext"]
    assert feedback.width(shown) <= feedback.CONTEXT_LIMIT
    assert contents(folder / "INSTRUCTIONS.md", "project-manager") + "\n\n" + body.rstrip("\n") in shown


def test_instructions_past_the_limit_tell_the_agent_how_far_to_cut_them(home, monkeypatch, capsys):
    folder = agent(home / "project" / ".claude" / "agents", "project-manager", "P" * 9_897)
    shown = run(monkeypatch, capsys, {"hook_event_name": "SessionStart", "source": "startup", "agent_type": "project-manager"})["additionalContext"]
    assert "Read %s now" % (folder / "INSTRUCTIONS.md") in shown
    assert "Your instructions hold 9,897 characters. A session start shows them whole only under 9,500, so cut them under 9,500 with /agent-instructions." in shown


def test_a_folder_agents_definition_governs_it_as_a_flat_file_does(home):
    from lib import agent_definition
    folder = agent(home / "project" / ".claude" / "agents", "pm", "PM.\n")
    (folder / "AGENT.md").write_text("---\nname: pm\nmode: orchestrate\nreadonly: true\n---\n")
    assert agent_definition.definition_path("pm") == str(folder / "AGENT.md")
    assert agent_definition.declaration(agent_definition.definition_path("pm"), "mode") == "orchestrate"
    user = agent(home / "config" / "agents", "jarvis", "J.\n")
    assert agent_definition.definition_path("jarvis") == str(user / "AGENT.md")
    (home / "config" / "agents" / "engineer.md").write_text("---\nname: engineer\n---\n")
    assert agent_definition.definition_path("engineer") == str(home / "config" / "agents" / "engineer.md")
    assert agent_definition.definition_path("nobody") == str(home / "config" / "agents" / "nobody.md")
