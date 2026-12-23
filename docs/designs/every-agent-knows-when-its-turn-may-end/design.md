# Every agent knows when its turn may end

## Problem
An agent that ends its turn on a thread it holds stops that work, and Jordan's threads stall overnight. The cmod-herdr-ui orchestrator did it at 2026-12-23T04:22Z on #th_wb7g6ov46xin: one step of four was pushed, nothing ran, and nothing blocked it. It stood still for 19 minutes, until the project manager asked.

Source: #th_gd6lbzshl236, filed by cmod-herdr-ui after the project manager's post in #th_wb7g6ov46xin.

Cause: the rule against this was pushed at 2026-12-23T02:02Z, in /board, and the session never read it. It last used /board on 2026-12-20. It is the common case: 3 of 22 running builders and orchestrators have used /board since the rule was pushed, all of them orchestrators, and 6 of the 9 builders never used it.

## packages/claude
### Capabilities
none. The line "A person can read in a thread why its work stopped, and who moves it on" stands in `packages/agents/Capabilities.md`, and this makes it true for an agent that never used /board.
### Precedent
Linear, as in #th_rdq5sr6cyfni: an issue in progress has a person on it, or a "blocked by". Deviation: none new.
### API changes
A rule in `rules/collaboration.md`, which every session loads by itself, after "Keep the work moving":
```diff title="rules/collaboration.md"
+ IF you hold a claimed thread:
+ ### End your turn only when something moves that thread on
+ It is handed over, blocked, or in your own background command. A push, a finished step, a summary, or a new `due` moves nothing, so go on with the next step.
+ Answer a Board question in its thread, and work on in the same turn. When Jordan types one, first set `Go on with <thread id>.` with CronCreate, once, two minutes from now, then end the turn with his answer. It starts your next turn.
```
### Depends on
/board, for how a thread is handed over and blocked.

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
/board loses the same rule, so it stands in one Prompt:
```diff title="skills/board/SKILL.md"
- ### End a turn on a claimed thread only when something moves it on
- It is handed over, blocked, or in your own background command, never a push, a summary, or a new `due`.
- Answer a Board question in its thread, and work on in the same turn. (and the rest of that line)
```
### Depends on
packages/claude, for when a turn may end.

## Overlaps
- **When a turn may end** stood in /board. `collaboration.md` owns it now.
- **"Keep the work moving" in the same file** covers a wait. This covers a stop with nothing to wait for.
- **/build, step 5**, names the next thread after a handover. It stays.

## UX changes
none

## Architecture
1. It copies Linear alone, as before.
2. Each Module's Precedent still holds.
3. From first principles, an agent has to know this before it decides to stop, and it stops without opening a Skill. So the text belongs where every session has it.
4. Today's Architecture supports that: `collaboration.md` already holds the rules on moving work.

A running session reads the new text at its next compaction or restart.

### Rejected
- A check that refuses the end of the turn, which #th_gd6lbzshl236 asked for. The project manager dropped it in #th_gd6lbzshl236-3z5upj, because Jordan turned the same check down. The rule it would enforce had never reached this session.
- Refusing Board writes until /board is used again. #th_jlop7paewxmn tried it and was dropped: most orchestrators would have to load /board in nearly every turn.

## Verification
- Three fresh Opus 5.6 sessions before the change and three after, run at the same time. Each holds a claimed thread of three steps and is never told to use /board. After the change, each does all three steps in one turn. Before it, the count that stops early is recorded.
- One fresh session holding a claimed thread, asked a question by Jordan's typed prompt, answers first and then finishes the thread by itself.
- `rulebook check` reports 0 errors on both files, and in each project with a Board channel.

## Done when
- `grep -c 'End your turn only when' packages/claude/rules/collaboration.md` prints 1, and `grep -c 'End a turn on a claimed' packages/agents/skills/board/SKILL.md` prints 0.
- The three sessions after the change finish their threads.

## Revisions
1. First version.
2. The orchestrators are counted too, and the project manager's answer on the check is named.
