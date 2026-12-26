# WHY

The source of every shared Skill, Agent, Command, and Hook. Each file type holds one kind of Prompt, as `docs/architecture/Architecture.md` lays out.

# Facts

- A role is one `roles/<role>.md`, stowed to `~/.agents/roles/`. cmod gives its body to every session whose Agent lists it. A project's own Agent is one `<project>/.agents/agents/<agent>.md`.
- A new Skill directory needs `python3 scripts/sync.py`, which links it into `~/.agents/skills`, and a line in the README's Talents list. `claude plugin validate packages/agents/skills` checks its frontmatter.
- `readonlyRefusal` in `packages/rulebook/lib/shell.ts` decides what an Agent with `readonly: true` may run. The lists above it in that file hold the programs that only read, and the subcommands of `git`, `gh`, and `cmod` that do.
- A principle is one `principles/<name>.md` in `packages/claude`, which the global CLAUDE.md imports.
- An Agent is one `agents/<agent>.md`, dispatched as a Claude Subagent by that name. Its body is its instructions. The same holds for a profile's own Agents under `packages/claude/profiles/<name>/agents/`.
- `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=2` caps nesting at the architect's session, its Subagent, and that Subagent's team. A call that carries `agent_id` is a Subagent's. For a call without one, `startedDefinition` in `packages/rulebook/lib/session.ts` asks cmod who started the session, and holds it to its agent's definition when an agent opened it, or when it has a parent and its definition is `readonly: true`. The architect's sessions stay his, because no agent opened them and they have no parent.
- A command carried inside another one, such as a shell's `-c` string or an `ssh` line, reaches the rulebook rules by name, because `parseShell` of `@cmodjs/core` reads it.
- `tools:` is the Harness's own field, honoured natively by Claude and not by codex, so `block-writes-by-readonly-agents` also refuses the write tools on codex to an Agent whose `tools:` names none. Claude reaches the same answer by never offering them. An Agent with no `tools:` line has every tool on both Harnesses.
- An agent codex spawns is gated by the role codex names on the payload as `agent_type`, and a role with no definition of ours, such as codex's own `default` and `worker`, may write, and is refused ssh and branch changes. An interactive codex session names no Agent and is never gated by a declaration. Our roster is not published as codex roles: a role backed by a `config_file` fails to apply in codex 0.153.4, so a role file would govern nothing and would shadow codex's own.
- The `/cc` Skill is the Process for writing Prompts.

@Capabilities.md
