---
name: retro
description: Find out what went wrong in how the recent work of a project ran, down to its cause, and file what keeps it from happening again. Use when the Architect says "retro", and when the scheduled review of the work asks for it.
---

# Retro

- Precedent: the postmortem of Google's SRE teams. Each failure gets its cause and one action with an owner, and the next retro says whether the earlier actions held.
- It covers the time since the last retro, or the time the Architect names.
- It judges how the work ran. The code is /architecture-review's.

## 1. Read what happened

- **The sessions:** `cmod sessions list --since <time> --json`, then `cmod sessions read messages <id> --json` for each.
- **The threads:** `cmod board read <channel>`, with their stages, owners, and due times, plus `cmod board tasks <channel> --state canceled --json` to audit canceled work and its reasons.
- **Daily all-projects run (from `parkerlabs`):** run across every channel and running session across devices (`cmod sessions list --every-project --running` and `cmod telemetry sum --since 24h --by agent --by session --every-device`), compare `/flow-numbers` against the last report in the retro thread, report whether each finding from the last report is fixed now, and reply in the retro thread.
- **The earlier actions:** the newest `docs/agents/<YYYYMMDD>-retro/report.md`.
- **What changed meanwhile:** `git log` of the instructions and checks, and the CI runs with `gh run list`.

## 2. Find the failures

### Look for these five kinds
1. **Corrections:** each time the Architect corrected the work. A message from another session is not his.
2. **Waiting:** a builder without work, work done twice, and a step that began late.
3. **Wrong starts:** a design a builder had to ask back about, and a cause that turned out false.
4. **Precedents:** a design with none, with a mix of several, or with another one than its Module's `Precedent.md` names.
5. **Order:** work that mattered more and waited.

### Ask why until the answer is in what the agent was given
That is a line that led it wrong, two lines that disagree, a check that doesn't exist, or a step nobody owns. Failures with one cause are one finding, and each repeat raises what it costs.
Never: "the agent was careless" as a cause.

## 3. Say of each earlier action whether it held, is not done yet, or happened again, with the session and the time

## 4. File one action for each finding

IF it is about how agents think or write:
### Send it where /remember says

IF it is about anything else:
### File it with /triage, in the channel of the project that owns the fix

## 5. Write the report to `docs/agents/<YYYYMMDD>-retro/report.md`, and reply with it
Fill in this Template:

  ## Retro, <start> to <end>

  ### Earlier actions
  - <what it was to stop>: <held, happened again, or not done>

  ### Findings, the most costly first
  1. **<What failed.>** <Where and when.>
     What it cost: <corrections, waiting, or work done twice>
     Cause: <the line, the missing check, or the step nobody owns>
     Action: <the thread, and who has it>
