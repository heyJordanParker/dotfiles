# Writing Agents

The Process for writing an Agent: frontmatter, one Frame, and that Frame's Principles. Step 2 says which file holds them. The subagent reference at <https://code.claude.com/docs/en/sub-agents> holds every Harness key and how `claude --agent` and the Agent tool use them.

## 1. Put only agent-owned content in the Agent

- The Agent's instructions hold one Frame and its Principles.
- A Process lives in a Skill, and Rules live in a Rule File.
- An Agent exists only when a recurring Task needs a different Frame, tools, model, or permissions.

## 2. Put the Agent in the one file that fits how it runs

- An Agent that runs as its own session is `<project>/.agents/agents/<agent>.md`. cmod gives the session each role the Agent lists, in order, then the file's body, and Claude Code keeps its own system prompt. The instructions stay through every compaction.
- An Agent that other Agents dispatch as a Subagent is `packages/agents/agents/<agent>.md` in dotfiles, or `.claude/agents/<agent>.md` in a project. Claude Code replaces its own system prompt with the body.
- A role is `~/.agents/roles/<role>.md`, from `packages/agents/roles/` in dotfiles: what every Agent that holds it shares. An Agent names its roles in `roles: [<role>, <role>]`.

`cmod roles --cwd <project>` lists each Agent with the roles it holds.
Never: a line of a role repeated in an Agent's body.

## 3. Write the frontmatter

- `name` matches the Agent's file or folder name and holds no `:`, which Claude Code reserves for plugin names. `description` is the only trigger: what the Agent does, then "Use when…".
- `model` names the category, `opus`, `sonnet`, or `haiku`, because a pinned version goes stale on the next release and the category already resolves to the long-context variant.
- `effort` sets a dispatched Agent's effort, and an Agent tool call's `effort` parameter overrides it. Without either, a Subagent on a model other than the session's does not take the session's level. A session running as the Agent takes it from `modelSettings.<model>.effortLevel` in `settings.json`.
- `omitClaudeMd: true` starts the Subagent without the user and project CLAUDE.md files, so it loses the global Principles. Set it only on an Agent whose dispatch Prompt carries everything it needs.
- `autoCompactWindow` lowers the Subagent's auto-compact window, to no less than 100,000 tokens. It never raises the window.

### Leave `skills:` out
Every Skill loads when its description matches the Task. A preload injects each listed Skill's whole body on every dispatch.

Template, the frontmatter:
  ```yaml
  ---
  name: <agent-name>
  description: <What the agent does>. Use when <the Task>.
  model: opus
  ---
  ```

Template, the instructions:
  ```md
  You are <Frame>.

  ## Principles

  - <How this Frame decides when the choice is unclear.>
  ```

## 4. Declare what the Agent may reach

These keys are ours, and rulebook rules enforce them on both Harnesses:
- `readonly: true` takes writing away: the write tools, every shell command that changes the tree, and output redirection. `block-writes-by-readonly-agents` refuses them. Omit it for an Agent that writes or runs a suite, a build, or a package manager.
- `ssh: enabled` lets the Agent reach another machine. Absent, it reaches none.

IF a read-only Agent needs a command the guard refuses:
### Add the command to `READERS` in the rulebook package's `lib/shell.ts`
It is the one allowlist. The refusal names the blocked command.

Never: relying on `tools:` alone to make an Agent read-only, because codex drops it and the shell stays open on both Harnesses.
