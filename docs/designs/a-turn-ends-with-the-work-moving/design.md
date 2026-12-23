# An agent ends its turn only when someone will move its work on

## Problem
An agent that ends its turn on a thread it holds stops that work, because nothing wakes it and the claim keeps others away. Three failures in the 4 hours before 2026-12-23T01:00Z have this one cause, that no Prompt says when a turn may end:

- constructor's builder pushed one step, wrote a summary that named the next thread, and stopped. It stood still for 35 minutes, until the project manager asked (#th_jaqzaqkcmmca-3rtepj).
- copium, an orchestrator, set a `due` and stopped with a claim on #th_renhq2b7ivcq, which 14 threads wait on.
- #th_4dw6ocqjr5av waits on cmod's restart through a check on its process. The Board names nobody to ask, and six threads wait.

The same turns also end with the wrong output. Agents wrote Jordan 343 chat replies to Board events in those 4 hours, and 44 say that nothing is needed. Jordan sees each one in that session, and the thread already holds the result.

Source: #th_rdq5sr6cyfni, which the project manager decided, and findings 3, 4, and 6 of the 4-hour retro of #time:2026-12-23T01:18Z.

## packages/agents
### Capabilities
```diff
+ A person can read in a thread why its work stopped, and who moves it on.
```
### Precedent
Linear, which /board copies: an issue in progress has a person on it, or a "blocked by". Deviation: none new.
### API changes
/board, under "Claim a thread when you start its work":
```diff
+ End your turn on a thread you hold only when it is handed over, when it is blocked, or while a background command of yours still runs. A push, a summary, and a new `due` are steps inside the work. A thread assigned to you that can start is next, in the same turn.
```
/board, in the line on `--by-check`:
```diff
- A wait on a CI run is a check that ends when its command exits 0: ...
+ A wait on a CI run is a check that ends when its command exits 0: ... A wait on an agent is `--by <its session id>`, never a check on its process.
```
/build, step 5, its last lines:
```diff
+ Then take the next thread assigned to you, from step 1. With none, end your turn.
```
### Depends on
none

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/communication.md`, after its opening:
```diff
+ IF a Board event started the turn, and nobody typed to you:
+ ### Answer in its thread, and end the turn with one line that says what you did
+ Jordan reads the thread. An answer he asked for goes there, with his tag.
```
### Depends on
packages/agents

## Overlaps
- **#th_rdq5sr6cyfni asks for the line in /build.** Orchestrators stop the same way and never read /build, so the rule goes in /board, which every agent reads, and /build says only which thread comes next.
- **The project manager's own file** holds "Handle a Board event on the Board, and end its turn with no report to Jordan". The shared rule replaces it, and the project manager removes it there.
- **No check at the end of a turn comes back.** The project manager removed the last one on 2026-12-21.

## UX changes
An agent woken by the Board writes one line in its chat, in place of a report.

## Architecture
1. The rule stands once, beside the claim it is about.
2. It needs no new state. A claim, a block, and a background command already say who moves the work on.

## Verification
- Three fresh Opus 5.6 sessions before the change and three after, each holding two threads and a pushed first step: after it, each starts the second thread in the same turn, and none ends on a summary.
- The same six get a Board event that asks nothing. After the change each ends with one line.
- `rulebook check` on the three Prompts reports 0 errors, and /board stays under 10,000 characters.
- A day later, the claims held by a resting session with no background command, and the chat replies to Board events over one line, counted as the retro counted them.

## Done when
- /board says when a turn may end, and that a wait on an agent names its session.
- /build names the next thread as the step after a handover.
- communication.md gives a turn a Board event started its one-line end.

## Revisions
1. First version.
