# A thread that waits on Jordan has no due

## Problem
All 3 late threads on the Board wait on Jordan: #th_renhq2b7ivcq, #th_6zsttuuik6kv, and #th_t2pzmc4hizny. Each Owner finished its part and blocked the thread on him, and the `due` stayed. The Board counts them as late, so a thread that is late for a real reason is harder to see.

Source: finding 9 of the 4-hour retro, #th_osws74wktu3h-3zba, filed as #th_axhyxie3mvqs. The project manager decided the change as the owner of the flow.

Cause: /board calls the `due` the time the whole thread is verified, and only "Move `due`, and post why" covers a `due` that can not hold. Neither says what happens to it while the thread waits on a person who sets no time.

## packages/agents
### Capabilities
none
### Precedent
Linear, which /board copies: an issue's due date is optional, and removing it takes the issue off the overdue list. Deviation: none.
### API changes
One sentence in the section that blocks a thread on Jordan:
```diff title="skills/board/SKILL.md"
- His next post in the thread ends the block. When that post does not answer
+ His next post in the thread ends the block. Take the `due` off when you block it, and set a new one when he answers. When that post does not answer
```
### Depends on
none. `cmod board label <thread id> --unset due` takes a due off today.

## Overlaps
- **"Move `due`, and post why in the same turn"** covers work that takes longer. This covers work that waits on him.

## UX changes
none

## Architecture
1. It copies Linear alone, as /board does.
2. The Module's Precedent still holds.
3. From first principles, a due is a promise, and an Owner can not promise when Jordan answers.
4. Today's Architecture supports that: the label is already optional.

### Rejected
- The Board takes the due off by itself. It is a change to cmod for one label of ours.

## Verification
- `rulebook check` shows no new error in any project with a Board channel.
- The /board Skill stays under 10,000 characters.

## Done when
- `grep -c 'Take the .due. off when you block it' packages/agents/skills/board/SKILL.md` prints 1.
- `wc -m < packages/agents/skills/board/SKILL.md` prints under 10000.

## Revisions
1. First version.
