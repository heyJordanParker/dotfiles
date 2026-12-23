# A blocked thread has no due

## Problem
All 3 late threads on the Board wait on Jordan: #th_renhq2b7ivcq, #th_6zsttuuik6kv, and #th_t2pzmc4hizny. #th_sqr5owh4xjuw showed late while it waited on another thread. Each Owner had finished its part, and the `due` stayed. The Board counts them as late, so a thread that is late for a real reason is harder to see.

Source: finding 9 of the 4-hour retro, #th_osws74wktu3h-3zba, filed as #th_axhyxie3mvqs. The project manager decided the change as the owner of the flow.

Cause: /board calls the `due` the time the whole thread is verified, and says when to set it. Nothing says what happens to it while something the Owner can not move holds the thread.

## packages/agents
### Capabilities
none
### Precedent
Linear, which /board copies: an issue's due date is optional, and removing it takes the issue off the overdue list. Deviation: none.
### API changes
One sentence at the end of the line that says what a `due` is:
```diff title="skills/board/SKILL.md"
- set when the Owner starts the work. Most work takes under 2 hours.
+ set when the Owner starts the work. Most work takes under 2 hours. Take it off while Jordan or another thread blocks it.
```
### Depends on
none. `cmod board label <thread id> --unset due` takes a due off today.

## Overlaps
- **"Move `due`, and post why in the same turn"** covers work that takes longer. This covers work that waits.
- **Setting it again** is in the same line already: the Owner sets a due when it starts the work.

## UX changes
none

## Architecture
1. It copies Linear alone, as /board does.
2. The Module's Precedent still holds.
3. From first principles, a due is a promise, and an Owner can not promise when someone else is done.
4. Today's Architecture supports that: the label is already optional.

A wait on a CI run keeps its due, because no thread and no person holds it.

### Rejected
- The Board takes the due off by itself. It is a change to cmod for one label of ours.
- The sentence in the section on blocking a thread on Jordan, in revision 1. An Owner that waits on another thread never reads it there.

## Verification
- `rulebook check` shows no new error in any project with a Board channel.
- The /board Skill stays under 10,000 characters.

## Done when
- `grep -c 'Take it off while Jordan or another thread blocks it' packages/agents/skills/board/SKILL.md` prints 1.
- `wc -m < packages/agents/skills/board/SKILL.md` prints under 10000.

## Revisions
1. First version.
2. It covers a wait on another thread too, as the project manager widened it.
