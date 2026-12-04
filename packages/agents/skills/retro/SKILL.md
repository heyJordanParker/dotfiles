---
name: retro
description: Run a postmortem of this project's recent sessions. Find each correction the Architect made and its root cause, check every earlier action item, and land each fix through /remember. Use when the Architect says "retro", and when a loop's retro tick fires.
---

# Retro

- It copies Google SRE's postmortem: each failure gets its root cause and one action item, and each later retro reports every earlier action item as held, recurred, or unfixed.
- It judges how the work ran: the corrections, the rework, the waits, and the Process the agents followed. It never reviews the code.
- The window runs from the previous retro report to now, or covers the window the Architect names.

## 1. Read the window

- `cmod sessions list --since <window> --json` lists this project's sessions in the window, as `--since 4h`, and `cmod sessions read messages <id> --json` reads each one.
- The Architect's corrections are the prompts the Architect typed. A prompt that starts with `Another Claude session sent a message:`, a dispatch, or a Skill body is not one.
- The newest `docs/agents/<YYYYMMDD>-retro/report.md` holds the earlier action items.
- `git log` since the window's start shows what changed in the Prompts, hooks, rules, and Skills.

## 2. Find each correction and its root cause

### Ask why until the answer is in the setup
Each correction names what the agent did and what the Architect wanted. The root cause is the Prompt line the agent did not follow, or the gap where no line exists. "The agent was careless" is never a root cause.

### Group corrections with one root cause into one finding
A repeat raises the finding's cost, never the finding count.

## 3. Mark every earlier action item

Mark each one held, recurred with the session and time, or unfixed.

## 4. Land each finding through /remember

Each finding's action item is the change /remember lands. A program check beats a sentence wherever a program can catch the failure.

## 5. Write the report

Write it to `docs/agents/<YYYYMMDD>-retro/report.md`, and reply with it.

Template:
  ## Retro <window start> to <window end>
  ### Earlier action items
  - <retro date> finding <n>: held | recurred (<session>, <time>) | unfixed
  ### Findings, costliest first
  1. **<what failed>.** Session: <id>, <time>. Corrections: <count>. Root cause: <the line ignored, or the gap>. Action: <the change /remember landed, and its commit or issue>.
