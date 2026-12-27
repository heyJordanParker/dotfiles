# Every piece of work runs the process Jordan designed on 2026-12-17

## Request
> also are we correctly moving through triage → shaping → modeling → proposals for ALL work? this should be an iron rule, not "sometimes" thing.
> <cite>Jordan, 2026-12-27, on the 4-hour retro report</cite>

> No. Find my original f*cking process that we f*cking designed. Propose that. And tell me WHY THE F*CK did that get butchered?
> <cite>Jordan, 2026-12-27, on revision 7</cite>

"My original process" is the one Jordan and the project manager designed on 2026-12-17: the page `~/Desktop/shaping-flow.html`, its source proposal rev 4, and his answers on its Design stage the same morning. "ALL work" is every thread of every project.

## Related requests
The 12-17 proposal Jordan answered, and his answers on its Design stage, stand whole in [jordan-12-17.md](jordan-12-17.md). Its lines this design copies:

> stage 3 is Design
>
> design has an optional slicing step
> <cite>Jordan, 2026-12-17</cite>

> Does Design replace Modeling as well as Slicing?
> sure, why not
> <cite>Jordan, 2026-12-17</cite>

> get it going
> <cite>Jordan, 2026-12-17, on the shaping and design work</cite>

## Problem
Jordan designed one process on 2026-12-17. The Pipeline every agent runs today is not it: shaping lives inside Design without Singer's steps, Review runs only on a condition, and a screen's prototype comes before its design. On 2026-12-26 he sent back Dent's command bar and Forward for how they look, each a second time or more, because neither was shaped or designed before he saw it.

## Why
Jordan decides only what is his, once, on shaped and designed work, and agents stop taking the first option they think of.

## Goal
none

## Current state
Six steps: Triage, Design, Review, Proposal, Build, Check. Shaping is steps 1 to 3 of /write-design, /shaping is deleted, and Review and Proposal run only when the agent reads their condition as met.

## Root cause
**Root cause:** Jordan's 12-17 process was never written down as his decision. It stood in a page on his Desktop and a file in /tmp, and only in agents' Prompt text after that. So each later rewrite of the Prompts started from the Prompt text alone and changed it as agents' text:
1. 12-17, the same day: the dotfiles agent wrote it as Singer's shaping, then a design document. Jarvis refused that as "copies two systems", and the second version made Shape Up's pitch the one document, folded Design into shaping, and deleted /modeling. Jarvis accepted it, and nobody asked Jordan whether his Design stage could go.
2. 12-20: the Pipeline got Shaping and Design back as two steps, both at `stage=design`.
3. 12-26: the context engineer's setup for every agent made shaping steps 1 to 3 of /write-design, dropped Singer's R, X, and shapes, and deleted /shaping. Its Proposal showed Jordan this in one line: "Shaping becomes part of the design. ... So `/shaping` goes, which you called outdated in October." It never said that his 12-17 shape stage, Singer's steps, and the seats went too. His "GET IT F*CKING LIVE" covered the setup he picked, so losing his process was the context engineer's call, shown as that line. The same day /prototype and /write-design put a screen's prototype before its design (the project manager's change).
4. 12-27: the project manager's revisions 1 to 7 of this design rebuilt the Pipeline from single sentences of Jordan's, though it had designed the 12-17 process with him.

**Proof:** the dotfiles commits of 12-17 and 12-26, Jarvis's "NOT ACCEPTED, round 1" of 12-17, the setup Proposal with Jordan's answer, and no Decision of dotfiles on the Pipeline.
**Decided by:** the project manager, who owns the Pipeline and let it change without Jordan's yes.

## Solution
The 12-17 process comes back whole, as Jordan's Decision in dotfiles, and the Pipeline, /board, /shaping, and /write-design copy it. A change to it is a change to how we work, so it needs his yes.

## Ways
- A: the 12-17 process whole, written as his Decision. Yes at "Find my original process. Propose that.", at "shaping essence", at "stage 3 is Design", and at "ALL work".
- B: revision 7, a yes of Jordan's on each shape and each design. No at "Propose that": it is not the 12-17 process, which asks him only for a meaningful UX change and a Capability he did not request.
- C: today's six steps. No at "shaping essence" and at "stage 3 is Design".

## User's perspective
Jordan picks a meaningful UX change from a prototype in a UX thread of its own, while the system work under it is built. A Capability he did not request reaches him once Jarvis found it meaningful. A whole system's new architecture and a new spend reach him as a Proposal before their build, as today. Everything else runs without him. He gives up nothing.

## UX
1. At `stage=triage`, the orchestrator decides whether the work should exist, and closes the rest with a reason.
2. At `stage=shape`, the orchestrator runs /shaping alone: Singer's frame, R, shapes, fit check, and spikes, with agents in the person's seats.
3. At `stage=design`, the architect, or the orchestrator where there is none, runs /write-design: design.md, its breadboard, schema, UX, and Architecture, Slices only for huge work. A meaningful UX change splits off as a UX thread with a prototype on a throwaway copy of the code, several fitting options, and controls. The system thread holds the rest, the whole frontend included.
4. At `stage=review`, Jarvis judges every design against its R. A Capability change Jordan did not ask for is its own thread: Jarvis checks it is meaningful for the project, Jordan gets it with how it improves Users' lives or the Architecture, and Jarvis records his decision in the Module's Capabilities.md. A whole system's new architecture or a new spend goes to Jordan with /present.
5. At `stage=build`, a builder builds the system thread once Jarvis accepted it, and Jordan said yes to any such Proposal, and the UX thread last, once he picked its prototype.
6. At `stage=verify`, the orchestrator checks the proof, uses the work, and checks every UX line. The thread closes at its release, and Jordan tries a user-facing change.

```diff
- triage, backlog, todo, design, review, build, verify
+ triage, backlog, todo, shape, design, review, build, verify
```

At the change, each thread at `design` with no shape moves to `shape`. Where this differs from 12-17:
- Verify with /check-proof: Jordan, 12-27: "once their work is done, verified, and ready for release, THEN they merge/rebase to master".
- /root-cause-analysis: Jordan, 12-27: "why the f*ck isn't root cause another section?"
- Backlog and todo: the project manager's, for work nobody started.
- The release thread, which ships the development branch whole: an agent's, 12-22, with no words of his. I propose it.

UX.md: none.

## Architecture
```mermaid
flowchart TB
  t["Triage: orchestrator"] --> s["Shape: orchestrator, /shaping"]
  s --> d["Design: architect, /write-design"]
  d --> r["Review: Jarvis, every design"]
  r -->|"system thread"| b["Build: builder, system first"]
  r -->|"new architecture or spend"| j3["Jordan says yes to the Proposal"]
  j3 --> b
  r -->|"UX thread"| j["Jordan picks the prototype"]
  r -->|"Capability he did not ask for, found meaningful"| j2["Jordan decides, Jarvis records it"]
  j --> u["Build: builder, UX last"]
  u --> v
  j2 --> b
  b --> v["Verify and release: orchestrator"]
  v --> c["Closed: Jordan tries a user-facing change"]
```

1. Precedent: Shape Up, from Singer's shaping-skills, with agents in the person's seats, as Jordan approved it on 12-17. Design holds the breadboard and replaces Modeling and Slicing, by his "sure, why not".
2. Facts: the process, once, in a Decision of dotfiles; a thread's step, once, as its `stage`.
3. One call per action: `cmod board label <thread> stage=<step>`.

Decisions: one added in dotfiles, that work runs Jordan's 12-17 process: the stage table and the table of who does each step from [jordan-12-17.md](jordan-12-17.md), in his meaning.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 1. Triage. 2. Design. 3. Review: Jarvis judges a design that changes ... The orchestrator accepts any other design itself.
+ 1. Triage: should it exist? 2. Shape: /shaping, Singer's steps, agents in the person's seats.
+ 3. Design: /write-design, design.md, Slices only for huge work; a meaningful UX change is its own UX thread.
+ 4. Review: Jarvis, every design, and a filter on a Capability Jordan did not ask for; he decides it.
+ 5. Proposal: a whole system's new architecture or a new spend, to Jordan, as step 4 says today.
+ 6. Build: the system thread once Jarvis accepts, the UX thread last, once Jordan picks. 7. Check.
```
### Precedent
Shape Up, as Singer's shaping-skills run it, with the seats of the 12-17 table: the orchestrator frames, writes R with a source for each, and picks by the fit check; one fresh agent sketches each shape; a spike agent takes each unknown; Jarvis names a missing R where the person said "feels wrong".
### API
```diff
+ /shaping: Singer's shaping, the three questions and boundaries X1 to X6 in every shaping.md
- /write-design: shaping as steps 1 to 3, and a screen's prototype before its design
+ /write-design: the shape into design.md, Slices only for huge work, the prototype after the shape
  /board: the shape stage between todo and design
```
### Depends on
the Board, /prototype, /review-design, /root-cause-analysis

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
+ - An orchestrator can move a system thread to build once Jarvis accepted its design and, for a new architecture or spend, Jordan said yes; a UX thread once he picked its prototype.
+ - An agent can have a move to design refused when its thread never passed shape.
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
`require-accepted-verdicts-on-board-builds` takes Jarvis's accept for a system thread, and Jordan's answer for a UX thread, an unrequested Capability, a new architecture, or a spend. `require-board-stages` and `require-stages-and-dues-on-claims` take the eight stages, with `shape` among the started ones, and a move to design is refused when the thread never held `stage=shape`. Each with its tests.
### Depends on
the Board

## Related work
Designs: proposal-comes-first stays. Parkerlabs' Kanban Meeting and flow numbers take the new stage. The instructions repository design moves these Prompts unchanged.

## Overlaps
none

## Verification
The Board proves the process on real work: each thread filed after the change shows `shape`, then `design`, then Jarvis's verdict, before `build`, and Jordan's answer stands only under a UX thread, a Capability Jarvis found meaningful, or a new architecture or spend. Rulebook's tests refuse a move to design that skipped shape, a build with no accept from Jarvis, and one with no cause. The Decision file quotes the 12-17 tables, and /shaping holds every step of Singer's shaping-skills.

## Done when
The Pipeline, /board, /shaping, and /write-design say what the 12-17 Decision says, and every thread that reaches `stage=build` after the change passed `shape`, `design`, and Jarvis's review.

## Revisions
- 12: a new architecture and a new spend still reach Jordan before their build.
- 10: system and UX threads, Jarvis's Capability filter, and a source per difference.
- 8: the 12-17 process whole. 1 to 7: Pipelines built from single sentences of his.
