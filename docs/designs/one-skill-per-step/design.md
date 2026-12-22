# Every step of the Pipeline has one short Skill that names the next

## Problem
Every builder and orchestrator works through the Pipeline on every thread, for as long as the Pipeline exists. Three of its eight steps, Build, Proof check, and Verify, have no Skill of their own, so Dent and PHP# each wrote a build Skill, and the rules for the other two sit in /orchestrate and /board among rules for other work. An agent that takes over a thread has one line in /triage: "resume it from its last post". Without a check that the work is still needed, it can build what is already done or replaced.

At #time:2026-12-22T14:39Z, 14 of 66 started tasks had nobody on them and no block, and 7 of those had been silent for over an hour. 143 of 314 unstarted tasks were over 3 days old.

Source: #th_bxqdq7h2f5xm, Jordan's words and the Proposal he approved in #th_bxqdq7h2f5xm-381npj:
> various steps should have their own *simple* skill that cross reference each other

## packages/agents
### Capabilities
```diff
  - A person can write a role once and have it reach every agent that lists it.
  - An agent can hold several roles at once, and its own instructions after them.
  - An agent can keep its instructions through a compaction.
  - An agent can read how long agent work takes when it sets a `due`.
+ - An agent can run one Skill per step of the work, and read in it which Skill comes next.
+ - An agent can pick up a thread somebody left, and learn whether it is still needed.
```
### Precedent
pstack's poteto-mode: one overview names the parts, and each part holds its own steps. Deviation: the overview is the Pipeline in every agent's instructions, where pstack's is a Skill somebody has to start. /catch-up copies t3's catch-up: check that the work is needed, then drop it or bring it up to date. Two deviations: it reads the Board where t3's reads GitHub, and agents run it on their own.
### API changes
```diff
+ /build        the builder's step 6: thread, failing test, build, /prove, push, hand over
+ /check-proof  the architect's step 7, moved out of /orchestrate
+ /spot-check   the orchestrator's step 8, moved out of /orchestrate and /board
+ /catch-up     before a thread is taken over, and before anything is decided or replanned
```
Each of the four says what it receives, what it does, and which Skill comes next. The four earlier step Skills gain the line that is missing: /triage names /shaping, and /write-design names /present and /build.
/triage, step 2, for a started thread whose Owner ended:
```diff
- ### Take that thread first, and resume it from its last post
+ ### Take that thread first, and run /catch-up on it
```
/triage runs /catch-up on a backlog thread before it moves to `todo`, in place of "Cancel each backlog thread whose source no longer holds".

/board, step 3 and the Jordan block:
```diff
  ### Take a thread someone else started by assigning it to yourself
+ Then run /catch-up on it, before any other step.
- First search his words on each part of the question, under several words each: ...
+ First run /catch-up's first step, which finds his words on each part of the question.
```
### Depends on
cmod's Board and its session search, which /catch-up reads.

## packages/claude
### Capabilities
none
### Precedent
The Pipeline keeps GitLab Flow with its merge request removed, as Decision 0004 records. Deviation: none new.
### API changes
CLAUDE.md, in the Pipeline:
```diff
+ Before you take over a thread, or decide or replan anything, run /catch-up.
  6. Build        the Builder runs /build
  7. Proof check  the Architect role runs /check-proof
  8. Verify       the Orchestrator runs /spot-check
```
### Depends on
packages/agents, for the Skills it names.

## parkerlabs
### Capabilities
none
### Precedent
/kanban-meeting keeps the Kanban Method's daily Kanban Meeting. Deviation: none new.
### API changes
/kanban-meeting names /catch-up for checking what is settled. The project manager owns that Skill and writes the line, in #th_3uwkj57a7f4g.
### Depends on
packages/agents, for /catch-up.

## Overlaps
- What a sufficient Proof is: /check-proof owns it. /orchestrate and the architect role name that Skill.
- What a spot check covers: /spot-check owns it. /board keeps only the commands that label and complete a thread, and the orchestrator role names the Skill.
- How to find Jordan's earlier words: /catch-up owns it. /board keeps only how to ask him.
- How a builder works: /build owns it. /orchestrate's brief says "follow /build" in place of its own steps.

## UX changes
none

## Architecture
1. It copies one Precedent for the whole, poteto-mode, and t3's catch-up for the one Skill poteto-mode does not have. The Proposal showed Jordan both.
2. poteto-mode's shape holds for all eight steps. Linear holds for /board and /triage, because no stage changes.
3. The work needs two facts, each stored once: the order of the steps, in the Pipeline, and how each step is done, in its Skill. Where a thread stands is its `stage` label on the Board.
4. Today's Architecture supports it. The three missing Skills are text that sits in the wrong Skill, so it moves, and no text is kept twice.

/catch-up, in order:
1. Read four things on the subject: finished tasks, today's code, open tasks, and everything Jordan said, whole.
2. Clearly not needed: cancel the thread with the reason, tell each thread that waits on it, and stop what it started, by its recorded id. Work Jordan asked for is dropped only when it is done or he replaced it.
3. Needed, or unsure: a design that no longer fits today's code goes back to /write-design. Otherwise post what the thread is, where it stands, what is left, and the next step, then run the Skill of its stage.

Before a decision, only the first step runs. A project keeps what only it needs: Dent's and PHP#'s /implement stay until their orchestrators cut them down to that, each asked in a task.

## Verification
- `rulebook check` on each changed Prompt reports 0 errors, and each Skill stays under 10,000 characters.
- Each Skill of a step names the next one, read by following the names from /triage to /spot-check.
- The next real thread that is taken over shows the /catch-up post. A made-up thread proves nothing, as /remember says.

## Done when
- `ls packages/agents/skills` holds build, check-proof, spot-check, and catch-up, and the Pipeline names each.
- /orchestrate holds no rule for judging a Proof or a spot check, and /board none for running one.
- `git grep -n "resume it from its last post"` finds nothing outside docs/designs.
- An agent that takes over a half-finished thread posts where it stands and runs the right step, in a real thread.

## Revisions
1. The Proposal Jordan approved, with each moved rule given one owner.
2. /triage, /board, and /kanban-meeting point to /catch-up, so taking over a thread has one way.
