# Every piece of work passes triage, shaping, modeling, and a Proposal before it is built

## Request
> also are we correctly moving through triage → shaping → modeling → proposals for ALL work? this should be an iron rule, not "sometimes" thing.
> <cite>Jordan, 2026-12-27, on the 4-hour retro report</cite>

"ALL work" is every thread of every project. "Iron rule" means no agent skips a step by reading a condition.

## Related requests
> I NEED TO APPROVE THE NEW PROCESS
> <cite>Jordan, 2026-12-26</cite>

## Problem
On 2026-12-26 Jordan sent back Dent's command bar and Forward for how they look, each a second time or more, with no shape, Precedent, or Proposal before he saw them.

## Why
Jordan decides once, on shaped and modeled work, before a builder spends hours on it.

## Goal
none

## Current state
Six steps, with shaping and modeling inside Design, and Review and Proposal on a condition.

## Root cause
**Root cause:** the Pipeline has no step for shaping or modeling, runs Review and Proposal on a condition, and rulebook's move to build takes Jarvis's accept alone.
**Proof:** the Pipeline's steps 2 to 4, /write-design's "no design and no review comes before the prototype", and `require-accepted-verdicts-on-board-builds`.
**Decided by:** the project manager, who owns the Pipeline.

## Solution
Seven steps, none with a condition: Triage, Shaping, Modeling, Review, Proposal, Build, Check.

Shaping finds the cause with /root-cause-analysis and picks a shape with /shaping. Modeling writes that shape into design.md with /modeling and /write-design, so Review judges a file and rulebook's cause check reads it. Jarvis reviews every design, because the shaper never judges their own pitch, and decides only its own part. Only Jordan's yes under a Proposal that names a thread moves it to build.

About 330 threads finish a day, by the flow numbers. So an orchestrator names its small fixes in one small-batch Proposal, which goes out once he answered the project's last one, and holds every small fix Jarvis accepted since. Larger work gets its own Proposal as soon as Jarvis accepts it. He is asked about a project's small fixes again only after he answers.

A broken Critical Path goes back to the last release at once, a rollback its orchestrator decides today and no build, so it stays broken only as long as the rollback takes. Its fix then passes every step.

## Ways
- A: seven steps, each with its Skill and stage.
- B: six steps, and /write-design says to shape, so a skipped step stays unseen.
- C: a Proposal on a condition, which let both prototypes through.

## User's perspective
Jordan approves each piece of work before it is built. Prototypes stay as fast as today.

## UX
1. At `stage=shaping`, the orchestrator finds the cause and shapes. A UX question goes to Jordan as a prototype from its builder.
2. At `stage=modeling`, it writes design.md.
3. At `stage=review`, Jarvis judges it with /review-design.
4. Jordan gets the `#proposal` with /present, naming each thread, and his yes moves each to `stage=build`.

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
  r --> pr["Proposal"] -->|"his yes"| b["Build"] --> c["Check"]
```

1. Precedent: Shape Up; its pitch and betting table are our Proposal and his yes.
2. Facts: a thread's step, once as its `stage`; his yes, once as his reply under its Proposal.
3. One call per action: `cmod board label <thread> stage=<step>`.

Decisions: none added.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 2. Design. 3. Review: Jarvis judges a design that changes ... 4. Proposal: ... his to decide
+ 2. Shaping: the cause and a shape. 3. Modeling: design.md. 4. Review: Jarvis, every design.
+ 5. Proposal: every thread is named in one, and only his yes starts its build.
- orchestrator: ... accepts any other design itself
```
### Precedent
Shape Up. Ours pitches small fixes in a small batch, for "ALL work". Modeling is a step, as "shaping → modeling" orders. The table meets when he answers, not once a cycle, because agent work takes minutes.
### API
```diff
+ /shaping: the cause, boundaries, shapes, a fit check, and a prototype for a UX question
+ /modeling: the shape as Modules, Capabilities, data, Public API, and Precedent, in design.md
- /write-design: a screen's prototype comes before its design
  /board: shaping and modeling replace design in the stages
  /present: a Proposal names each thread, and a small batch holds those accepted since the last
```
### Depends on
the Board, /present, /review-design, /root-cause-analysis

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
Designs: proposal-comes-first stays. Parkerlabs' Kanban Meeting and flow numbers take the new stages.

## Overlaps
none

## Verification
/improve-instructions on the two prototypes and a bug fix shows each pass `shaping`, `modeling`, and a `#proposal` before `build`. Rulebook's tests refuse a build on Jarvis's accept alone, and one with no cause.

## Done when
Every thread that reaches `stage=build` after the change is named in a `#proposal` with Jordan's yes under it.

## Revisions
- 3: Shaping finds the cause and Modeling writes design.md; Jarvis reviews every design; a batch goes out when he answered the last; a broken Critical Path rolls back.
- 2: Jarvis's five gaps closed.
- 1: the first revision.
