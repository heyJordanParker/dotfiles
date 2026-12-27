# Every piece of work passes triage, shaping, modeling, and a Proposal before it is built

## Request
> also are we correctly moving through triage → shaping → modeling → proposals for ALL work? this should be an iron rule, not "sometimes" thing.
> <cite>Jordan, 2026-12-27, on the 4-hour retro report</cite>

- "shaping": Ryan Singer's Shape Up, in Domain.md "the requirements, boundaries, and competing shapes of the deliverable, settled by a fit check". /shaping did it until 2026-12-26, when the rewrite of the instructions made it "part of the design" and deleted the Skill. It gets its step and Skill back.
- "modeling": the chosen shape made into Modules, with their Capabilities, data, Public API, and Precedent. /modeling did it until 2026-12-17. It gets its step and Skill back.
- "proposals": in Domain.md, Solutions "for the Architect to approve before Execution". Today a design reaches him only when it holds his decision. Every design reaches him.
- "ALL work" and "an iron rule": every thread of every project, and no step skipped by an agent's reading of a condition.

## Related requests
> run through shaping & give me a few shapes to review
> <cite>Jordan, 2026-12-25</cite>

> Prototyping should be a fast affair with fast feedback & fast iteration. [...] The orchestrator doing ANY validation on PROTOTYPES is absurd.
> <cite>Jordan, 2026-12-26</cite>

> I NEED TO APPROVE THE NEW PROCESS
> <cite>Jordan, 2026-12-26</cite>

## Problem
On 2026-12-26 Jordan sent back Dent's command bar and Forward in the browser app for how they look, each for the second time or more. Neither had shapes, a Precedent, or a Proposal before he saw it, so he shaped each by refusing the result, at the cost of a look for him and a round for its builder.

## Why
Jordan decides once, on shaped and modeled work, before a builder spends hours on it.

## Goal
none

## Current state
The Pipeline has six steps: Triage, Design, Review, Proposal, Build, Check. Shaping and modeling hide inside Design. Review and Proposal run only when the agent finds that a condition holds. A new screen goes to Jordan as a prototype before any design. The Board's stages are `triage`, `backlog`, `todo`, `design`, `review`, `build`, and `verify`.

## Root cause
1. Jordan met two prototypes he sent back for how they look. Neither had a design, a Precedent, or a review before it reached him, as finding 3 of the 4-hour retro shows, and his question came under it.
2. The rewrite of 2026-12-26 folded shaping into Design and deleted /shaping, and /modeling went on 2026-12-17. The same day, the project manager put a screen's prototype ahead of its design.

**Root cause:** the Pipeline in the global CLAUDE.md has no step for shaping or modeling, and runs Review and Proposal only when an agent reads a condition as met.
**Also causes:** screens that ignore their Precedent, in the thread on /prototype copying no Precedent. Searched the Board for "no design and no review" and the dotfiles git log for the deleted Skills.
**Proof:** the Pipeline's steps 2 to 4; /write-design's "no design and no review comes before the prototype"; /prototype's "What he picks is the review"; the commit that says "Shaping is part of the design".
**Decided by:** the project manager, who owns the Pipeline. The order of the steps is how we work, so Jordan approves it.

## Solution
Every thread passes seven steps in order, each with no condition: Triage, Shaping, Modeling, Review, Proposal, Build, Check. Shaping and Modeling get back their Skills and their Board stages. Every design reaches Jordan as a Proposal, and his yes starts its build. A prototype answers a UX question inside Shaping, between its builder and him, as fast as today.

## Ways
- A: seven steps, each with its Skill and stage, every Proposal to Jordan.
- B: six steps, and /write-design gains a line that each design is shaped and modeled.
- C: seven steps, with a Proposal only when the design holds his decision.

| What he wants | A | B | C |
|---|---|---|---|
| ALL work passes shaping and modeling | yes | no | yes |
| ALL work gets a proposal | yes | no | no |
| an iron rule, not "sometimes" | yes | no | no |
| a few shapes for him to review | yes | no | yes |
| a fast prototype, with no orchestrator checks | yes | yes | yes |

B keeps the steps off the Board, so nobody sees one skipped: that is today's Design step. C keeps the condition that let both prototypes reach him unshaped.

## User's perspective
Jordan gets one Proposal in each thread before anything is built: the shapes that lost, the chosen one, and its Modules. His yes covers the whole work. He gets more Proposals than today, one per thread, and fewer finished things to send back. Prototypes reach him as fast as today.

## UX
1. Jordan writes a request, and its orchestrator triages it at `stage=triage`.
2. The orchestrator shapes it with /shaping, at `stage=shaping`: his words, the boundaries, two shapes or more, and the fit check. A UX question goes to him as a prototype from its builder, with `#question`.
3. The orchestrator models the chosen shape with /modeling, at `stage=modeling`, as diffs of each Module's files.
4. Jarvis reviews his parts at `stage=review`.
5. Jordan gets the Proposal with /present, tagged `#proposal`, and corrects or approves it.
6. His yes moves it to `stage=build`.

The Board's stages change, as his request asks:
```diff
- triage, backlog, todo, design, review, build, verify
+ triage, backlog, todo, shaping, modeling, review, build, verify
```

UX.md: none.

## Architecture
```mermaid
flowchart TB
  t["Triage, /triage"] --> s["Shaping, /shaping"]
  s -->|"a UX question"| p["Prototype, its builder and Jordan"]
  p --> s
  s --> m["Modeling, /modeling"]
  m --> r["Review, /review-design"]
  r --> pr["Proposal to Jordan, /present"]
  pr -->|"his yes"| b["Build, /build"]
  b --> c["Check, /check-proof"]
```

Today two steps live inside a third, and two carry a condition, so the Board can't show which step a thread skipped. Each step gets one Skill and one stage, so a thread's stage names its step. /write-design writes design.md from the shape and the model, and loses its step that puts a prototype first. No check is added: rulebook's move to build stays as it is.

1. One Precedent: Shape Up, whose shaping, breadboard, pitch, and betting table are our Shaping, Modeling, Proposal, and Jordan's yes.
2. Each changed Skill's Precedent holds: /shaping and /modeling copy Shape Up, /present Completed Staff Work.
3. The facts: a thread's step, stored once as its `stage`, and his yes, stored once as his reply to the Proposal.
4. Today's Board supports it with two more stage values.
5. One call per action: `cmod board label <thread> stage=<step>`.

Decisions: none added.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 2. Design. 3. Review: Jarvis judges a design that changes ... 4. Proposal: ... when it holds something that is his to decide
+ 2. Shaping, /shaping. 3. Modeling, /modeling. 4. Review, /review-design.
+ 5. Proposal: the Architect gets every design with /present, and his yes starts the build.
```
### Precedent
Shape Up. Deviation: none.
### API
```diff
+ /shaping: requirements, boundaries, shapes, a fit check, and a prototype for a UX question
+ /modeling: the chosen shape as Modules, with their Capabilities, data, Public API, and Precedent
- /write-design: a screen's prototype comes before its design
  /board: shaping and modeling stand in the stages in place of design
```
### Depends on
the Board, /present, /review-design

## Related work
Decisions: none
Designs: `docs/designs/proposal-comes-first/design.md`, the first post of a Proposal, which stays.
Other projects: cmod's Board takes the two new `stage` values.

## Overlaps
none

## Verification
Rerun with /improve-instructions on the two prototypes of 2026-12-26 and on one bug fix: each thread shows `stage=shaping`, then `stage=modeling`, then a `#proposal` to Jordan, before `stage=build`.

## Done when
Every thread that reaches `stage=build` after the change holds a `#proposal` to Jordan with his answer under it, as `cmod board read <thread>` shows.

## Revisions
- 1: the first revision.
