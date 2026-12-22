---
name: create-loop
description: Write a repository its own work loop, a Process that moves each item's Board thread through fixed stages on a scheduled tick, with a retro every 4 hours. Use when the Architect wants a repository maintained, or a migration run, by a loop instead of by hand.
---

# Create Loop

- The loop copies a Kanban board: each item sits in exactly one stage, moves forward through fixed stages, and a limit on work in progress keeps workers finishing before they start more. Its retro copies Google SRE's postmortem through /retro. Its tick is a cmod Board schedule, which copies Kubernetes CronJob with `concurrencyPolicy: Forbid`.
- The loop is two files in the target repository's `.claude/loop/`: `loop.md`, the Process each tick follows and its lanes, and `tick.py`, which computes the loop's state so no tick judges it from text.
- Each item is one thread in the project's Board channel, through /board. Its `stage` label is its column on the Kanban board, and its Owner is the Orchestrator. A post reaches the session that acts next by @mentioning it, as /board says.
- Each tick is one prompt: `Loop tick` or `Loop retro`, then all of loop.md, then tick.py's output. The schedule runs that command fresh at each send, so an edit to loop.md reaches the next tick, and the Agent never chooses to load it.
- The schedules belong to the Orchestrator's session. They survive its restarts, move with it to another computer, and skip a send while the last one still waits unread.
- The Orchestrator running the loop owns the Architecture, triage, and every decision. Workers build one brief each and decide nothing.
- Each item's design lives in the repository's tracked `docs/designs/<item>/design.md`, as Kubernetes keeps its design proposals in its own repository. The design stage shapes it with /shaping and commits it there before any worker sees it.

## 1. Learn what the loop serves

Read the repository's CLAUDE.md, its Critical Paths, and its verify Skill. Find where work arrives (issues, CI failures, the Architect's messages, a migration list) and how a change ships (a release script, a deploy, or a merge).

IF the repository has no `.claude/skills/verify/`:
### Write one with /create-verification first
The verify stage runs it, so the loop cannot prove anything without it.

## 2. Write the stages into loop.md

### Write the whole Process into loop.md, never into a Skill
An Agent can skip loading a Skill, and a tick it runs from memory runs the wrong stages. loop.md names other Skills, such as /retro and the verify Skill, for the steps they own. loop.md stays at 10,000 characters or fewer.

Each item holds one /board stage, and each stage ends in one named outcome posted in its thread:

1. **triage.** The item is filed in the project's channel with /board, as the problem the User sees, with its source, and triaged with /triage. Its own Subagent reproduces the problem and ends it in one outcome:
   - `brief`: the root cause, the Solution, the files, and the acceptance check. The item moves to backlog, and to todo when the Orchestrator pulls it.
   - `wontfix`, no source, or a duplicate: the reason. The thread is canceled.
   - `needs-info`: the one question, in the thread, blocked `--by jordan`.
   - `proposal`: a Capability or UX change, in the thread, blocked `--by jordan`, asking for the Architect's approval.
2. **design.** /shaping picks the item's shape and /write-design writes its `docs/designs/<item>/design.md`, and it goes to Jarvis at `review` as /write-design says. The item moves to build when its lane's worker is free.
3. **build.** The worker that owns the brief's paths builds its whole batch, every open brief in its lane with the Critical Path first. It runs the verify Skill on each item's Critical Path, writes Evidence to `docs/agents/<YYYYMMDD>-<item>/`, and pushes each verified item itself, as /orchestrate says.
4. **verify.** The Orchestrator checks that each Proof is sufficient, spot checks the pushed item, and completes its thread with the commit and its Evidence. A failed check sends the item back to build with the run.
5. **Sweep**, inside build. A change that reaches existing data at scale, such as a re-tag, a recapture, a backfill, a data migration, or a list publish, runs on a sample of at most 20 items first. The Architect spot-checks that sample through its links, and the rest runs only after he answers.
6. **Retro.** Each `Loop retro` tick runs /retro on the last 4 hours, and each finding is filed at triage.

### Run the repository's release process as its own task
A release ships a batch of verified items through the repository's ship command under /critical-path, and its body lists their threads.

### Gate every sweep on the Architect's spot check
The Orchestrator misjudges what good output looks like, and a sweep can spend a day and a budget before anyone sees one result. Write a `sweep` Skill that runs the sample, reads it, and hands the Architect its links. Write a rulebook rule with /rulebook:write-rule that asks the Architect before a command that sweeps without the sample.

### Give every recurring step its own Skill, and name it in loop.md
A step the loop runs every week, such as briefing a worker, verifying, shipping, proving a migration, running an eval, or a sweep, gets a Skill in the repository's `.claude/skills/`. loop.md names that Skill at the stage that runs it, so the step runs the same way every tick.

### Post each stage's outcome in the item's thread
Template:
  <stage>: <outcome>
  Design: docs/designs/<item>/design.md
  Evidence: <docs/agents path, or the commit and its run>

## 3. Write the tick

### Start the two schedules once, from the Orchestrator's session in the repository
`cmod board schedules --channel loops` shows whether they exist. A session that has them makes none.
Template:
  thread=$(cmod board post loops "Loop for <repository>" --json | jq -r .id)
  cmod board schedule "$thread" --every 30m --run "echo '@${CLAUDE_CODE_SESSION_ID:0:8} Loop tick'; cat .claude/loop/loop.md; echo; python3 .claude/loop/tick.py"
  cmod board schedule "$thread" --every 4h --run "echo '@${CLAUDE_CODE_SESSION_ID:0:8} Loop retro'; cat .claude/loop/loop.md; echo; python3 .claude/loop/tick.py"

IF every thread in the loop's channel is blocked:
### Pause the tick in that turn, and follow each blocker
`cmod board schedule pause <the tick's schedule>`, then follow each blocker's thread per /board. Resume it with `cmod board schedule resume <the tick's schedule>` when the blocker's post wakes you.

### Hand out work only when a worker is free
- Each tick acts on tick.py's `ACT FIRST` line first, then judges every worker that replied, then moves every item it can one stage forward, then gives each idle worker its next batch.
- Each worker owns a lane of paths, listed under `## Lanes` in loop.md, and triage routes each brief to the lane that owns its paths.
- An accepted brief waits until its lane's worker is free. The tick hands a worker its batch by assigning it each thread, as /board says.
- A worker gets its brief and nothing else, and posts only `DONE` or `BLOCKED` in the thread, @mentioning the Orchestrator, as /orchestrate's brief says. The Architect's messages reach the Orchestrator alone, and it files each one at triage.

### Write tick.py to print a short status report within 50 seconds
It reads `cmod board tasks list <channel> --json`, `cmod sessions read state <id> --json` for each lane's worker, and `gh run list`, and never a transcript file. It runs its inputs at once, because each tick waits on it. A lane is idle when its worker's session is not running and an open thread's last post @mentions it. A lane whose worker shows no new message for 30 minutes while running, with no command still running, is stalled. Its `STAGES` line shows in the loop's Board thread on every tick.
Template:
  LANES:
    <lane>  <session id>  idle <minutes> min | running | stalled <minutes> min
  STAGES: triage <n>  backlog <n>  todo <n>  design <n>  review <n>  build <n>  verify <n>
  RED: <each failing CI run or verify run, with its item>
  ACT FIRST: <each idle or stalled lane, each red run, each lane two owners hold, or pause the tick when every thread is blocked>

Template for a lane line in loop.md:
  - <lane>: session <id> | files: <globs>
- Build holds one batch per worker, and the loop runs one worker per lane.
- A worker lives as long as its lane. The tick resumes it with its next batch instead of starting a new one.
- A tick that changes a stage, a run, or a question ends with a report: the item count per stage, each red check with its action, and each question waiting for the Architect. A tick that changes nothing posts nothing.
- A correction from the Architect goes through /remember in the turn it arrives.

## 4. Prove the loop

Start the schedules, restart the session with `cmod sessions restart`, and confirm the next tick still arrives holding the last line of loop.md and fresh tick.py output. Then watch an item move a stage, and run the verify Skill on a built item and open its Evidence.
