# Hooks

The Process for making the Harness react to an event with a Hook.

## 1. Decide whether the behavior belongs in a Hook

- A Hook is automation the Harness runs at a fixed event in the Agent's run.
- A check that refuses a tool call, a write, a command, or a reply is a rulebook rule, written with /rulebook:write-rule.
- A Hook adds context, records session state, or reacts to a session event.
- A deterministic Hook is its Rule. Keep only the Fact that it exists, where an Agent needs to know it.

### Use a Hook when the behavior must hold at event time
A Hook runs when the event happens, whether or not the Agent applies the prose.

## 2. Pick the event and the matcher

- `UserPromptSubmit` carries `prompt` and `transcript_path`. Background completions, Skill injections, and interrupts fire it too, so skip a prompt that no person typed. It runs before a Skill or slash command expands, so `prompt` holds the typed `/<skill>` line, and a refusal also stops the Skill's `!` commands.
- `PreToolUse` and `PostToolUse` match tool names exactly and case-sensitively. `Write|Edit` is alternation, and `*` matches every tool.
- `SessionStart` matches `startup`, `resume`, `clear`, `compact`, or `fork`, and takes command or `mcp_tool` Hooks only.
- `Stop` exit 2 keeps the Agent working. Return 0 when `stop_hook_active` is true, so the Hook never loops.
- Inside a Subagent, tool and compaction events carry the parent's `session_id` plus `agent_id` and `agent_type`. `agent_id` is present only inside a Subagent.
- A Hook with `asyncRewake` runs in the background. Its exit 2 wakes the Agent with its stderr, and Claude Code stops waking after 8 exits in a row.
- The full event catalog and every payload field live at <https://code.claude.com/docs/en/hooks>.

## 3. Write it the way the repository writes its Hooks

The CLAUDE.md of the repository's Hook folder says where a Hook stands and how it gets wired. Without one, the Hook is an entry in `.claude/settings.json` that names its script.

## 4. Return output the Agent reads

- Exit 0 with JSON on stdout succeeds. Stdout shaped as a `{…}` object that is not valid JSON fails as a Hook error, so plain-text context never opens with `{`. Exit 2 refuses and shows stderr to the Agent.
- Claude Code escapes `<system-reminder>` tags in a Hook's output, so a Hook's context never reads as a system reminder.
- Context over 10,000 characters reaches the Agent as a file path and a 2,000-character preview.

### Name a Skill, never make a Hook invoke a `disable-model-invocation` Skill
An order to load such a Skill fails at the Skill tool's gate. A second use of a loaded Skill answers `instructions unchanged`, which means the Process is still in the conversation.

## 5. Verify the Hook

Claude Code reloads its settings when they change. `/hooks` shows what is registered, and `claude --debug` shows each run.

### Make Hooks independent
Hooks run in parallel with no guaranteed order. Share no mutable state between them.
