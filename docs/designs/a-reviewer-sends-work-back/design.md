# The reviewer of another agent's design can send its work back to build

## Problem
/check-proof says that a thread whose Proof falls short goes back to `stage=build`. On 2026-12-23 Jarvis checked the Proof of #th_qtxh2fmstfny, found it short, and the rulebook refused the move with "This thread has no accepted verdict since it last moved to review". It has one, which Jarvis gave. The Board then showed failed work as work being checked, until its owner moved the thread. It happens each time a reviewer checks the Proof of a design it accepted.

Source: #th_al4ahwktt4zf, a step of the Pipeline that is refused.

Cause: `buildable` in `packages/rulebook/lib/verdicts.ts` ignores a verdict whose reviewer is the thread's assignee, the agent that handed it to review, or the agent that moves it now. The first two name whose design it is. The third only names who runs the command.

## packages/rulebook
### Capabilities
```diff
+ A reviewer can send work back to build when its Proof falls short.
```
### Precedent
none changed
### API changes
```diff
- buildable(read, mover)
-   working = [mover, the assignee, whoever handed it to review]
+ buildable(read)
+   working = [the assignee, whoever handed it to review]
```
`lackOf` and the two rules that pass `mover` lose it too, and no longer ask the Board who runs the command.
### Depends on
none

## Overlaps
none

## UX changes
none

## Architecture
1. Whose design it is comes from the thread alone, so the same thread gives the same answer to every agent.
2. An agent that accepts its own design is still refused, because it is the assignee or handed it to review. An agent that is neither can accept a design and build it, which was refused before. Nobody did in the 47 open threads with a verdict, and roles.md gives verdicts to Jarvis alone.

## Verification
`packages/rulebook/tests/build-verdicts.sh`, on its scratch Board, run before and after:
- the reviewer of another agent's design moves it from verify to build: refused before, passes after
- the owner that accepted its own design moves it to build: refused both times
- a third agent moves a design its owner accepted: refused both times
- every other line of the test is unchanged

## Done when
- The reviewer of another agent's accepted design moves that thread from verify back to build.
- An agent that reviewed its own design is refused.

## Revisions
1. First version.
2. Jarvis's two facts, named after the verdict: who checks a Proof, and what the check no longer refuses.
