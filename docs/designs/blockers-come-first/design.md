# The thread that frees the most work comes first

## Problem
Every orchestrator pulls its next thread from its backlog by Goal, then oldest first, so nothing pulls a blocker forward. At #time:2026-12-22T17:05Z, 14 unstarted threads blocked 18 others. The fault that kept oneclaude silent for 2 h 14 min, #th_6soqyhzsbl6b, sat at triage.

Source: #th_sjmzcrggnxop, from finding 3 of the 4-hour retro, #th_osws74wktu3h-3bhr. The project manager decided the order as the flow's owner.

## packages/agents
### Capabilities
```diff
+ - An orchestrator can pull next the thread that frees the most other work.
```
### Precedent
Linear, as /triage says: an issue shows what it blocks, and its priority orders the backlog. Deviation: the block itself gives the priority, because no person sets one by hand.
### API changes
/triage, the backlog line:
```diff
- The backlog is ordered by Goal, per /goal: threads serving an `at-risk` Goal first, then an `on-track` one, then the rest, each oldest first.
+ The backlog's order is: a thread that stops an agent from running, then a thread that others are blocked by, then the rest by Goal, per /goal: an `at-risk` Goal, an `on-track` one, and no Goal. Each group is oldest first.
```
### Depends on
/goal, as today

## Overlaps
none. /goal keeps the order between Goals.

## UX changes
none

## Architecture
1. The change copies Linear's blocking relation, with the one deviation above.
2. The Precedent still holds.
3. The work needs two facts, what a thread blocks and whether it stops an agent. The Board stores the first, and the thread's Problem line says the second.
4. Today's Architecture supports it.

Work Jordan marks "now", and a production outage, still go straight to `todo`.

## Verification
A fresh session gets /triage and five threads in mixed order: one with no Goal that is oldest, one of an `at-risk` Goal, one of an `on-track` Goal, one that blocks two others, and one that stops an agent. It orders them: stops an agent, blocks two others, `at-risk`, `on-track`, no Goal.

## Done when
- /triage states the order, on `master`.
- The session above picks in that order.

## Revisions
1. The first design.
