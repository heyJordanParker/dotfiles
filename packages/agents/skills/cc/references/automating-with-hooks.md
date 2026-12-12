# Hooks

The Process for making the Harness react to an event with a Hook in this repository.

## 1. Decide whether the behavior belongs in a Hook

- A Hook is automation the Harness runs at a fixed event in the Agent's run.
- A check that refuses a tool call, a write, a command, or a reply is a rulebook rule, written with /rulebook:write-rule. Claude Code runs the rules through the rulebook mod, and Codex through `rulebook hook`.
- A Hook here adds context, records session state, or reacts to a session event.
- A deterministic Hook is its Rule. Keep only the Fact that it exists, where an Agent needs to know it.

### Use a Hook when the behavior must hold at event time
A Hook runs when the event happens, whether or not the Agent applies the prose.

## 2. Write the Hook as a Python module with a `BINDING`

- The source is `packages/agents/hooks/<module>.py`, Python stdlib only, with a `main()` that returns the exit code.
- `BINDING` declares `events` (each event name with its tool matchers), `timeout`, and `harness` (`all`, `claude`, or `codex`).
- `"roots": "all"` puts the Hook in every profile's config root, and `"except": ["<profile>"]` keeps named profiles out. Without `roots`, the Hook runs in the default root only.
- `"standalone": True` gives the Hook its own process. Every other Hook on an event runs inside the `combine_hooks` runner, one process for the group.
- `"asyncRewake": True` runs the Hook in the background in its own process. Its exit 2 wakes the Agent with its stderr, and Claude Code stops waking after 8 exits in a row.
- `lib/event.py`'s `read_event()` and `field(event, "a.b")` read the payload.
- `lib/feedback.py`'s `context(name, event_name, body)` adds context for the Agent, and `block(name, body)` refuses with exit 2.
- `python3 scripts/sync.py` writes the Claude Code and Codex wiring from every `BINDING`.

Template:
  ```python
  #!/usr/bin/env python3
  """<What the Hook does for the Agent, in one line.>"""

  import sys

  from lib import feedback
  from lib.event import field, read_event

  BINDING = {
      "events": {"PostToolUse": ["Write", "Edit"]},
      "timeout": 5,
      "harness": "all",
  }


  def main():
      event = read_event()
      if not field(event, "tool_input.file_path", "").endswith(".md"):
          return 0
      return feedback.context("<module>", "PostToolUse", "<the context>")


  if __name__ == "__main__":
      sys.exit(main())
  ```

## 3. Pick the event and the matcher

- `UserPromptSubmit` carries `prompt` and `transcript_path`. Background completions, Skill injections, and interrupts fire it too, so skip a prompt that `transcript.harness_authored` recognizes. It runs before a Skill or slash command expands, so `prompt` holds the typed `/<skill>` line, and a refusal also stops the Skill's `!` commands.
- `PreToolUse` and `PostToolUse` match tool names exactly and case-sensitively. `Write|Edit` is alternation, and `*` matches every tool.
- `SessionStart` matches `startup`, `resume`, `clear`, `compact`, or `fork`, and takes command or `mcp_tool` Hooks only.
- `Stop` exit 2 keeps the Agent working. Return 0 when `stop_hook_active` is true, so the Hook never loops.
- Inside a Subagent, tool and compaction events carry the parent's `session_id` plus `agent_id` and `agent_type`. `agent_id` is present only inside a Subagent.
- The full event catalog and every payload field live at <https://code.claude.com/docs/en/hooks>.

## 4. Return output the Agent reads

- Exit 0 with JSON on stdout succeeds. Stdout shaped as a `{…}` object that is not valid JSON fails as a Hook error, so plain-text context never opens with `{`. Exit 2 refuses and shows stderr to the Agent.
- Claude Code escapes `<system-reminder>` tags in a Hook's output, so a Hook's context never reads as a system reminder.
- Context over `feedback.CONTEXT_LIMIT`, 10,000 characters, reaches the Agent as a file path and a 2,000-character preview.

### Name a Skill, never make a Hook invoke a `disable-model-invocation` Skill
An order to load such a Skill fails at the Skill tool's gate. A second use of a loaded Skill answers `instructions unchanged`, which means the Process is still in the conversation.

## 5. Verify the Hook

- `uv run pytest tests/hooks` runs the Hook tests, and `test_crash_contract.py` covers every new Hook on malformed input.
- Claude Code reloads its settings when they change. `/hooks` shows what is registered, and `claude --debug` shows each run.

### Make Hooks independent
Hooks run in parallel with no guaranteed order. Share no mutable state between them.
