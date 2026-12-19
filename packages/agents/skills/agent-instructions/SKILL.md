---
name: agent-instructions
description: Give an Agent its own instructions while Claude Code keeps its system prompt, by splitting the Agent into AGENT.md and INSTRUCTIONS.md. Use when creating an Agent, writing or moving an Agent's instructions, or moving them out of a CLAUDE.md or an agent file's body.
---

# Agent instructions

- Claude Code replaces its whole system prompt with an agent file's body. So an Agent that writes its instructions into that body loses Claude Code's prompt.
- An Agent with its own instructions and Claude Code's prompt is a folder of two files:
  ```text
  agents/<agent>/
  ├── AGENT.md          <- the frontmatter only. Claude Code loads it and keeps its own prompt.
  └── INSTRUCTIONS.md   <- the Agent's instructions, with @ imports
  ```
- The `agent_instructions` Hook adds INSTRUCTIONS.md to every session and Subagent running the Agent, at startup, /clear, compaction, and a resume that names `--agent`.

## 1. Write AGENT.md as the frontmatter and nothing else

/cc's writing-agents.md owns the frontmatter keys.
Never: a line of instructions after AGENT.md's closing `---`.

## 2. Write the instructions in INSTRUCTIONS.md

- `@path` imports a file the way a CLAUDE.md does: from the file that holds it, `~/` and absolute paths allowed, four hops deep, none from inside backticks or a code block.
- A project Agent imports only files inside its project, and the shared instructions under `~/.agents/`, such as `@~/.agents/orchestrator.md`.
- INSTRUCTIONS.md and every file it imports stay under 9,500 characters together, so the session sees all of them. A file past that arrives only as its path, and an edit that grows INSTRUCTIONS.md past 9,500 is refused.

IF an Agent already holds its instructions in a one-file `agents/<agent>.md` or in a CLAUDE.md:
## 3. Move them into the folder in one commit

1. Make `agents/<agent>/`.
2. Put the old file's frontmatter, unchanged, in `AGENT.md`.
3. Put its body, or the CLAUDE.md lines that are this Agent's, in `INSTRUCTIONS.md`.
4. Delete the old file, or those CLAUDE.md lines, so the instructions live in one place.

## 4. Check what the Agent's sessions receive

Template:
  printf '{"hook_event_name":"SessionStart","source":"startup","agent_type":"<agent>"}' \
    | CLAUDE_PROJECT_DIR=<project> python3 ~/.agents/hooks/agent_instructions.py

The output holds a `Contents of <path> (<agent>'s instructions):` block for INSTRUCTIONS.md and one for each file it imports.

IF a session already runs and should run as the Agent:
## 5. Resume it once as the Agent

`claude --resume <session> --agent <agent>` makes it the Agent from then on, and adds the instructions once.
