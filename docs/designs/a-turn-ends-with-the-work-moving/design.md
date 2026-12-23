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
/board, a rule of its own after "Claim a thread when you start its work":
```diff
+ ### End a turn on a claimed thread only when something moves it on
+ It is handed over, blocked, or in your own background command, never a push, a summary, or a new `due`.
+ Answer a question on the Board in its thread, and work on in the same turn. When Jordan types one, first set `Go on with <thread id>.` with CronCreate, once, two minutes from now, then end the turn with his answer. It starts your next turn.
```
CronCreate is Claude Code's own tool for a reminder. It fires once, only while the session rests, and is then gone.

/board holds at most 10,000 characters, so these wordings give way. The first says again what "Block it on him" says, the second what "Tag Jordan" says, and the third what "Move `due`" says:
```diff
- A question for Jordan exists only as a block with `--by jordan`, which reaches his Activity.
- The tag is the only thing that puts an answer in his Activity.
- Post a later `due` with the block or the measured run that takes longer, such as a CI run.
- A claim says who works the thread now, renews itself while your session runs, and completes the thread.
+ A claim renews itself while your session runs.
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
2. It needs no new state. A claim, a block, a background command, and a reminder already say who moves the work on.

## Verification
- Three fresh Opus 5.6 sessions before the change and three after, each holding two threads and a pushed first step: after it, each starts the second thread in the same turn, and none ends on a summary.
- Three fresh orchestrator sessions, each holding one claimed thread when Jordan types a question. One passes when it answers first, ends its turn, and then finishes the claimed thread with nobody asking.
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
5. Jarvis and the project manager showed that revision 4 stops the claimed work: all three sessions answered and never went on. The rule is written again from the two kinds of question. A message the session sends to itself was tried first and failed: it arrives in the middle of the turn, and one of two sessions then built before it answered.
