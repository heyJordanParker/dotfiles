# A release needs no verdict of its own

## Problem
A project's orchestrator releases work whose designs are already accepted. The Board refuses to move the release's own thread to build until that thread carries a verdict too. The orchestrator then asks Jarvis to accept the same design a second time, and Users wait for the fix until he answers.

Two releases hit it on 12-22, #th_4sosn6lnsous and #th_zlcdkjcymsgn. Each one listed a single thread under `Ships:`, and that thread's design was accepted. Every later release of every project hits it.

The first version of this fix let a release start on approvals alone. So work whose checks had not run could reach Users: on 12-22 the routing that keeps one Jarvis on a thread, #th_5vhp6shbvruq, was released about 30 minutes before its main check ran.

Source: Jordan in #th_2k3r5e42hgiz-3iy7pj: "Why the fuck are checks done or planned for AFTER release? That is absurd process wise." The project manager's decision on the flow is in #th_7wrxokhn4x22-3jn7pj: "A release moves to build only when every thread under `Ships:` is approved and Done." The first decision was the project manager's on the flow, in #th_7wrxokhn4x22-3cuspj: "A release needs no design and no verdict of its own. It moves to build on the approvals of the threads its first post lists under `Ships:`."

Cause: `require-accepted-verdicts-on-board-builds` first looked for a design of the release's own, which it never has. It now looks at the approvals of the threads a release ships, and never at whether they are finished.

## packages/rulebook
### Capabilities
```diff
  - An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
+ - An orchestrator can move a release to build once every thread it ships is approved and finished.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  require-accepted-verdicts-on-board-builds, a move to stage=build passes when
    the thread's own design was accepted, or Jordan answered it
    or the thread was split from one Jordan approved
+   or its first post has a `Ships:` line, and every thread listed there is approved and completed.
+      Approved: it passes one of the two lines above, or it moved to build after it last was at
+      design or review. A thread whose last verdict is a rejection is never approved.
```
### Depends on
nothing new

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
The Pipeline's paragraph on releases in `CLAUDE.md`:
```diff
- once every check of that work has passed. No check of it waits for the release. Its first post lists
- the threads it ships under `Ships:`. It needs no design and no verdict of its own, and moves to build
- on the approvals of those threads.
+ once every thread it ships is approved and complete, so no check waits for the release. Its first post
+ lists those threads under `Ships:`. It needs no design and no verdict of its own. A part of a design
+ that ships before the rest is its own thread, split from the approved one with /triage.
```
### Depends on
packages/rulebook, for the check

## Overlaps
None. Jarvis still gives the verdict on every design. The orchestrator still owns its releases, as roles.md says.

## UX changes
None.

## Architecture
1. One rule gains one more way to pass. The Precedent stays whole.
2. The Precedent still holds.
3. The work needs two facts per shipped thread: that its design was approved, and that its checks passed. The Board stores both already. The approval is the verdict, Jordan's answer, or the move to build that this same check let through. The passed checks are the completed task, because /board completes a thread only when each Done when line holds.
4. Today's Architecture supports it.

The check asks each listed thread what it asks a thread that moves to build, with the same functions. The move to build counts too, for one case. I tested it on a scratch board: a task split from a thread Jordan approved loses its link to that thread once it is completed, so its approval can not be found again by the time it ships. Its move to build stays in its history.

A release still needs more when:
- its first post has no `Ships:` line, or the line names no thread: refused, and the refusal says to list them
- a listed thread is not approved, or not complete: refused, and the refusal names that thread and which of the two it lacks

Limit: a thread that moved to build before the check existed counts as approved. Those threads were under the same Pipeline without the check.

A design that ships in parts, such as #th_7vku54julwhu, keeps its thread open for the parts it has left. Each part released before the others is its own thread, and completes on its own checks. So a finished part never waits for the last one.

Rejected: letting any thread titled "Release" through. Work with no accepted design would then ship under a release.

## Verification
`zsh packages/rulebook/tests/build-verdicts.sh`, with these cases added on its scratch board:
- a release of one accepted and completed thread: passed
- a release of one accepted thread still at verify: refused, and the refusal says it is not complete. Passed today
- a release of a completed part of an approved thread whose other parts are still open: passed
- a release of a completed thread and one still at design: refused, and the refusal names the second only
- a release of an accepted and completed thread that never moved to build, as #th_yvxqnmkpoklp did: passed
- a release of a thread that went to verify with no verdict and no answer: refused
- a release of a thread rejected after its build: refused
- a release that lists no thread, and a release with no `Ships:` line: refused, and the refusal asks for the list
- every case the test holds now prints what it prints today

## Done when
- On a scratch board, a release of an accepted thread that is not complete is refused, and the refusal names it. It passes today.
- The same release moves to build with no verdict of its own once that thread is complete.
- The first posts of the two real releases above, filed again on the scratch board with their threads complete, move to build.

## Revisions
1. The first design.
2. An accepted thread, or one Jordan answered, passes with no move to build in its history. Revision 1 refused 3 of the 70 accepted threads Jarvis read.
3. A shipped thread must be complete as well as approved, and no check waits for the next real release, as Jordan asked.
