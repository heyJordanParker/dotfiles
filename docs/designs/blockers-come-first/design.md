# The next thread counts the work that waits on it

## Problem
Every orchestrator pulls its next backlog thread by Goal, then oldest first, and picks among its `todo` threads by no order. So nothing pulls a blocker forward. At #time:2026-12-22T17:05Z, 14 unstarted threads blocked 18 others. cmod can pick any of its `todo` threads today, and one of them, #th_o5rqkjbfjl2x, holds up three.

Source: #th_sjmzcrggnxop, from finding 3 of the 4-hour retro, #th_osws74wktu3h-3bhr. The project manager decided the order as the flow's owner, in that thread's first post.

## packages/agents
### Capabilities
```diff
+ - An orchestrator can pull next the thread that moves the most urgent Goal, counting the work that waits on it.
```
### Precedent
Linear, as /triage says: an issue shows what it blocks, and its priority orders the list. Deviation: a blocker takes its priority from the threads it holds up, because no person sets one by hand.
### API changes
/triage, the line that orders the backlog:
```diff
- The backlog is ordered by Goal, per /goal: threads serving an `at-risk` Goal first, then an `on-track` one, then the rest, each oldest first. The project manager owns the flow and reorders it.
+ `todo` and then the backlog are each ordered this way, and the project manager owns the order:
+   1. In `todo`, work the Architect marked "now" and a production outage on a Critical Path.
+   2. By Goal, per /goal: an `at-risk` Goal, then an `on-track` one, then no Goal. A thread takes the best Goal among its own and those of the threads it holds up, which `cmod board tasks --blocked-by <thread id>` lists.
+   3. The thread that holds up the most others.
+   4. The oldest.
```
/triage, the step that takes the next thread:
```diff
- With a `todo` thread of yours, take it.
+ With `todo` threads of yours, take the first in that order.
```
### Depends on
/goal, as today

## Overlaps
none. /goal keeps the order between Goals.

## UX changes
none

## Architecture
1. The change copies Linear's blocking relation and priority, with the one deviation above.
2. The Precedent still holds.
3. The work needs two facts, a thread's Goal and what it blocks. The Board stores both.
4. Today's Architecture supports it.

Triage needs no order, because /triage already gives every thread at triage its outcome before the next thread is taken.

## Verification
A fresh session gets /triage and these threads in mixed order, and names the order it takes them in:

1. A `todo` thread the Architect marked "now", the newest of all.
2. A `todo` thread with no Goal that blocks a thread of an `at-risk` Goal.
3. A `todo` thread of an `on-track` Goal.
4. A `todo` thread with no Goal that blocks three threads with no Goal.
5. A `todo` thread with no Goal that blocks one thread with no Goal, older than the fourth.
6. A `todo` thread with no Goal that blocks nothing, the oldest of all.
7. A backlog thread of an `at-risk` Goal.

## Done when
- /triage states the order for `todo` and the backlog, on `master`.
- The session above takes them in the order listed.

## Revisions
1. The first design.
2. The order covers `todo`, a blocker takes the Goal of what it holds up, the count of held threads comes next, and the group for a thread that stops an agent goes.
