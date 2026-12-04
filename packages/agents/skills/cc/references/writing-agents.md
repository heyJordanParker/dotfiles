# Writing Agents

The Process for writing `agents/<agent>.md`: frontmatter, one Frame, and that Frame's Principles. The subagent reference at <https://code.claude.com/docs/en/sub-agents> holds every Harness key and how `claude --agent` and the Agent tool use them.

## 1. Put only agent-owned content in the file

- The body becomes the Agent's system Prompt, so it holds one Frame and its Principles.
- A Process lives in a Skill, and Rules live in a Rule File.
- An Agent exists only when a recurring Task needs a different Frame, tools, model, or permissions.

## 2. Write the frontmatter

- `name` matches the filename, and `description` is the only trigger: what the Agent does, then "Use when…".
- `model` names the category, `opus`, `sonnet`, `haiku`, or `fable`, because a pinned version goes stale on the next release and the category already resolves to the long-context variant.
- `effort` sets a dispatched Agent's effort. A session running as the Agent takes it from `modelSettings.<model>.effortLevel` in `settings.json`.

### Leave `skills:` out
Every Skill loads when its description matches the Task. A preload costs Context on every dispatch.

Template:
  ```yaml
  ---
  name: <agent-name>
  description: <What the agent does>. Use when <the Task>.
  model: opus
  mode: build
  ---

  You are <Frame>.

  ## Principles

  - <How this Frame decides when the choice is unclear.>
  ```

## 3. Declare what the Agent may reach

These keys are ours, and rulebook rules enforce them on both Harnesses:
- `readonly: true` takes writing away: the write tools, every shell command that changes the tree, and output redirection. `block-writes-by-readonly-agents` refuses them. Omit it for an Agent that writes or runs a suite, a build, or a package manager.
- `ssh: enabled` lets the Agent reach another machine. Absent, it reaches none.
- `mode: build` does the work itself, and `mode: orchestrate` hands Tasks to Subagents one layer down. Write it on every Agent.

IF a read-only Agent needs a command the guard refuses:
### Add the command to `READERS` in the rulebook package's `lib/shell.ts`
It is the one allowlist. The refusal names the blocked command.

Never: relying on `tools:` alone to make an Agent read-only, because codex drops it and the shell stays open on both Harnesses.
