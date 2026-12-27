# Every piece of work passes triage, shaping, modeling, and a Proposal before it is built

## Request
> also are we correctly moving through triage → shaping → modeling → proposals for ALL work? this should be an iron rule, not "sometimes" thing.
> <cite>Jordan, 2026-12-27, on the 4-hour retro report</cite>

"ALL work" is every thread of every project, and "iron rule" is no step skipped by an agent's reading of a condition.

## Related requests
> I NEED TO APPROVE THE NEW PROCESS
> <cite>Jordan, 2026-12-26</cite>

## Problem
On 2026-12-26 Jordan sent back Dent's command bar and Forward in the browser app for how they look, each for the second time or more, with no shapes, Precedent, or Proposal before he saw them.

## Why
Jordan decides once, on shaped and modeled work, before a builder spends hours on it.

## Goal
none

## Current state
Six steps, with shaping and modeling inside Design, and Review and Proposal on a condition. The Board has seven stages.

## Root cause
Both prototypes reached him unreviewed, as the 4-hour retro's finding 3 shows. /shaping and /modeling were deleted in December.

**Root cause:** the Pipeline has no step for shaping or modeling, runs Review and Proposal on a condition, and rulebook's move to build takes Jarvis's accept alone.
**Proof:** the Pipeline's steps 2 to 4, /write-design's "no design and no review comes before the prototype", and `require-accepted-verdicts-on-board-builds`.
**Also causes:** screens that ignore their Precedent.
**Decided by:** the project manager, who owns the Pipeline. Jordan approves it.

## Solution
Seven steps, none with a condition: Triage, Shaping, Modeling, Review, Proposal, Build, Check. Shaping and Modeling get back their Skills and stages. Every thread is named in a Proposal, and only his yes under it moves the thread to build.

The Board finishes about 330 threads a day, the 7-day average of the flow numbers on 2026-12-27, so one Proposal per thread puts about 330 posts a day before him. Shape Up's small batch holds several small shaped projects in one bet, so an orchestrator names its small fixes in one small-batch Proposal, and brings larger work in one of its own.

## Ways
- A: seven steps with Skills and stages, every thread named in a Proposal, small ones in a small batch.
- B: six steps, and /write-design says to shape and model, so a skipped step stays unseen.
- C: a Proposal only when the design holds his decision, the condition that let both prototypes through.

## User's perspective
Jordan approves each piece of work before it is built, small fixes of a project together. Prototypes stay as fast as today.

## UX
1. The orchestrator triages at `stage=triage`, shapes with /shaping at `stage=shaping`, and models with /modeling at `stage=modeling`. A UX question goes to him as a prototype from its builder.
2. At `stage=review`, Jarvis reviews a design with a part of his, and the orchestrator every other one, both with /review-design.
3. Jordan gets the Proposal with /present, tagged `#proposal`, naming each thread, and his yes moves each to `stage=build`.

```diff
- triage, backlog, todo, design, review, build, verify
+ triage, backlog, todo, shaping, modeling, review, build, verify
```

At the change, each thread at `design` moves to `shaping`. Each at `build` or `verify` gets its Proposal, keeps building, and reaches the development branch after his yes.

UX.md: none.

## Architecture
```mermaid
flowchart TB
  t["Triage"] --> s["Shaping"] --> m["Modeling"] --> r["Review"]
  r --> pr["Proposal to Jordan"] -->|"his yes"| b["Build"] --> c["Check"]
```

1. Precedent: Shape Up; its pitch and betting table are our Proposal and his yes.
2. /shaping and /modeling copy Shape Up.
3. Facts: a thread's step, once as its `stage`; his yes, once as his reply under the Proposal that names it.
4. The Board takes one more stage value.
5. One call per action: `cmod board label <thread> stage=<step>`.

Decisions: none added.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 2. Design. 3. Review: Jarvis judges a design that changes ... 4. Proposal: ... when it holds something that is his to decide
+ 2. Shaping. 3. Modeling. 4. Review: Jarvis judges a design with a part of his, the orchestrator every other one.
+ 5. Proposal: every thread is named in one, and only his yes starts its build.
- orchestrator: ... accepts any other design itself
+ orchestrator: ... reviews every design that holds no part of Jarvis's
```
### Precedent
Shape Up. Deviations: it pitches no small fix or bug, and ours pitches them in a small batch, for "ALL work". It breadboards inside shaping, and ours makes Modeling a step, as his "shaping → modeling" orders.
### API
```diff
+ /shaping: boundaries, shapes, a fit check, and a prototype for a UX question
+ /modeling: the chosen shape as Modules, with Capabilities, data, Public API, and Precedent
- /write-design: a screen's prototype comes before its design
  /board: shaping and modeling replace design in the stages
  /present: a Proposal names each thread it covers
```
### Depends on
the Board, /present, /review-design

## Rulebook, `packages/rulebook`
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
  - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
  - An agent can have a git command refused when it would throw away another agent's work.
  - An orchestrator can force push, and have a builder's force push refused unless it pushes the builder's own thread branch.
  - An agent can have a delete refused outside the folders agents may clean.
  - An agent can delete its temporary folders on another computer it tests on.
  - An agent can have a command refused when it only waits.
  - An agent can have a commit refused when its message has the wrong shape or credits Claude.
  - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
  - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
- - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
+ - An orchestrator can move a thread to build once Jordan approved a Proposal that names it.
  - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
  - A reviewer can send work back to build when its Proof falls short.
  - An orchestrator can move a release to build once every thread it ships is approved and finished.
  - An agent can have a release refused when it ships work nobody finished checking.
  - An agent can have a Prompt refused when it is too long to survive compaction.
  - An agent can read how to make room in a Prompt when its length is refused.
  - An architect can let an agent other agents start read a project and never change it.
  - An architect can keep an agent other agents start off other machines, unless its file allows them.
  - An agent can trust that no Subagent changes the branch of the folder they share.
  - An agent can switch to any branch or tag by its name.
  - An agent can have a Module file or a design refused when it lacks a section.
  - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
  - A builder can commit a design in the shape it was accepted in, from any worktree.
  - An architect can keep working in their own browser while agents drive a headless one.
  - An agent can edit code that launches a browser with a Python script.
  - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
  - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
  - An agent can answer a person in a direct message.
  - An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
  - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
  - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
  - A person can trust that a late thread on the Board is late because of its Owner.
  - An agent can close a thread once that thread's work is on the development branch.
  - An agent can read which temporary folder its thread left on the disk when it closes the thread.
  - An agent can close a post once its work is finished, with no stage on it.
  - An agent can have a task refused when it is filed without saying how important it is.
  - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
  - An agent can have a design or a build refused when nobody found the cause of its Problem.
  - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
```
### Precedent
unchanged
### API
`require-accepted-verdicts-on-board-builds` takes his yes alone, and `require-board-stages` and `require-stages-and-dues-on-claims` take the eight stages, with their tests.
### Depends on
the Board

## Related work
Decisions: none
Designs: proposal-comes-first, which stays.
Other projects: parkerlabs' Kanban Meeting and flow numbers count `design` as started, and take the new values.

## Overlaps
none

## Verification
/improve-instructions on the two prototypes and a bug fix shows each pass `shaping`, `modeling`, and a `#proposal` before `build`. Rulebook's tests refuse a build on Jarvis's accept alone.

## Done when
Every thread that reaches `stage=build` after the change is named in a `#proposal` with Jordan's yes under it.

## Revisions
- 2: Jarvis's five gaps closed.
- 1: the first revision.
