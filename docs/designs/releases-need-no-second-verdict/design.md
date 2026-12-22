# A release needs no verdict of its own

## Problem
A project's orchestrator releases work whose designs are already accepted. The Board refuses to move the release's own thread to build until that thread carries a verdict too. The orchestrator then asks Jarvis to accept the same design a second time, and Users wait for the fix until he answers.

Two releases hit it on 12-22, #th_4sosn6lnsous and #th_zlcdkjcymsgn. Each one listed a single thread under `Ships:`, and that thread's design was accepted. Every later release of every project hits it.

Source: the project manager's decision on the flow, in #th_7wrxokhn4x22-3cuspj: "A release needs no design and no verdict of its own. It moves to build on the approvals of the threads its first post lists under `Ships:`."

Cause: `require-accepted-verdicts-on-board-builds` knows three ways into build, and all three look for a design of the thread's own or of its parent. A release has neither.

## packages/rulebook
### Capabilities
```diff
  - An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
+ - An orchestrator can move a release to build on the approvals of the threads it ships.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  require-accepted-verdicts-on-board-builds, a move to stage=build passes when
    the thread's own design was accepted, or Jordan answered it
    or the thread was split from one Jordan approved
+   or its first post has a `Ships:` line, and every thread listed there is approved: it passes
+      one of the two lines above, or it moved to build after it last was at design or review.
+      A thread whose last verdict is a rejection is never approved.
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
- and its body lists the threads it ships.
+ and its first post lists the threads it ships under `Ships:`. It needs no design and no verdict
+ of its own, and moves to build on the approvals of those threads.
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
3. The work needs one fact per shipped thread: that its design was approved. The Board stores it already, as the verdict, as Jordan's answer, or as the move to build that this same check let through.
4. Today's Architecture supports it.

The check asks each listed thread what it asks a thread that moves to build, with the same functions. The move to build counts too, for one case. I tested it on a scratch board: a task split from a thread Jordan approved loses its link to that thread once it is completed, so its approval can not be found again by the time it ships. Its move to build stays in its history.

A release still needs more when:
- its first post has no `Ships:` line, or the line names no thread: refused, and the refusal says to list them
- a listed thread is not approved: refused, and the refusal names that thread

Limit: a thread that moved to build before the check existed counts as approved. Those threads were under the same Pipeline without the check.

Rejected: letting any thread titled "Release" through. Work with no accepted design would then ship under a release.

## Verification
`zsh packages/rulebook/tests/build-verdicts.sh`, with these cases added on its scratch board:
- a release of one accepted thread: passed, refused today
- a release of an accepted thread and a completed part of an approved thread: passed, refused today
- a release of an accepted thread and one still at design: refused, and the refusal names the second only
- a release of an accepted thread that went to verify and never to build, as #th_yvxqnmkpoklp did: passed, refused today
- a release of a thread that went to verify with no verdict and no answer: refused
- a release of a thread rejected after its build: refused
- a release that lists no thread, and a release with no `Ships:` line: refused, and the refusal asks for the list
- every case the test holds now prints what it prints today

## Done when
- The first post of #th_zlcdkjcymsgn, filed again on the scratch board with an accepted thread and no verdict, moves to build. It is refused today.
- The next real release of any project moves to build with no verdict label on its thread.

## Revisions
1. The first design.
2. An accepted thread, or one Jordan answered, passes with no move to build in its history. Revision 1 refused 3 of the 70 accepted threads Jarvis read.
