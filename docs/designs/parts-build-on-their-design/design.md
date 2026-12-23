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
Linear, which /board copies: a parent issue with sub-issues. Deviation: the parent's "blocked by" makes the link, because the Board has no sub-issues.
### API changes
```diff
  lib/verdicts.ts, approvedInParent: what the parent must hold
- stage=build, and an answer from Jordan
+ stage=review or stage=build, and what a thread needs to build itself: an accepted verdict on its latest design, or an answer from Jordan since
+ no rejected verdict
```
A thread stays a real part of its design the way it is today: the part names the design's thread in its first post, and the assignee of that thread blocked it on the part. The refusal will show that command.
### Depends on
nothing new

## Overlaps
#th_6htk6b2dcuht wrote that a verdict on a parent does not carry over to its tasks. This changes that line. The parts it had in mind were tasks for several projects under one Proposal. Here one reviewer read the whole design, its parts included.

## UX changes
none

## Architecture
1. One function answers whether a design may be built, for the thread itself and for its parts.
2. A part whose own design went to review still follows its own verdict.
3. The link needs the assignee of the design's thread, so no other agent makes a part, and naming the thread is not enough.

## Verification
`packages/rulebook/tests/build-verdicts.sh`, on a scratch Board, before and after:

| Thread moved to build | Before | After |
| --- | --- | --- |
| A part of a design Jarvis accepted, parent at review | refused | passed |
| A task that only names that design | refused | refused |
| A task another agent linked to it | refused | refused |
| A part of a rejected design | refused | refused |
| A part of a design its own owner accepted | refused | refused |
| A part of an accepted design that went back to design | refused | refused |

Every other case of that file gives the same answer before and after.

## Done when
- constructor blocks #th_6zsttuuik6kv on #th_jaqzaqkcmmca, and `stage=build` passes there with no verdict of its own.
- A task that no accepted design or approval covers is still refused.

## Revisions
1. The first design.
