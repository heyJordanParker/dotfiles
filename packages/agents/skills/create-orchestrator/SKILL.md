---
name: create-orchestrator
description: Give a project its own orchestrator, as an agent file with the project's facts and a running session. Use when a project gets an orchestrator, and when the session that runs a project does so as no agent.
---

# Create a project's orchestrator

The roles say how every orchestrator works. The project's own agent adds only the facts no other project has, so nothing from a role stands in it.

## 1. Write the agent

`.agents/agents/<project>-orchestrator.md`, where `<project>` is the name of the repository's folder and of its Board channel:

  ---
  description: |
    <project>'s orchestrator. Runs the project from the Architect's request to the result he uses.
  roles: [orchestrator, architect]
  color: <one no other agent of the project has>
  model: opus
  effort: medium
  recall: project
  history: linear
  ---

  # Facts

  - Builders: <each one's name, and the systems it builds>
  - <what only this project's orchestrator needs: how it ships, its machines, its limits on money>

IF the project has an architect of its own:
### Leave `architect` out of the roles

IF every agent of the project needs a fact:
### Write it into the project's `CLAUDE.md` instead

IF an older file holds the facts:
### Move them here, and delete that file in the same commit

## 2. Give it builders

### Start with one builder
Each builder has its own worktree: `git worktree add worktrees/<name> -b <name> origin/<development branch>`, with `/worktrees/` in `.gitignore`. Start it with `cmod sessions start "<its first thread>" --agent-type engineer --title <name> --cwd <repository>/worktrees/<name>`.

IF the Architect set the project up otherwise:
### Keep what he set up

## 3. Start it

IF a session already runs the project:
### Make that session the orchestrator
`cmod sessions update <session> --title <project> --agent-type <project>-orchestrator --parent ''`, then `cmod sessions restart <session>`.

IF no session does:
### Start one
`cmod sessions start "You run <project>. Work its Board yourself, in this session." --agent-type <project>-orchestrator --title <project> --cwd <repository>`, then `cmod sessions update <session> --parent ''`.

The empty parent puts it in the Architect's own list.

## 4. See that it got everything

`cmod roles --cwd <repository>` names the agent with its roles. Ask the session for a heading of each role and one of its facts, and post its answer in the thread of this work.
