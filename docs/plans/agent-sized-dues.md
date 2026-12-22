# A `due` is as long as agent work takes

## Problem
Every agent that starts a thread sets its `due`, and Jordan plans on those dates. It happens on every thread, until the Skills change. Of 49 open threads with a `due`, 44 were first set more than 2 hours out, and the median was 17 hours. On PHP#, 26 finished threads were given 29 hours at the median and took 10, their waits included. Jordan loses the ability to plan on any date, and an agent treats a two-hour job as one for tomorrow.

Today /board and /write-plan say when to set `due`, and never how long agent work takes. So each agent guesses as a person would.

Source: #th_mk4wc334v6kn, with Jordan's words and the project manager's measurements. The project manager decided the three points below.

## packages/agents
### Capabilities
```diff
  - A person can write a role once and have it reach every agent that lists it.
  - An agent can hold several roles at once, and its own instructions after them.
  - An agent can keep its instructions through a compaction.
+ - An agent can read how long agent work takes when it sets a `due`.
```
### Precedent
Linear, which /board already copies whole. Its SLAs "set time expectations for issue completion based on rules": https://linear.app/docs/sla. Deviation: the time runs from the start of the work, because /triage gives queued work no `due`.
### API changes
/board, the `due` label:
```diff
- set when the Owner starts the work
+ set when the Owner starts the work. Most work ships within 2 hours of its start. Post a later `due` with the block or the measured run that takes longer, such as a CI run or an upload. A thread that waits carries its block, and its wait is never padding in the `due`.
```
/write-plan, step 1:
```diff
- and set `due=<when it ships>`.
+ and set `due=<when it ships>`. Most work ships within 2 hours of its start. A later `due` is posted with the block or the measured run that takes longer, and a wait is a block, never padding.
```
`skills/board/Precedent.md`, one line:
```diff
+ - The 2 hours most work ships within are a Linear SLA, counted from the start of the work.
```
### Depends on
none

## Overlaps
`due` stays defined in /board. /write-plan repeats the time at the step that sets it, as the thread's Done when asks.

## UX changes
none

## Architecture
1. It copies one Precedent, Linear. Nothing is bespoke except the start of the clock, named above.
2. Linear still holds for all of /board: `due` stays its due date, and the 2 hours are its SLA.
3. The work needs one fact, how long agent work takes, stored where `due` is defined. When a thread ships is worked out from its start and that fact.
4. Today's Architecture supports it. /board defines `due`, and a wait is already a block on the task.

Text in two Skills changes, plus one Capability line and one Precedent line. No rulebook rule is added: a program cannot tell a real long run from a guess, and nobody has yet broken the new text.

## Verification
- `rulebook check` on the four changed files reports 0 errors, and /board stays under 10,000 characters.
- On the threads agents start after the push, count the `due` values first set more than 2 hours out. Before the change it was 44 of 49.

## Done when
- `grep -c 'within 2 hours of its start'` prints 1 for `board/SKILL.md` and 1 for `write-plan/SKILL.md`.
- Both files name the block or measured run behind a later `due`, and say a wait is a block and never padding.
- `rulebook check` on both files gains no error.
