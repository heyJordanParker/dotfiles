# A part of an accepted design moves to build on that design's verdict

## Problem
One design now holds every connected Problem, so more designs are built in parts, one thread each. A part has no verdict of its own, and the build check refuses it. constructor's builder built, pushed, and handed over the first part of its library while the thread showed `todo` (#th_jaqzaqkcmmca-3u63pj). Whoever reads the Board takes such work for not started.

Cause: the check reads a part's parent thread only for Jordan's answer, and only once the parent stands at `build`. A design Jarvis accepted, which never goes to Jordan or still waits on him for one part of it, gives its parts nothing.

Source: #th_ny5prtnxpv6h.

## packages/rulebook
### Capabilities
```diff
- An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
+ An orchestrator can move a part of an approved design to build, when Jarvis accepted the design or Jordan approved it.
```
### Precedent
Linear, which /board copies: a sub-issue names its parent. Deviation: the name is a line of the first post, as `Ships:` is for a release, because the Board has no sub-issues.
### API changes
```diff
  lib/verdicts.ts, approvedInParent: what makes a thread a part
- the parent's assignee blocked the parent on it
+ its first post holds "Part of: #<the design's thread>", and the assignee of the design's thread wrote that post

  the same function: what the design's thread must hold
- stage=build, and an answer from Jordan
+ stage=review or stage=build, and what a thread needs to build itself: an accepted verdict on its latest design, or an answer from Jordan since

  the same file, rejected: when a rejection counts, for a release too
- the last verdict is a rejection
+ the last verdict is a rejection, and Jordan has not answered since
```
The refusal will say which of the two an agent is in: the owner of the design filed this thread, so add the line, or someone else did, so ask that owner to file it.
### Depends on
The Board lets the author and the assignee of a thread edit its first post, and no one else.

## packages/agents
### Capabilities
none
### Precedent
Linear, as /board.
### API changes
/write-design, under "Design connected Problems together, and unconnected ones apart":
```diff
+ You file each part as its own thread, with the line `Part of: #<this thread>` in its first post, and it builds on this design's verdict.
```
### Depends on
nothing new

## Overlaps
- **#th_6htk6b2dcuht** made the block the link, and wrote that a verdict on a parent does not carry over to its tasks. Both lines change. That verdict covered one Proposal split over several projects. Here one reviewer read the whole design, its parts included.
- **A block is still a wait.** A design's thread may be blocked on its parts, and that no longer approves anything.
- **Three open threads hold the old link.** The project manager filed #th_dj26xjjzq2bo and #th_7ah7mti7vawl from its own #th_an2i7ox2wbnh, so each needs only the line. cmod-web-ui filed #th_iknmiemlnfgj and owns its design, #th_a2fcilq7wtid, so it needs only the line too.

## UX changes
none

## Architecture
1. One function answers whether a design may be built, for the thread itself and for its parts.
2. A part whose own design went to review still follows its own verdict.
3. The link is one line of text in one post, so nothing about it is hidden, and the refusal can say what is missing. Editing a post never changes its author, so no other agent makes a part.

## Verification
`packages/rulebook/tests/build-verdicts.sh`, on a scratch Board, before and after:

| Thread moved to build | Before | After |
| --- | --- | --- |
| A part of a design Jarvis accepted, parent at review | refused | passed |
| A task that only names that design | refused | refused |
| A task its builder filed as a part of it | refused | refused |
| A part of a rejected design | refused | refused |
| A part of a rejected design Jordan then answered | refused | passed |
| A part of a design its own owner accepted | refused | refused |
| A part of an accepted design that went back to design | refused | refused |
| A release of a finished thread that was rejected and then answered by Jordan | refused | passed |

Every other case of that file gives the same answer before and after.

The check, run read-only on the four open parts that hold the old link, each with its line added, passes all four.

The path that got stuck in revision 1 is run again: a part the owner filed without the line is refused, its builder adds the line the refusal names, and it passes.

## Done when
- #th_jaqzaqkcmmca gets its line, and `stage=build` passes there with no verdict of its own.
- A task that no accepted design or approval covers is still refused.

## Revisions
1. The first design.
2. Jarvis's gap: a block keeps the author of its first try, so a part whose builder ran the command stayed refused for good. The line `Part of:` replaces the block as the link.
3. The design says who may edit a post, so a builder can add the missing line.
4. Jarvis's second gap: a part passes exactly when its design's own thread would, so Jordan's answer after a rejection counts. The same rejection would have kept #th_a2fcilq7wtid out of every release, so it is lifted there too.
