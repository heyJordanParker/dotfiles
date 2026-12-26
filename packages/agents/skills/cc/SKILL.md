---
name: cc
description: Write or change what agents are told, such as a CLAUDE.md, a principle, a rule, a role, an agent, or a skill. Use before you change any line of one.
---

# Write for an agent

The reader is a strong model that knows software, writing, and how to plan. It fails for lack of what only we know, or because too many lines hide the few that matter. It never saw the case behind your line.

## Put it in the right block

- **Principle,** `principles/<name>.md`: how to think, true everywhere. A few sentences. There are few, because each costs every agent on every turn.
- **Rule,** `rules/<topic>.md`: how one kind of thing is done, wherever it comes up. `paths:` in its head loads it only for those files.
- **Skill,** `skills/<job>/SKILL.md`: the steps of one job, loaded when it is done. Its description says what it does and when to use it, and is all an agent sees before it opens it.
- **Role,** `roles/<role>.md`: what somebody decides and answers for, and how they see the work. Its head holds a description, a color, and what every agent with the role runs with, such as its model, its effort, its tools, or its permissions.
- **Agent,** `agents/<name>/AGENT.md`, or `agents/<name>.md` when that one file holds all of it: one worker, its roles, and the facts only it needs.
- **CLAUDE.md:** why a folder exists, how work runs there, and facts the code can't show.
- **The files beside it, designs, and decisions:** what a product is and was decided to be. /module-files and /decisions write them.
- **A check in code:** whatever a program can decide. It takes the place of the line.

## Write it in its shape

Every Prompt of ours has the same structure, so an agent finds the line it needs without reading the rest.

### Write a Rule as a `###` title with its explanation below
The title is the order itself. The explanation gives the reason, in a few sentences.

### Put a Condition above each Rule or step that does not always apply
A Condition is one IF line about something the agent can observe, and it owns the one Rule or step below it. Rules that always apply come first.

### Label an Example and a Never under their Rule
An Example shows the right result, from our own kind of work. A Never names what agents do instead, and stands only where they did it.

### Write a Fact as one sentence in a list, and a Template indented under its label
Example:

  - `uv run pytest tests/hooks` runs the Hook tests.

  IF you add a package:
  ### Add its entry to `scripts/stow.py` before you sync
  The sync reads only that file.
  Example: add `"ghostty"` to `CONFIG`, then run `python3 scripts/sync.py`.
  Never: `stow -t ~/.config/ghostty ghostty` by hand.

### Use defined terms
`~/.claude/Domain.md` holds the terms of every project, and a project's `Domain.md` its own. Take each term from there, with its capitals. An agent copies the words of its Prompts into its replies, so a vague word here becomes a vague reply.

### Write each sentence in plain, literal words
It names the real thing, says who does what, and has one meaning. It says what holds now, and git keeps the story behind it.
Never: a metaphor, a line cut so short that its reader has to guess, a number from a test, or a quote of the Architect.

IF a line on the subject exists already:
### Change that line
Every other line keeps what it says, because each one ended a mistake once. When you shorten, move, or take out another line, say beside your change what holds its meaning now. With nothing that holds it, the line stays.
Read the whole file and every other one on the subject first. A second line on one subject soon says something else.

## Open the reference for what you write
- A Skill that has to load, start, and run its steps: [building-skills.md](references/building-skills.md)
- An agent's head, tools, model, and context: [writing-agents.md](references/writing-agents.md)
- A Hook, for what has to happen whatever the agent decides: [automating-with-hooks.md](references/automating-with-hooks.md)
- A `CLAUDE.md`: [claude-md.md](references/claude-md.md)
- A plugin that gives this setup to another repository: [plugins-marketplace.md](references/plugins-marketplace.md)

## Then try it

You can't judge it by reading. /improve-instructions runs it on real situations before anyone gets it.
