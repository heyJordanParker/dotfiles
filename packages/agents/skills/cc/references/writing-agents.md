# Writing Agents

The Process for writing an Agent: frontmatter, one Frame, and that Frame's Principles. The subagent reference at <https://code.claude.com/docs/en/sub-agents> holds every Harness key and how `claude --agent` and the Agent tool use them.

## 1. Make the Agent a folder

An Agent is a folder `agents/<agent>/`:
- `AGENT.md` holds only frontmatter, so Claude Code keeps its own system prompt.
- `INSTRUCTIONS.md` holds the Frame and its Principles. Its `@` imports load as a CLAUDE.md's do, and `agent_instructions.py` hands it to every session and Subagent that runs the Agent.
- INSTRUCTIONS.md and every file it imports stay under 10,000 characters together. Past that, the files that do not fit arrive only as paths the Agent must read.

IF the Agent must run without Claude Code's system prompt:
### Write it as one file, `agents/<agent>.md`
Its body replaces Claude Code's whole system prompt and loads no `@` import.

## 2. Put only agent-owned content in it

- A Process lives in a Skill, and Rules live in a Rule File.
- An Agent exists only when a recurring Task needs a different Frame, tools, model, or permissions.

## 3. Write the frontmatter

- `name` matches the folder name, or the filename of a one-file Agent, and holds no `:`, which Claude Code reserves for plugin names. `description` is the only trigger: what the Agent does, then "Use when…".
- `model` names the category, `opus`, `sonnet`, or `haiku`, because a pinned version goes stale on the next release and the category already resolves to the long-context variant.
- `effort` sets a dispatched Agent's effort, and an Agent tool call's `effort` parameter overrides it. Without either, a Subagent on a model other than the session's does not take the session's level. A session running as the Agent takes it from `modelSettings.<model>.effortLevel` in `settings.json`.
- `omitClaudeMd: true` starts the Subagent without the user and project CLAUDE.md files, so it loses the global Principles. Set it only on an Agent whose dispatch Prompt carries everything it needs.
- `autoCompactWindow` lowers the Subagent's auto-compact window, to no less than 100,000 tokens. It never raises the window.

### Leave `skills:` out
Every Skill loads when its description matches the Task. A preload injects each listed Skill's whole body on every dispatch.

Template, `agents/<agent-name>/AGENT.md`:
  ```yaml
  ---
  name: <agent-name>
  description: <What the agent does>. Use when <the Task>.
  model: opus
  mode: build
  ---
  ```

Template, `agents/<agent-name>/INSTRUCTIONS.md`:
  ```md
  You are <Frame>.

  ## Principles

  - <How this Frame decides when the choice is unclear.>
  ```

## 4. Declare what the Agent may reach

These keys are ours, and rulebook rules enforce them on both Harnesses:
- `readonly: true` takes writing away: the write tools, every shell command that changes the tree, and output redirection. `block-writes-by-readonly-agents` refuses them. Omit it for an Agent that writes or runs a suite, a build, or a package manager.
- `ssh: enabled` lets the Agent reach another machine. Absent, it reaches none.
- `mode: build` does the work itself, and `mode: orchestrate` hands Tasks to Subagents one layer down. Write it on every Agent.

IF a read-only Agent needs a command the guard refuses:
### Add the command to `READERS` in the rulebook package's `lib/shell.ts`
It is the one allowlist. The refusal names the blocked command.

Never: relying on `tools:` alone to make an Agent read-only, because codex drops it and the shell stays open on both Harnesses.
