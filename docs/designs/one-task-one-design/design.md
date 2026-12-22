# One task from Jordan gets one design

## Problem
Jordan submits one outcome and gets several designs that do not fit together. He finds that himself, after they are built. On 12-19 he asked once for a redesign of anyhost's sync, in #th_fxw7zpeo2in4. It became three threads, #th_fjiho3janvzr, #th_7vku54julwhu, and #th_ofzlchejknpd. Each got its own design, Precedent, verdict, and release. Together they copy nine systems, and the thread that held the whole was closed. The same can happen to every task too big for one build.

Source: Jordan in #th_el4skzers5g6-3jndpj: "This was submitted as one task. Ending up as a list of disparate designs is a process issue." And in #th_el4skzers5g6-3k38pj: "Splitting work up doesn't mean design the architecturei n 300 parts." The project manager decided the flow in #th_76hq25lji7ry-3k4hpj.

Cause: our instructions made one thread stand for two different things, a design and a piece of work that can be released. Every thread at triage runs the whole Pipeline. So the only way to release a finished part before the rest was to give that part its own triage, design, and verdict. Whoever split the work to release it sooner also split its Architecture.

## packages/agents
### Capabilities
```diff
+ - A person gets one design for each task they submit, however big it is.
+ - An agent can release a finished part of a task before the rest is done.
```
### Precedent
/board and /triage copy Linear, where an issue's sub-issues are steps of the work and the parent holds the whole. In /board's Precedent.md:
```diff
+ - A part is a Linear sub-issue, and its whole is the parent issue, which stays open until its last part is Done.
+ - Deviation: the whole is blocked `--by` each part <- the Board has no parent field, and the block already keeps the whole open
```
### API changes
/write-design, step 1:
```diff
- IF the work is too big for one design:
- ### File each part as its own thread at triage with /triage
- Each part is a version of the product we can release. The system parts are pushed before the UX part.
+ ### Give one task one design, however big it is
+ The design names one Precedent for the whole. Its Architecture lists the parts in build order, and each part is a version of the product we can release. The system parts come before the UX part.
+ IF a Module belongs to another project, its orchestrator decides that Module's section, and builds its part from this same design.
```
/write-design, step 3, before the move to build:
```diff
+ IF the accepted design lists parts:
+ ### Give each part that is released before the rest its own thread
+ `cmod board tasks create <the channel of the part's project> "<the part's name, #<the whole's thread id>, the design's link, and the part's Done when lines>" --label stage=todo --for <its builder>`, then `cmod board tasks block <the whole's thread id> --by <the part's id>`. It starts at build, with no triage, design, Precedent, or verdict of its own. A part that does not fit the design sends the whole back to design, never the part alone.
```
/goal, its description and step 1:
```diff
- Use when the Architect says "set a goal", "start a goal", or names an outcome bigger than one piece of work, when you file
+ Use when the Architect says "set a goal" or "start a goal", when you file
```
### Depends on
packages/rulebook, for the gate

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
The Pipeline in `CLAUDE.md`, its first paragraph:
```diff
  Every piece of work runs these eight steps in order, as one thread in its project's Board channel, recorded with /board.
+ One task from the Architect is one piece of work with one design, however big it is. Its parts are steps of its build, as /write-design says.
```
### Depends on
packages/agents

## packages/rulebook
### Capabilities
```diff
- - An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
+ - A builder can move a part of a task to build once the design of the whole task is approved.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  require-accepted-verdicts-on-board-builds, a part passes when
    its own assignee-made block ties it to the whole, and the whole is at build
-   and Jordan answered the whole's latest design
+   and Jarvis accepted the whole's latest design, or Jordan answered it
```
### Depends on
nothing new

## Overlaps
- The release rule in #th_7wrxokhn4x22 lists complete threads. A part is such a thread, and that design keeps the rule. This one keeps what a part is.
- Jarvis's /review-design is Jarvis's own. It refuses a design that covers part of one request, in #th_76hq25lji7ry.

## UX changes
None.

## Architecture
1. It copies one system, Linear's issue with sub-issues. Nothing comes from a second one.
2. The Precedent still holds for /board and /triage as a whole.
3. The work needs two facts: which design covers a thread, and whether that design is approved. The design's approval is stored once, on the whole. A part stores only which whole it belongs to, and everything else follows from that.
4. Today's Architecture supports it. The Board's block already ties a part to its whole, and keeps the whole open until the part ends.

What counts as one task:
- One outcome Jordan asks for is one task, whatever its size.
- A list of features that each work without the others is several, as he said of six PHP# features in #th_pc4o2cse2tzq-bto.
- A new request found inside other work is its own thread, as today.

The build order: the gate first, then the instructions, because a part of a design only Jarvis accepted is refused until the gate knows it.

Rejected: keeping every part inside one thread until the last is done. Finished work would then wait for the slowest part before it reaches Jordan.

## Verification
- `zsh packages/rulebook/tests/build-verdicts.sh`, with these cases added: a part of a whole that Jarvis accepted passes, and is refused today. A part of a whole that nobody approved, of one still at design, and of one rejected later stay refused. Every other case prints what it prints today.
- A search of `packages` for "own thread at triage" finds only the lines on a new request.
- Three fresh sessions get one request with four parts, worded as Jordan's sync request was, and design it on a scratch board. Each writes one design with one Precedent and files no part at triage. Three sessions run on today's instructions first, for comparison.

## Done when
- The three checks above pass.
- Each request that is cut up today is named with its whole in #th_76hq25lji7ry, and each project's orchestrator has it.

## Revisions
1. The first design.
