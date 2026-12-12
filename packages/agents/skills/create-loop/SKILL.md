---
name: create-loop
description: Write a repository its own work loop, a Process and a queue file that move each item through fixed stages on a scheduled tick, with a retro every 4 hours. Use when the Architect wants a repository maintained, or a migration run, by a loop instead of by hand.
---

# Create Loop

- The loop copies a Kanban board: each item sits in exactly one stage, moves forward through fixed stages, and a limit on work in progress keeps workers finishing before they start more. Its retro copies Google SRE's postmortem through /retro. Its tick is a cmod Board schedule, which copies Kubernetes CronJob with `concurrencyPolicy: Forbid`.
- The loop is three files in the target repository's `.claude/loop/`: `loop.md`, the Process each tick follows, `queue.md`, every lane and every item with its stage, and `tick.py`, which computes the loop's state so no tick judges it from text.
- Each tick is one prompt: `Loop tick` or `Loop retro`, then all of loop.md, then tick.py's output. The schedule runs that command fresh at each send, so an edit to loop.md reaches the next tick, and the Agent never chooses to load it.
- The schedules belong to the Orchestrator's session. They survive its restarts, move with it to another computer, and skip a send while the last one still waits unread.
- The Orchestrator running the loop owns the Architecture, triage, and every decision. Workers build one brief each and decide nothing.
- Designs live in the repository's tracked `docs/designs/`, as Kubernetes keeps its design proposals in its own repository. Triage commits an item's design there before any worker sees it.

## 1. Learn what the loop serves

Read the repository's CLAUDE.md, its Critical Paths, and its verify Skill. Find where work arrives (issues, CI failures, the Architect's messages, a migration list) and how a change ships (a release script, a deploy, or a merge).

IF the repository has no `.claude/skills/verify/`:
### Write one with /create-verification first
The Verify stage runs it, so the loop cannot prove anything without it.

## 2. Write the stages into loop.md

### Write the whole Process into loop.md, never into a Skill
An Agent can skip loading a Skill, and a tick it runs from memory runs the wrong stages. loop.md names other Skills, such as /retro and the verify Skill, for the steps they own. loop.md stays at 10,000 characters or fewer.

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
6. **Sweep.** A change that reaches existing data at scale, such as a re-tag, a recapture, a backfill, a data migration, or a list publish, runs on a sample of at most 20 items first. The Architect spot-checks that sample through its links, and the rest runs only after he answers.
7. **Retro.** Each `Loop retro` tick runs /retro on the last 4 hours, and each finding enters the queue at Intake.

### Gate every sweep on the Architect's spot check
The Orchestrator misjudges what good output looks like, and a sweep can spend a day and a budget before anyone sees one result. Write a `sweep` Skill that runs the sample, reads it, and hands the Architect its links. Write a rulebook rule with /rulebook:write-rule that asks the Architect before a command that sweeps without the sample.

### Give every recurring step its own Skill, and name it in loop.md
A step the loop runs every week, such as briefing a worker, verifying, shipping, proving a migration, running an eval, or a sweep, gets a Skill in the repository's `.claude/skills/`. loop.md names that Skill at the stage that runs it, so the step runs the same way every tick.

### Write each stage's outcome into the queue entry
Template:
  ## <the problem, as the User sees it>
  - source: <issue, CI run, or the Architect's words>
  - stage: intake | triage | build | verify | ship | closed
  - outcome: brief | wontfix | needs-info | proposal
  - design: docs/designs/<YYYYMMDD>-<item>.md
  - evidence: <docs/agents path, or the commit and its run>

## 3. Write the tick

### Start the two schedules once, from the Orchestrator's session in the repository
`cmod board schedules --channel loops` shows whether they exist. A session that has them makes none.
Template:
  thread=$(cmod board post loops "Loop for <repository>" --label wake=$CLAUDE_CODE_SESSION_ID --json | jq -r .id)
  cmod board schedule "$thread" --every 30m --run "echo 'Loop tick'; cat .claude/loop/loop.md; echo; python3 .claude/loop/tick.py"
  cmod board schedule "$thread" --every 4h --run "echo 'Loop retro'; cat .claude/loop/loop.md; echo; python3 .claude/loop/tick.py"

### Hand out work only when a worker is free
- Each tick acts on tick.py's `ACT FIRST` line first, then judges every worker that replied, then moves every item it can one stage forward, then gives each idle worker its next batch.
- Each worker owns a lane of paths, listed under `## Lanes` in queue.md, and Triage routes each brief to the lane that owns its paths.
- New items wait in queue.md until their lane is idle. A running worker gets a message only when its own batch changed.
- A worker gets its brief and nothing else, and replies only `DONE` or `BLOCKED`, as /orchestrate's task.md Process says. The Architect's messages reach the Orchestrator alone, and Intake turns them into queue items.

### Write tick.py to print a short status report within 50 seconds
It reads queue.md, `cmod sessions read state <id> --json` for each lane's worker, and `gh run list`, and never a transcript file. It runs its inputs at once, because each tick waits on it. A lane is idle when its worker's session is not running and its lane holds an open item. A lane whose worker shows no new message for 30 minutes while running is stalled. Its `STAGES` line shows in the loop's Board thread on every tick.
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

Start the schedules, restart the session with `cmod sessions restart`, and confirm the next tick still arrives holding the last line of loop.md and fresh tick.py output. Then watch an item move a stage, and run the Verify stage on a built item and open its Evidence.
