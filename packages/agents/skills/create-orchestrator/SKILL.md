---
name: create-orchestrator
description: Create a project's orchestrator agent, `<project>-orchestrator`, as one file that lists the shared roles it holds and the project's own Facts, then make the project's running orchestrating session that agent. Use when a project gets an orchestrator, when its orchestrator still lives in `.claude/agents/`, or when its orchestrating session runs as no agent.
---

# Create Orchestrator

- An orchestrator runs its project and talks to every other project through the Board. The `orchestrator` role holds the instructions every orchestrator shares, and the `architect` role gives it the project's Architecture.
- The agent is one file in the project, `.agents/agents/<project>-orchestrator.md`, as /cc's writing-agents.md says.
- `<project>` is the repository folder's name, which is also its Board channel.

## 1. Decide the roles

IF the project has its own `<project>-architect` agent:
### Give the orchestrator the orchestrator role alone
`roles: [orchestrator]`, and the architect agent lists `roles: [architect]`.

IF it has none:
### Give the orchestrator both roles
`roles: [orchestrator, architect]`.

## 2. Write the agent's file

Template:
  ---
  description: |
    <project>'s orchestrator. Owns its triage, designs, Decisions, and
    releases, hands each thread to a builder, and judges what returns.
  roles: [orchestrator, architect]
  color: <a color no other agent in the project uses>
  model: opus
  effort: medium
  recall: project
  history: linear
  ---

  # Facts

  - Builders: <one Sonnet builder, or each builder the Architect set up, with its name, its model, and its lane>
  - <each other Fact this project's orchestrator needs: its verify Skill, its ship command, its machines>

`history: linear` keeps one history per conversation, with no branch per message.

### Give a new project one Sonnet builder
One Opus orchestrator on medium effort running one Sonnet builder on medium effort is the default. A project the Architect set up with other builders keeps exactly those.
Create each builder's worktree from the root folder, with the builder's name as the folder and the branch: `git worktree add worktrees/<name> -b <name> origin/<development branch>`. Add `/worktrees/` to `.gitignore`, and start the builder with `--cwd <repository>/worktrees/<name> --title <name>`.
Never: a builder count changed from the one the Architect set up.

### Move the project's orchestrator Facts here in the same commit
Facts in an older agent file, such as `.claude/agents/<project>-orchestrator/INSTRUCTIONS.md` or `.claude/agents/orchestrator.md`, or in a loop's `loop.md`, move here, and the old file or folder is deleted in the same commit. Drop its `@~/.agents/orchestrator.md` line and its role line, which the roles now say. A loop's tick, queue, status script, and hooks go: Board posts wake the orchestrator. Restart every running session of the project with `cmod sessions restart <session>` in the turn the loop's files go, because a running session still calls the hooks it loaded.
Never: a line of either role repeated in the file.

## 3. Check what the orchestrator's sessions receive

`cmod roles --cwd <repository>` lists `<project>-orchestrator` with each role from step 1.

## 4. Make the project's orchestrating session the agent

IF a session already orchestrates the project:
### Resume it once as the agent
`cmod sessions update <session> --title <project>-orchestrator --agent-type <project>-orchestrator --parent ''`, so no other session owns it and hears its turns, then `cmod sessions restart <session>`, so it resumes as the agent and receives its roles and its Facts.

IF no session orchestrates the project:
### Start one as the agent
`cmod sessions start "You are <project>'s orchestrator. Work your Board yourself, in this session." --agent-type <project>-orchestrator --title <project>-orchestrator --cwd <repository>`.

## 5. Prove it and post the Evidence

Commit the agent's file with /commit. Ask the session to quote one heading of each role and one of its Facts. Post its answer, step 3's output, and the session's id in the project's thread for this work, as /board says.
