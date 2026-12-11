---
name: create-loop
description: Write a repository its own work loop, a Process and a queue file that move each item through fixed stages on a cron tick, with a retro every 4 hours. Use when the Architect wants a repository maintained, or a migration run, by a loop instead of by hand.
---

# Create Loop

- The loop copies a Kanban board: each item sits in exactly one stage, moves forward through fixed stages, and a limit on work in progress keeps workers finishing before they start more. Its retro copies Google SRE's postmortem through /retro. Its tick copies php#'s maintain tick, whose hook puts the whole Process into every tick.
- The loop is four files in the target repository's `.claude/loop/`: `loop.md`, the Process each tick follows, `queue.md`, every lane and every item with its stage, `tick.py`, which computes the loop's state so no tick judges it from text, and `hook.py`, which puts loop.md and tick.py's output into the session on every tick.
- A tick's cron prompt is its name alone, `Loop tick` or `Loop retro`. hook.py reads loop.md from disk on each tick and forces it into the context as one message, so an edit to loop.md reaches the next tick, and the Agent never chooses to load it. Every other prompt gets nothing.
- The Orchestrator running the loop owns the Architecture, triage, and every decision. Workers build one brief each and decide nothing.
- Designs live in the repository's tracked `docs/designs/`, as Kubernetes keeps its design proposals in its own repository. Triage commits an item's design there before any worker sees it.

## 1. Learn what the loop serves

Read the repository's Claude.md, its Critical Paths, and its verify Skill. Find where work arrives (issues, CI failures, the Architect's messages, a migration list) and how a change ships (a release script, a deploy, or a merge).

IF the repository has no `.claude/skills/verify/`:
### Write one with /create-verification first
The Verify stage runs it, so the loop cannot prove anything without it.

## 2. Write the stages into loop.md

### Write the whole Process into loop.md, never into a Skill
An Agent can skip loading a Skill, and a tick it runs from memory runs the wrong stages. loop.md names other Skills, such as /retro and the verify Skill, for the steps they own. A hook message holds 10,000 characters, and loop.md shares it with tick.py's report, so loop.md stays under 8,000 characters. Over the limit, hook.py sends `TICK INPUT TOO LONG` instead of the Process.

Each item holds one stage, and each stage ends in one named outcome:

1. **Intake.** The item goes into `queue.md` first, as the problem the User sees, with its source.
2. **Triage**, in its own Subagent, which reproduces the problem and ends in one outcome:
   - `brief`: the root cause, the Solution, the files, and the acceptance check, committed as `docs/designs/<YYYYMMDD>-<item>.md`. The item moves to Build.
   - `wontfix`: the reason. The item closes.
   - `needs-info`: the one question. The item waits for the Architect.
   - `proposal`: a Capability or UX change, committed as `docs/designs/<YYYYMMDD>-<item>.md`. The item waits for the Architect's approval.
3. **Build.** The worker that owns the brief's paths builds its whole batch, every open brief in its lane with the Critical Path first, and commits each one.
4. **Verify.** The verify Skill runs the item's Critical Path and writes Evidence to `docs/agents/<YYYYMMDD>-<item>/`. A red run sends the item back to Build with the run.
5. **Ship.** The repository's ship command runs. A push or a deploy runs only under the standing approval the Architect gave this loop, written in loop.md.
6. **Retro.** Each `Loop retro` tick runs /retro on the last 4 hours, and each finding enters the queue at Intake.

### Write each stage's outcome into the queue entry
Template:
  ## <the problem, as the User sees it>
  - source: <issue, CI run, or the Architect's words>
  - stage: intake | triage | build | verify | ship | closed
  - outcome: brief | wontfix | needs-info | proposal
  - design: docs/designs/<YYYYMMDD>-<item>.md
  - evidence: <docs/agents path, or the commit and its run>

## 3. Write the tick

### Copy hook.py unchanged and install its hook
Copy [hook.py](scripts/hook.py) to `.claude/loop/hook.py`, then run `python3 .claude/loop/hook.py install` from the repository root. It writes one UserPromptSubmit entry into `.claude/settings.json`, and removes the entries older versions wrote: each `Loop tick` and `Loop retro` prompt gets loop.md and tick.py's output in one message.

- loop.md's first step: on the first tick, create the crons with `CronCreate`, prompt `Loop tick` every 30 minutes and `Loop retro` every 4 hours.
- Each tick acts on tick.py's `ACT FIRST` line first, then answers every returned worker, then moves every item it can one stage forward, then gives each idle worker its next batch.
- A tick whose context shows `TICK INPUT MISSING`, `TICK INPUT STALE`, or `TICK INPUT TOO LONG` fixes that before anything else.
- Each worker owns a lane of paths, listed under `## Lanes` in queue.md, and Triage routes each brief to the lane that owns its paths.

### Write tick.py to print a short status report within 50 seconds
The report stays under 2,000 characters, because it shares the hook message with loop.md.
It reads queue.md, `cmod sessions read state <id> --json` for each lane's worker, and `gh run list`, and never a transcript file. It runs its inputs at once, because hook.py stops it at 50 seconds. A lane is idle when its worker's session is not running and its lane holds an open item. A lane whose worker shows no new message for 30 minutes while running is stalled. hook.py shows its `STAGES` line to the Architect on every tick.
Template:
  LANES:
    <lane>  <session id>  idle <minutes> min | running | stalled <minutes> min
  STAGES: intake <n>  triage <n>  build <n>  verify <n>  ship <n>
  RED: <each failing CI run or Verify run, with its item>
  ACT FIRST: <each idle or stalled lane, each red run, each lane two owners hold>

Template for a lane line in queue.md:
  - <lane>: session <id> | files: <globs> | next: <item heading>
- Build holds one batch per worker, and the loop runs at most 4 workers.
- A worker lives as long as its lane. The tick resumes it with its next batch instead of starting a new one.
- Each tick ends with a report: the item count per stage, each red check with its action, and each question waiting for the Architect.
- A correction from the Architect goes through /remember in the turn it arrives.

## 4. Prove the loop

Start a new session in the repository and type `Loop tick`. Its context holds all of loop.md and tick.py's output in one message, and it creates both crons. Then type any other message, and its context gets nothing from the loop. Then watch an item move a stage, and run the Verify stage on a built item and open its Evidence.
