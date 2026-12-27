# Every piece of work passes triage, shaping, and design, with Jordan's yes on its shape and its design, before it is built

## Request
> also are we correctly moving through triage → shaping → modeling → proposals for ALL work? this should be an iron rule, not "sometimes" thing.
> <cite>Jordan, 2026-12-27, on the 4-hour retro report</cite>

> wait what is this? on BOTH sides? we discussed a specific pipeline. Neither of this is that.
>
> one doesn't have a design phase
> the other doesn't have shaping
> <cite>Jordan, 2026-12-27, on revision 3</cite>

"ALL work" is every thread of every project. "Iron rule" means no agent skips a step by reading a condition.

## Related requests
> we have shaping THEN modeling – the shape aligns on direction and the modeling gets the architectural affordances from me
> <cite>Jordan, 2026-10-18</cite>

> I still own the architecture of the project & need to review architectural changes – public API changes, files & file structure, database changes, capability changes and overall naming
> of course, all of those need to be put in a clean & good shape BEFORE they reach me – my ideal review is saying "go ahead" to an already good plan
> <cite>Jordan, 2026-10-18</cite>

> we also want to establish a proper triage process for each project so agents traige -> plan -> your review plan etc for all work
> <cite>Jordan, 2026-12-16</cite>

> make sure we're not losing the shaping essence from the original skill and the precedent we're just changing actors (people -> agents)
> <cite>Jordan, 2026-12-17</cite>

> I NEED TO APPROVE THE NEW PROCESS
> <cite>Jordan, 2026-12-26</cite>

## Problem
On 2026-12-26 Jordan sent back Dent's command bar and Forward for how they look, each a second time or more, with no shape, Precedent, or Proposal before he saw them.

## Why
Jordan decides once, on shaped and designed work, before a builder spends hours on it.

## Goal
none

## Current state
Six steps: Triage, Design, Review, Proposal, Build, Check. Shaping lives inside Design, and Review and Proposal run on a condition.

## Root cause
**Root cause:** on 2026-12-26 the shared Prompts' rewrite folded shaping into the Design step and deleted /shaping, so the Shape Up pipeline of 2026-12-17 lost its shape stage, Jordan lost his look at the direction, and Review and Proposal stayed on a condition.
**Proof:** the dotfiles commit "every agent works by the setup you picked", whose message says "Shaping is part of the design", and the Pipeline's steps 2 to 4.
**Decided by:** the project manager, who owns the Pipeline. Revision 3 then renamed Design to Modeling, so it lost the design stage too.

## Solution
His words in order: triage, then shaping, then modeling as the design phase, then his proposals, for all work. Build and Check stay as the Pipeline has them, and a release stays a thread of its own. No step has a condition.

Shaping copies Singer's shaping whole, with agents in the person's seats: the cause from /root-cause-analysis, requirements, shapes, a fit check, and a prototype for a UX question. It ends in one shape, the direction, which goes to Jordan as a Proposal. His yes moves the thread to Design, so nothing is modeled on a direction he has not seen.

Design models that shape, as Singer's breadboard: the Modules, Capabilities, data, Public API, files, and names, his architectural affordances. /write-design writes it into design.md. Jarvis reviews every design, so it reaches Jordan clean, and its Proposal goes to him. Only his yes under that Proposal moves the thread to build.

About 330 threads finish a day. An orchestrator names its small fixes in one Proposal of each kind, which goes out once he answered its last one. Larger work gets its own. A broken Critical Path rolls back to the last release at once, and its fix passes every step.

## Ways
- A: a Proposal of the shape, then Design holding the modeling, then a Proposal of the design. Yes at every line.
- B: one Proposal after the design, revision 4. No at "the shape aligns on direction": a wrong shape reaches him only after design and review.
- C: Modeling in place of Design, revision 3. No at "a design phase".
- D: today's six steps. No at "shaping" and at "ALL work".

## User's perspective
Jordan approves each thread's direction once it is shaped, and its architecture once it is designed, before it is built.

## UX
1. At `stage=shaping`, the orchestrator shapes. Jordan gets the shape as a `#proposal` with /present, a prototype in it for a UX question, and his yes moves each thread it names to `stage=design`.
2. At `stage=design`, the orchestrator models the shape and writes design.md.
3. At `stage=review`, Jarvis judges it with /review-design.
4. Jordan gets the design as a `#proposal`: its Modules, Public API, files, data, and names. His yes moves each thread it names to `stage=build`.

```diff
- triage, backlog, todo, design, review, build, verify
+ triage, backlog, todo, shaping, design, review, build, verify
```

At the change, each thread at `design` with no selected shape moves to `shaping`. Each at `build` or `verify` gets its Proposal, keeps building, and reaches the development branch after his yes.

UX.md: none.

## Architecture
```mermaid
flowchart TB
  t["Triage"] --> s["Shaping"] -->|"his yes on the shape"| d["Design"] --> r["Review"]
  r -->|"his yes on the design"| b["Build"] --> c["Check"]
```

1. Precedent: Shape Up, whose pitch of the shape is our first Proposal and whose betting table is his yes. The second Proposal is his own review of the architecture, from his words of 2026-10-18.
2. Facts: a thread's step, once as its `stage`; each yes, once as his reply under its Proposal.
3. One call per action: `cmod board label <thread> stage=<step>`.

Decisions: none added.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 2. Design. 3. Review: Jarvis judges a design that changes ... 4. Proposal: ... his to decide
+ 2. Shaping: the cause, and one shape. 3. Proposal: the shape; his yes starts its design.
+ 4. Design: the shape modeled, in design.md. 5. Review: Jarvis, every design.
+ 6. Proposal: the design; only his yes starts its build.
- orchestrator: ... accepts any other design itself
```
### Precedent
Shape Up, from Singer's shaping-skills. Ours breadboards after the shape is bet on, as "shaping THEN modeling" orders, has him review the breadboard as his architecture, and pitches small fixes in one small batch, for "ALL work". The table meets when he answers, because agent work takes minutes.

The steps are Prompt text with nothing of Claude Code in them. When the instructions repository design moves the shared Prompts out of dotfiles, the Pipeline and these Skills move with them unchanged.
### API
```diff
+ /shaping: Singer's shaping, agents in the person's seats, ending in one shape
+ /modeling: Singer's breadboard of that shape, as design.md's Architecture
- /write-design: a screen's prototype comes before its design
+ /write-design: writes design.md from the model
  /board: the shaping stage before design
  /present: a Proposal of a shape or a design names each thread, and a small batch holds those since the last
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
+ - An orchestrator can move a thread to design once Jordan approved the Proposal of its shape.
+ - An orchestrator can move a thread to build once Jordan approved the Proposal of its design.
  - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
  - A reviewer can send work back to build when its Proof falls short.
  - An orchestrator can move a release to build once every thread it ships is approved and finished.
  - An agent can have a release refused when it ships work nobody finished checking.
  - An orchestrator can change how its project releases in its own repository, and have the release still checked.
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
`require-accepted-verdicts-on-board-builds` takes his yes alone, for design and for build, and `require-board-stages` and `require-stages-and-dues-on-claims` take the eight stages, with their tests.
### Depends on
the Board

## Related work
Designs: proposal-comes-first stays. Parkerlabs' Kanban Meeting and flow numbers take the new stage.

## Overlaps
none

## Verification
The Board proves the Pipeline on real work, with no eval: each thread filed after the change shows `shaping`, a `#proposal` of its shape with Jordan's yes, `design`, and a `#proposal` of its design with his yes, before `build`. Rulebook's tests refuse a move to design with no yes on the shape, a build on Jarvis's accept alone, and one with no cause.

## Done when
Every thread that reaches `stage=build` after the change passed `shaping` and `design`, and is named in a `#proposal` of its shape and one of its design, each with Jordan's yes under it.

## Revisions
- 5: Jordan approves the shape before it is designed, by his words of 10-18. The stage list stands on his own words alone. The steps move unchanged with the shared Prompts.
- 6: the proof is the Board's record of real threads and Rulebook's tests, since Jordan refused evals of instructions.
- 5: Jordan approves each shape and each design; the steps move with the shared Prompts.
- 4: Jordan's stage list of 12-17 comes back. Shaping and Design are two steps, and Design holds the modeling.
- 3: Shaping finds the cause and Modeling writes design.md; Jarvis reviews every design; a batch goes out when he answered the last; a broken Critical Path rolls back.
- 2: Jarvis's five gaps closed.
- 1: the first revision.
