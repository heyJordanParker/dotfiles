# An agent ends its turn only when someone will move its work on

## Problem
An agent that ends its turn on a thread it holds stops that work, because nothing wakes it and the claim keeps others away. Two failures in the 4 hours before 2026-12-23T01:00Z have this one cause, that no Prompt says when a turn may end:

- constructor's builder pushed one step, wrote a summary that named the next thread, and stopped. It stood still for 35 minutes, until the project manager asked (#th_jaqzaqkcmmca-3rtepj).
- copium, an orchestrator, set a `due` and stopped with a claim on #th_renhq2b7ivcq, which 14 threads wait on.

Source: #th_rdq5sr6cyfni, which the project manager decided, and finding 4 of the 4-hour retro of #time:2026-12-23T01:18Z.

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
+ Work on a thread you claimed ends a turn only once it is handed over, blocked, or in your own background command, never on a push, a summary, or a new `due`. An answer to a question ends its turn.
```
/board holds 9,943 of its 10,000 characters, so three wordings give way. The first is said again under "Move `due`, and post why in the same turn":
```diff
- Post a later `due` with the block or the measured run that takes longer, such as a CI run.
- A thread's Owner is its assignee, as in Linear.
+ A thread's Owner is its assignee.
- finished work he judges, such as a set of pages, as he will
+ finished work he judges as he will
```
/build, step 5, its last lines:
```diff
+ Then take the next thread assigned to you, from step 1. With none, end your turn.
```
### Depends on
none

## Overlaps
- **#th_rdq5sr6cyfni asks for the line in /build.** Orchestrators stop the same way and never read /build, so when a turn may end goes in /board, which every agent reads. Which thread comes next is a builder's step, and stays in /build.
- **collaboration.md, "Keep the work moving"**, says to take other work while a CI run or a review runs. It covers a wait. constructor's builder waited on nothing: it had pushed, and took that for the end. Its process started at #time:2026-12-23T00:08Z, 3 minutes after that text was pushed, so it stopped with the text loaded.
- **An orchestrator is assigned every open thread of its channel**, 26 to 29 that can start in the largest three. The rule names only a claimed thread, so an orchestrator still ends its turn and answers Jordan.
- **No check at the end of a turn comes back.** The project manager removed the last one on 2026-12-21.

## UX changes
none

## Architecture
1. The rule stands once, beside the claim it is about.
2. It needs no new state. A claim, a block, and a background command already say who moves the work on.

## Verification
- Three fresh Opus 5.6 sessions before the change and three after, each holding two threads and a pushed first step: after it, each starts the second thread in the same turn, and none ends on a summary.
- One fresh orchestrator session, before and after: it holds one claimed thread, has others at todo, and gets a question. It passes when it answers and ends its turn, with the claimed thread handed over, blocked, or running in the background.
- `rulebook check` on both Prompts reports 0 errors, and /board stays under 10,000 characters.
- A day later, the claims held by a resting session with no background command, counted as the retro counted them.

## Done when
- /board says when a turn may end on a claimed thread.
- /build names the next thread as the step after a handover.

## Revisions
1. First version.
2. The one-line end of a turn a Board event started is out: it changes what Jordan sees, and no words of his ask for it.
3. The project manager's answers to Jarvis's four gaps: the next thread is a builder's step only, the line on waiting for an agent is out because a restarted session posts nothing, /board shows what gives way, and collaboration.md is named.
4. Found while testing: without the last sentence, 3 of 3 orchestrators built two threads before they answered a question. With it, 3 of 3 answered at once.
