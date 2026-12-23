# A claimed thread moves again within 15 minutes after its agent stops

## Problem
An agent ends its turn with steps left on a thread it claimed, and the thread stands still until somebody posts in it. Five agents did this on 2026-12-23, and their threads stood still for up to 38 minutes. The last two were Dent's builders, on #th_vimscslut63b for 20 minutes and #th_rmypqlkwhymm for 30 (#th_gd6lbzshl236-4ux7pj).

Source: #th_gd6lbzshl236, and the project manager's reopening in #th_gd6lbzshl236-4brupj.

Cause: the Board renewed a claim for as long as its session was open, also when the session did nothing. So the claim never ran out, the thread read as worked on, and nothing told its agent. Every session that stopped had loaded a rule against stopping, so more words change nothing.

cmod removed that cause in [a thread whose agent stopped working reaches it again](https://github.com/heyJordanParker/cmod/commit/73e6503e253993eedaeeff82c8a9d393d81c408c), #th_r6v32mydvxnl. A claim now renews only while its session is in a turn, waits at a question, or has a background command or Subagent running. When it runs out on a task nothing blocks, the Board starts a turn of the assignee, or of the claimer when nobody is assigned. It ships with #th_p4gab2ft5ume.

Our Prompts still hold two things from before it:
- **`/board` claims every thread for one hour.** The claim runs out only when its lease ends, so a stopped agent would be woken after up to an hour. The Board's own default is 15 minutes.
- **`collaboration.md` has an agent set its own timer when Jordan types a question.** One such timer never ran (#th_gd6lbzshl236-4brupj). Jordan approved that the Board wakes every agent, with no timer of an agent's own (#th_dgxjfqzcznvo-4r2ipj, Decision 0012).

## packages/claude
### Capabilities
none
### Precedent
A job queue's lease, as cmod's Board copies it: the queue hands a job back when its worker stops working on it. Deviation: none.
### API changes
```diff title="rules/collaboration.md"
- When Jordan types a question in this session, first set `Go on with <thread id>.` with CronCreate, once, two minutes from now, then end the turn with his answer. It starts your next turn.
+ When Jordan types a question in this session, end the turn with his answer. The claim you hold runs out within 15 minutes, and the Board then starts your next turn.
+ Never: a timer or a loop of your own.
```
### Depends on
cmod's Board, for the wake when a claim runs out.

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
```diff title="skills/board/SKILL.md"
- `cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h`. A claim renews itself while your session runs. When you stop, `cmod board tasks release <thread id>`, and label it `todo`.
+ `cmod board label <thread id> stage=build && cmod board tasks claim <thread id>`. A claim renews itself while you are in a turn, wait at a question, or have a background command or Subagent running. Otherwise it runs out within 15 minutes, and the Board starts a turn of the thread's assignee. When you stop for good, `cmod board tasks release <thread id>`, and label it `todo`.
```
### Depends on
cmod's Board, for the default lease of 15 minutes.

## packages/rulebook
### Capabilities
none
### Precedent
the same
### API changes
The fix each of these two rules prints loses `--lease 1h`, so it names the same command as /board:
- `require-started-stages-on-claims`
- `limit-board-dues-to-started-threads`

What they refuse stays the same.
### Depends on
packages/agents, for the claim command.

## Overlaps
none. cmod owns when a claim renews and who hears it run out. /board owns the command, and `collaboration.md` owns when a turn ends.

## UX changes
none

## Architecture
1. It copies the job queue's lease alone.
2. Each Module's Precedent still holds.
3. From first principles, the system that knows an agent stopped is the one that wakes it. That is the Board.
4. cmod 33.21.0 does not hold the wake yet, so this is pushed only after #th_p4gab2ft5ume is released. Pushed before it, a session with a question from Jordan would have neither the timer nor the wake.
5. A stopped thread waits 15 minutes at most, where it waited until somebody posted in it. A working session's claim renews itself every 15 minutes in place of every hour, and that starts no turn.

### Rejected
- Another sentence against stopping. Every session that stopped had one loaded.
- A check that refuses the end of the turn. Jordan turned it down (#th_qqgdnj7eroyq-2oippj).
- A timer on another minute than `:00` and `:30`, as revision 5 had it. Its cause was a guess, and Decision 0012 removes the timer.

## Verification
- cmod's builder ran the wake in real Claude Code with a lease of 30 seconds: the session kept its claim while a background command ran, then the claim ran out, the Board woke it, and it finished the task (#th_r6v32mydvxnl-4ygxpj).
- The wake with our Prompts is read from the first real session that stops after the push. No session is started or made to stop for it.

## Done when
- `cmod --version` on this Mac prints a version that holds the cmod commit above.
- `grep -c CronCreate packages/claude/rules/collaboration.md` prints 0. It prints 1 today.
- `grep -c 'lease 1h' packages/agents/skills/board/SKILL.md` prints 0. It prints 1 today.
- `grep -l 'lease 1h' packages/rulebook/rules/commands/*.ts` prints nothing. It prints two files today.
- `rulebook check` reports 0 errors on the changed files, and the tests of both rules pass unedited.
- The first real session after the push that ends its turn with a claimed, unblocked thread gets a turn from the Board within 15 minutes, read from that session's own turns.

## Revisions
1. to 4. The inbox rule names every claimed thread as the request. It is on `master`, and it stays.
5. Withdrawn: words beside words that had not held, and a guessed cause for the lost timer.
6. Replanned from the cause, once cmod fixed it: the lease shortens to the Board's default, and the timer goes.
