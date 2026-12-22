---
name: retro
description: Run a postmortem of this project's recent sessions. Find each failure in how the work ran and its root cause, check every earlier action item, and file each fix. Use when the Architect says "retro", and when a loop's retro tick fires.
---

# Retro

- It copies Google SRE's postmortem: each failure gets its root cause and one owned action item, and each later retro reports every earlier action item as held, recurred, or unfixed.
- It judges how the work ran: the corrections, the idle time, the rework, the triage, and the Precedents. It never reviews the code.
- The window runs from the previous retro report to now, or covers the window the Architect names.

## 1. Read the window

- `cmod sessions list --since <window> --json` lists this project's sessions in the window, as `--since 4h`, and `cmod sessions read messages <id> --json` reads each one.
- The newest `docs/agents/<YYYYMMDD>-retro/report.md` holds the earlier action items.
- `cmod board read <channel>` shows the project's threads, each with its stage, owner, due, and trail.
- `git log` since the window's start shows what changed in the Prompts, hooks, rules, and Skills, and `gh run list` shows the CI runs.

## 2. Answer the five questions

1. **Corrections:** each prompt the Architect typed that corrected the work. A prompt that starts with `Another Claude session sent a message:`, a dispatch, or a Skill body is not one.
2. **Orchestration:** each worker's idle minutes, each run or round redone, and each tick or retro that started late.
3. **Triage:** each brief that came back as a worker's question, a missed file, or a wrong root cause.
4. **Precedent:** each design in the window against the `Precedent.md` of the Module it changed. A design that cites another system's Precedent, mixes two, or has none is a finding.
5. **Priority:** whether the Critical Path went first, and which work waited with no worker on it.

### Ask why until the answer is in the setup
The root cause is the Prompt line the agent did not follow, the check that did not exist, or the gap where no line exists. "The agent was careless" is never a root cause. Group failures with one root cause into one finding. A repeat raises the finding's cost, never the finding count.

## 3. Mark every earlier action item

Mark each one held, recurred with the session and time, or unfixed.

## 4. File each finding's action item

IF the repository has `.claude/loop/loop.md`:
### File it at triage with /board, and change nothing yourself
The loop's triage gives it an Owner, as every other item gets one.

IF the repository has no loop:
### Make the change with /remember

## 5. Write the report

Write it to `docs/agents/<YYYYMMDD>-retro/report.md`, and reply with it.

Template:
  ## Retro <window start> to <window end>
  ### Earlier action items
  - <retro date> finding <n>: held | recurred (<session>, <time>) | unfixed
  ### Findings, costliest first
  1. **<what failed>.** Question: <1-5>. Session: <id>, <time>. Cost: <corrections, idle minutes, or runs redone>. Root cause: <the line ignored, the missing check, or the gap>. Action: <the Board thread, or the change /remember made>.
