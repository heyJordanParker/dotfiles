# WHY

Every Hook our agents run, written once and wired into Claude Code and Codex. /cc holds how a Hook is written in general.

# Facts

- A Hook is `<module>.py`, Python stdlib only, with a `main()` that returns the exit code.
- `BINDING` declares `events` (each event name with its tool matchers), `timeout`, and `harness` (`all`, `claude`, or `codex`). `python3 scripts/sync.py` writes the Claude Code and Codex wiring from every `BINDING`.
- `"roots": "all"` puts the Hook in every profile's config root, and `"except": ["<profile>"]` keeps named profiles out. Without `roots`, the Hook runs in the default root only.
- `"standalone": True` gives the Hook its own process. Without it, Hooks that share an event and a matcher run together in one process, the `combine_hooks` runner.
- `"asyncRewake": True` gives the Hook its own process, and Claude Code runs it in the background.
- `lib/event.py`'s `read_event()` and `field(event, "a.b")` read the payload.
- `lib/feedback.py`'s `context(name, event_name, body)` adds context for the Agent, and `block(name, body)` refuses with exit 2. `feedback.CONTEXT_LIMIT` is the length up to which context reaches the Agent whole.
- `transcript.harness_authored` in `lib/transcript.py` recognizes a prompt that no person typed.
- Claude Code runs the rulebook rules through the rulebook mod, and Codex through `rulebook hook`.
- `tests/hooks/test_crash_contract.py` covers every new Hook on malformed input.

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
