# WHY

The source of every shared Skill, Agent, Command, and Hook. Each file type holds one kind of Prompt, as `docs/architecture/Architecture.md` lays out.

# Facts

- A role is one `roles/<role>.md`, stowed to `~/.agents/roles/`. cmod gives its body to every session whose Agent lists it. A project's own Agent is one `<project>/.agents/agents/<agent>.md`.
- An Agent is one `agents/<agent>.md`, dispatched as a Claude Subagent by that name, or, until every project has moved, a folder `agents/<agent>/` whose `AGENT.md` holds only front matter, so Claude Code keeps its own system prompt, and whose `INSTRUCTIONS.md` holds its instructions. `agent_instructions.py` gives `INSTRUCTIONS.md`, its `@` imports expanded as a CLAUDE.md's, to each session and Subagent Claude names that Agent for, in every config root. Both forms hold for a profile's own Agents under `packages/claude/profiles/<name>/agents/` too.
- `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=2` caps nesting at the architect's session, its Subagent, and that Subagent's team. A call is a Subagent's only when it carries `agent_id`, which Claude sends only inside a Subagent call. The architect's sessions started with `--agent` carry `agent_type` without `agent_id`, so they stay his.
- A command carried inside another one, such as a shell's `-c` string or an `ssh` line, reaches the rulebook rules by name, because `parseShell` of `@cmodjs/core` reads it.
- `tools:` is the Harness's own field, honoured natively by Claude and not by codex, so `block-writes-by-readonly-agents` also refuses the write tools on codex to an Agent whose `tools:` names none. Claude reaches the same answer by never offering them. An Agent with no `tools:` line has every tool on both Harnesses.
- An agent codex spawns is gated by the role codex names on the payload as `agent_type`, and a role with no definition of ours, such as codex's own `default` and `worker`, is gated by none. An interactive codex session names no Agent and is never gated by a declaration. Our roster is not published as codex roles: a role backed by a `config_file` fails to apply in codex 0.153.4, so a role file would govern nothing and would shadow codex's own.
- The `/cc` Skill is the Process for writing Prompts.

@Capabilities.md
