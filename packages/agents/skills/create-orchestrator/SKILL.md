---
name: create-orchestrator
description: Create a project's orchestrator agent, `<project>-orchestrator`, in the folder format /agent-instructions sets up, with the shared orchestrator instruction, the project's own Facts, and recall without branches, then make the project's running orchestrating session that agent. Use when a project gets an orchestrator, or when its orchestrating session runs as no agent.
---

# Create Orchestrator

- An orchestrator owns its project's triage, designs, Decisions, releases, and Architecture, and talks to every other project through the Board. `~/.agents/orchestrator.md` holds the instruction every orchestrator shares.
- The agent is a folder in the project, as /agent-instructions says: `.claude/agents/<project>-orchestrator/` with `AGENT.md` and `INSTRUCTIONS.md`.
- `<project>` is the repository folder's name, which is also its Board channel.

## 1. Decide the role

IF `<repository>/.claude/agents/<project>-architect/` exists:
### Give the orchestrator orchestration only
The role line reads `You own orchestration. <project>-architect owns the Architecture, and you bring it every Architecture change.`

IF no `<project>-architect` agent exists:
### Give the orchestrator orchestration and Architecture
The role line reads `You own orchestration and the Architecture.`

## 2. Write AGENT.md as the front matter only

Template:
  ---
  name: <project>-orchestrator
  description: |
    <project>'s orchestrator. Owns its triage, designs, Decisions, and
    releases, hands each thread to a builder, and judges what returns.
  color: <a color no other agent in the project uses>
  model: opus
  effort: medium
  metadata:
    totalrecall:
      memory: project
      history: linear
  ---

`history: linear` keeps one history per conversation, with no branch per message.

## 3. Write INSTRUCTIONS.md

Template:
  @~/.agents/orchestrator.md

  <the role line from step 1>

  # Facts

  - Builders: <one Sonnet builder, or each builder the Architect set up, with its model and its lane or worktree>
  - <each other Fact this project's orchestrator needs: its verify Skill, its ship command, its machines>

### Give a new project one Sonnet builder
One Opus orchestrator on medium effort running one Sonnet builder on medium effort is the default. A project the Architect set up with other builders keeps exactly those.
Never: a builder count changed from the one the Architect set up.

### Move the project's orchestrator Facts here in the same commit
Facts in an older agent file, such as `.claude/agents/orchestrator.md`, or in a loop's `loop.md`, move here, and their old copy is deleted, as /agent-instructions step 3 says. A loop's tick, queue, status script, and hooks go: Board posts wake the orchestrator. Restart every running session of the project with `cmod sessions restart <session>` in the turn the loop's files go, because a running session still calls the hooks it loaded.
Never: a line of `~/.agents/orchestrator.md` repeated in INSTRUCTIONS.md.

## 4. Check what the orchestrator's sessions receive

Run /agent-instructions' check with `<project>-orchestrator`. The output holds a `Contents of` block for `~/.agents/orchestrator.md` and one for INSTRUCTIONS.md, under 9,500 characters together.

## 5. Make the project's orchestrating session the agent

IF a session already orchestrates the project:
### Resume it once as the agent
`cmod sessions update <session> --title <project>-orchestrator --agent-type <project>-orchestrator --parent ''`, so no other session owns it and hears its turns, then `cmod sessions restart <session>`, so it resumes as the agent and receives its instructions.

IF no session orchestrates the project:
### Start one as the agent
`cmod sessions start "You are <project>'s orchestrator. Run orchestrator.md yourself, in this session." --agent-type <project>-orchestrator --title <project>-orchestrator --cwd <repository>`.

## 6. Prove it and post the Evidence

Commit the agent folder with /commit. Post step 4's output and the session's id in the project's thread for this work, as /board says.
