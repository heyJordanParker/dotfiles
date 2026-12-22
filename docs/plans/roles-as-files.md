# Roles and orchestrators become the files cmod reads

## Problem
cmod composes a session from its roles and its agent, and `cmod roles` on this Mac lists no role, because dotfiles holds none. Three things stand in for them today.
- Every project orchestrator pulls the shared text in with `@~/.agents/orchestrator.md`, and a Hook of ours, `agent_instructions.py`, expands it into the session.
- "You own orchestration and the Architecture." is copied into every orchestrator's file, because no architect role exists to say it.
- The Pipeline names an Architect role that no file defines.

Source: #th_j2ozjhsbvu6y, from the agents-and-roles architecture Jordan approved, now cmod's `docs/plans/systems/agents-and-roles.md`: "define an orchestrator role, design that & have that shared between ALL", and "roles go into my dotfiles".

The thread asks for each agent as a folder with `AGENT.md` and `INSTRUCTIONS.md`. cmod 32.0.0 replaced that format: an agent is one file, and its body is its instructions. This Plan follows 32.0.0.

## packages/agents
### Capabilities
It has no Capabilities.md yet. The work adds one with these lines:
```diff
+ - A person can write a role once and have it reach every agent that lists it.
+ - An agent can hold several roles at once, and its own instructions after them.
+ - An agent can keep its instructions through a compaction.
```
### Precedent
Ansible's roles, as cmod copied them: a playbook lists its roles in order, each role holds what every playbook with it shares, and the playbook's own part comes last. Deviation: a role is one file, not a folder, as cmod defines it.
### API changes
```diff
+ ~/.agents/roles/orchestrator.md
+ ~/.agents/roles/architect.md
+ <project>/.agents/agents/<project>-orchestrator.md
- ~/.agents/orchestrator.md
- <project>/.claude/agents/<project>-orchestrator/
- the agent_instructions Hook, and /agent-instructions
```
### Depends on
cmod 32.0.0 or later. All three computers run 33.5.1.

## packages/rulebook
### Capabilities
none
### Precedent
none. It reads one more folder.
### API changes
none
### Depends on
packages/agents, for where an agent's file lives.

## Overlaps
- The Architecture's owner is stated in the shared orchestrator text and in every orchestrator's file. The architect role owns it now, and both lines go.
- An agent's instructions reach a session through our Hook and through cmod. cmod owns it, and the Hook goes.

## UX changes
- `cmod roles` lists the two roles, and each orchestrator with the roles it holds.
- Each orchestrator's session shows both roles as labels.
- Every agent keeps its color and icon in Claude Code. cmod-claude-code reads them only from `.claude/agents` today, so a moved orchestrator would lose them. #th_qmyrr5icsnej makes it read `.agents/agents` too, and no project moves before that is released.

## Architecture
The orchestrator role is today's `orchestrator.md` under frontmatter, less its line about the Architecture. The architect role:
```md
---
description: Owns the project's Architecture and checks each Proof.
color: purple
---
# Architect
- You own your project's Architecture: its Modules, their Public
  APIs, and which one depends on which.
- You check each builder's Proof against its accepted Plan.
```
A project's orchestrator, in one file:
```md
---
description: <project>'s orchestrator. <what it owns>
roles: [orchestrator, architect]
model: opus
effort: medium
recall: project
history: linear
---
# Facts
```
Order, so that no session ever starts without its instructions or with them twice:
1. The roles land. `~/.agents/orchestrator.md` becomes a link to the orchestrator role, so an unmoved project reads the same text. The rulebook looks for an agent in `.agents/agents` before `.claude/agents`, and its Prompt rules cover both new folders.
2. dotfiles moves its own orchestrator, then runs the checks below.
3. Each project's orchestrator moves its own file and restarts, from one thread in how-we-work. Jarvis and the project manager move theirs, and php# moves its builder.
4. With no `.claude/agents/*/INSTRUCTIONS.md` left, the Hook, its library, its settings lines, the link, /agent-instructions, and the 9,500-character limit are deleted. /create-orchestrator and /cc's writing-agents.md teach the one file from step 1 on.

What stays: `cto`, `debugger`, `designer`, `engineer`, `explorer`, `researcher`, and `tester` keep their single files. That is already cmod's format, and Claude Code dispatches them as Subagents from the same files.

Step 2 waits for cmod-claude-code's release of #th_qmyrr5icsnej, because dotfiles' own orchestrator has a color to lose.

The web app's instructions page loses nothing. It lists only `~/.agents/agents`, where the seven shared agents are single files that it already reads, and no project's orchestrator ever showed there. Revision 1 was wrong to name it.

In this Plan, Jordan is always named Jordan, and `architect` means only the role an agent holds.

What it costs: a session started with plain `claude --agent <project>-orchestrator`, outside cmod, no longer finds the agent.

## Verification
Already run on cmod 33.5.1, in a scratch project:
- An agent in one file with both roles held the whole orchestrator role, the architect role, and its own Facts, in that order. cmod passes them with `--append-system-prompt`, so Claude Code keeps its own prompt.
- An agent left in `.claude/agents` with the same `roles:` line got no role, so each project has to move its file.

To run on the build:
- `cmod roles --cwd ~/dotfiles` prints `dotfiles-orchestrator  orchestrator, architect`.
- A fresh `dotfiles-orchestrator` session quotes one heading of each role and one of its Facts, and quotes them again after `cmod sessions compact`.
- An agent defined only in `.agents/agents` is drawn with its color and icon, before dotfiles moves its own.
- A rulebook test: an agent in `.agents/agents` with `readonly: true` is refused a write.
- After step 4, `ls ~/Developer/*/.claude/agents/*/INSTRUCTIONS.md` finds no file.

## Done when
- Jordan edits `packages/agents/roles/orchestrator.md` once, and the next session of every orchestrator starts with the edit.
- `cmod roles` names both roles in every project, and no orchestrator's file repeats a line of either.
- The Hook is gone, and an orchestrator started after that still quotes its roles and its Facts.
- No agent lost its color or icon in the move.

## Revisions
1. The two roles, one file per orchestrator, and the Hook's end.
2. The Capability line names Jordan. Agents keep their color and icon, through a task that is released before any project moves. The web app's page is not touched.
