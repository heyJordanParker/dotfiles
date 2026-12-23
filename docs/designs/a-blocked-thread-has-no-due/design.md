# A blocked thread has no due

## Problem
All 3 late threads on the Board wait on Jordan: #th_renhq2b7ivcq, #th_6zsttuuik6kv, and #th_t2pzmc4hizny. #th_sqr5owh4xjuw showed late while it waited on another thread. Each Owner had finished its part, and the `due` stayed. The Board counts them as late, so a thread that is late for a real reason is harder to see.

Source: finding 9 of the 4-hour retro, #th_osws74wktu3h-3zba, filed as #th_axhyxie3mvqs. The project manager decided the change as the owner of the flow.

Cause: /board calls the `due` the time the whole thread is verified, and says when to set it. It does not say what happens to it while something the Owner can not move holds the thread. /write-design does, and says to post a later `due` with the block. All 3 late threads waited at review, where their Owners had just come out of /write-design.

## packages/agents
### Capabilities
none
### Precedent
Linear, which /board copies: an issue's due date is optional, and removing it takes the issue off the overdue list. Deviation: none.
### API changes
One sentence at the end of /board's line that says what a `due` is:
```diff title="skills/board/SKILL.md"
- set when the Owner starts the work. Most work takes under 2 hours.
+ set when the Owner starts the work. Most work takes under 2 hours. Take it off while Jordan or another thread blocks it.
```
/write-design stops asking for a later `due` with a block:
```diff title="skills/write-design/SKILL.md"
- A later `due` is posted with the block or the measured run that takes longer, and a wait is a block, never padding.
+ A later `due` is posted with the measured run that takes longer, and a wait is a block, never padding.
```
### Depends on
/kanban-meeting, which the project manager owns in `parkerlabs`. Its step 2 has two lines that must agree, and the project manager changes them:
- "a started thread with no `due`" flags a blocked thread that did the right thing. It has to leave out blocked threads.
- "a `due` over 2 hours from the thread's start with no post naming the block or the run that takes longer" has to name only the run.

/risk-review, also the project manager's, asks the Owner of a thread that blocks 2 others for its `due`. When that thread is itself blocked, it has none, so the question goes to the thread that blocks it.

`cmod board label <thread id> --unset due` takes a due off today.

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
- `grep -c 'posted with the block' packages/agents/skills/write-design/SKILL.md` prints 0.
- /kanban-meeting on `parkerlabs`'s development branch flags no blocked thread for having no `due`.
- `grep -c 'Take it off while Jordan or another thread blocks it' packages/agents/skills/board/SKILL.md` prints 1.
- `wc -m < packages/agents/skills/board/SKILL.md` prints under 10000.

## Revisions
1. First version.
2. It covers a wait on another thread too, as the project manager widened it.
3. /write-design and /kanban-meeting said the opposite. Both now agree with /board.
