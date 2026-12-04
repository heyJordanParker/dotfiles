---
name: create-loop
description: Write a repository its own work loop, a Skill and a queue file that move each item through fixed stages on a cron tick, with a retro every 4 hours. Use when the Architect wants a repository maintained, or a migration run, by a loop instead of by hand.
---

# Create Loop

- The loop copies a Kanban board: each item sits in exactly one stage, moves forward through fixed stages, and a limit on work in progress keeps workers finishing before they start more. Its retro copies Google SRE's postmortem through /retro.
- The loop is two files in the target repository: `.claude/skills/loop/SKILL.md`, the Process each tick follows, and `.claude/loop/queue.md`, every item and its stage.
- The Orchestrator running the loop owns the Architecture, triage, and every decision. Workers build one brief each and decide nothing.

## 1. Learn what the loop serves

Read the repository's Claude.md, its Critical Paths, and its verify Skill. Find where work arrives (issues, CI failures, the Architect's messages, a migration list) and how a change ships (a release script, a deploy, or a merge).

IF the repository has no `.claude/skills/verify/`:
### Write one with /create-verification first
The Verify stage runs it, so the loop cannot prove anything without it.

## 2. Write the stages into the loop Skill

Each item holds one stage, and each stage ends in one named outcome:

1. **Intake.** The item goes into `queue.md` first, as the problem the User sees, with its source.
2. **Triage**, in its own Subagent, which reproduces the problem and ends in one outcome:
   - `brief`: the root cause, the Solution, the files, and the acceptance check. The item moves to Build.
   - `wontfix`: the reason. The item closes.
   - `needs-info`: the one question. The item waits for the Architect.
   - `proposal`: a Capability, UX, or Architecture change. The item waits for the Architect's approval.
3. **Build.** The worker that owns the brief's paths builds its whole batch, every open brief in its lane with the Critical Path first, and commits each one.
4. **Verify.** The verify Skill runs the item's Critical Path and writes Evidence to `docs/agents/<YYYYMMDD>-<item>/`. A red run sends the item back to Build with the run.
5. **Ship.** The repository's ship command runs. A push or a deploy runs only under the standing approval the Architect gave this loop, written in the loop Skill.
6. **Retro.** Every 4 hours, /retro runs on the window, and each finding enters the queue at Intake.

### Write each stage's outcome into the queue entry
Template:
  ## <the problem, as the User sees it>
  - source: <issue, CI run, or the Architect's words>
  - stage: intake | triage | build | verify | ship | closed
  - outcome: brief | wontfix | needs-info | proposal
  - brief: <root cause, Solution, files, acceptance check>
  - evidence: <docs/agents path, or the commit and its run>

## 3. Write the tick

- The loop Skill creates its cron with `CronCreate` on the first run: `Loop tick` every 30 minutes, and `Loop retro` every 4 hours.
- Each tick answers every returned worker first, then moves every item it can one stage forward, then gives each idle worker its next batch.
- Each worker owns a lane of paths, named in the loop Skill, and Triage routes each brief to the lane that owns its paths.
- Build holds one batch per worker, and the loop runs at most 4 workers.
- A worker lives as long as its lane. The tick resumes it with its next batch instead of starting a new one.
- Each tick ends with a report: the item count per stage, each red check with its action, and each question waiting for the Architect.
- A correction from the Architect goes through /remember in the turn it arrives.

## 4. Prove the loop

Run one tick by hand on a real item and watch it move a stage. Then run the Verify stage on a built item and open its Evidence.
