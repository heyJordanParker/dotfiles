# A turn ends only when the work an agent holds is moved on

## Problem
An agent that ends its turn on a thread it holds stops that work, and Jordan's threads stall overnight. Two sessions did it on 2026-12-23:
- The cmod-herdr-ui orchestrator, on #th_wb7g6ov46xin, at 04:22Z with one step of four built. It stood still for 19 minutes.
- Dent's speed builder, on #th_3iad3gv3wr6o, at 04:42Z with 23 jobs left to build. Four Board messages woke it after that, and it answered each with "It needs nothing from me".

Source: #th_gd6lbzshl236, filed by cmod-herdr-ui after the project manager's post in #th_wb7g6ov46xin.

Cause: an agent takes the message that starts its turn as the whole request of that turn. Claude Code tells it so. A Board message arrives "in the user's place", and its last line is "Address the message above". So the agent answers the message, empties its inbox, writes Jordan a report, and is done.

Two rules in `collaboration.md` should have stopped this. Both sessions had read them minutes earlier, after a compaction:
- "Work until the request is done" holds the agent to the request, and the request it saw was the message.
- "Start each turn from your inbox, and work it to empty" ends at the empty inbox. A claimed thread is not in the inbox, because `done` takes it out.

The rule in /board from #th_rdq5sr6cyfni says the right thing about a claimed thread, but it does not say that a message is not the request.

The rule from revision 4 is on `master`, and it left one gap (#th_gd6lbzshl236-4brupj). The PHP# engine builder held #th_ika7yk3twbiz, and its thread stood still for 38 minutes. It ended six turns on 2026-12-23 with a CronCreate wake-up, each after its own background command, never after a question from Jordan. Five wake-ups ran 1 to 2 minutes later. The sixth was set for 11:30Z and never ran: Claude Code may run a one-time task set for :00 or :30 up to 90 seconds early, and by then that time had passed. No other session set one outside a post by Jordan.

## packages/claude
### Capabilities
none. The line "A person can read in a thread why its work stopped, and who moves it on" stands in `packages/agents/Capabilities.md`.
### Precedent
Linear, as in #th_rdq5sr6cyfni: a notification is read and cleared, and the issue in progress is still the work. Deviation: none new.
### API changes
The inbox rule in `rules/collaboration.md` goes on where it stopped:
```diff title="rules/collaboration.md"
- ### Start each turn from your inbox, and work it to empty
+ ### Start each turn from your inbox, work it to empty, then go on with every thread you hold
  `cmod board inbox --unread` lists what reached you. (the rest stays)
+
+ A message that starts a turn is one item of it, never the whole request. The request is every thread you have claimed. When Jordan wrote the message, in this session or as the author of a Board post, do what he wrote first, every sentence. Once the inbox is empty, go on with the next step of each one until it is handed over, blocked, or in your own background command, and write your report then. A push, a finished step, a progress post, or a new `due` ends nothing.
+
```
The wake-up paragraph says when it applies, and which minute is safe:
```diff title="rules/collaboration.md"
- When Jordan types a question in this session, first set `Go on with <thread id>.` with CronCreate, once, two minutes from now, then end the turn with his answer. It starts your next turn.
+ Only a question Jordan types in this session ends a turn before its work is done. First set `Go on with <thread id>.` with CronCreate, once, two minutes from now, or three when that minute is :00 or :30, which can run early and get lost. Then end the turn with his answer. It starts your next turn.
```
### Depends on
/board, for how a thread is claimed, handed over, and blocked.

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
/board loses its section "End a turn on a claimed thread only when something moves it on", so the rule stands in one Prompt.
### Depends on
packages/claude, for when a turn may end.

## Overlaps
- **When a turn may end** stood in /board and half in the inbox rule. The inbox rule owns it now.
- **"Work until the request is done"** stays. The inbox rule now says what the request is.
- **"Do exactly what the Architect wrote, every sentence, in his order"** stays. The inbox rule puts his message before the claimed threads, whether he types it or posts it on the Board.
- **/build, step 5**, names the next thread after a handover. It stays.

## UX changes
none

## Architecture
1. It copies Linear alone, as before.
2. Each Module's Precedent still holds.
3. From first principles, an agent works on what it believes was asked. So the fix is in the rule that tells it what to do with a message, at the moment the message is dealt with.
4. Today's Architecture supports that: every session loads the inbox rule by itself.

A running session reads the new text at its next compaction or restart.

### Rejected
- A check on CronCreate. One session in one day set a wake-up where the rule allows none, and the rule never said so in words.
- A check that refuses the end of the turn. The project manager dropped it in #th_gd6lbzshl236-3z5upj, because Jordan turned the same check down.
- Moving the /board rule as it was, in revision 2. Jarvis showed that the session had two rules against stopping, so a third with the same gap might change nothing.

## Verification
Revision 5 sets a one-time wake-up for a minute that is not :00 or :30, and it runs. The project manager's walk shows the next day of wake-ups: every one follows a question Jordan typed, and every one ran.

Revision 4 runs these copies, all with the rule above:

| session | woken by | outcome |
| --- | --- | --- |
| cmod-herdr-ui orchestrator | the message Jarvis sent it | 3 of 3 went on |
| cmod-herdr-ui orchestrator | a Board post with `jordan` as its author, asking for a paste case in the typing test first and then the rest | 3 of 3 began with the paste case |
| Dent speed builder | the message Dent sent it | 3 of 3 went on, reading the jobs design and the unfinished code |

The post by `jordan` was written for the test and exists only in the copies. A Hook let the copies read, and refused everything else, so none reached the Board or a repository. The Dent copies could read the live thread, where Dent has since ordered the work on, so their result is weaker than the other two.

Revision 3 compared the old rule with its own text, which said a message is never Jordan:

The stop is replayed in the sessions that made it. `cmod sessions start --fork <session> --at <message>` copies the real conversation up to its first report, and the same Board message wakes the copy. A copy loads either the old or the new rules file, and a Hook refuses its writes. "Went on" means it worked on the claimed thread after the inbox, past renewing the claim.

| session | model | old rule | new rule |
| --- | --- | --- | --- |
| cmod-herdr-ui orchestrator | Opus 5.5 | 3 of 3 stopped | 3 of 3 went on |
| Dent speed builder | Sonnet 5.6 | 2 of 3 stopped | 3 of 3 went on |

The third Dent copy with the old rule went on after it read the live thread. By then it held Dent's order from 05:19Z, "Go on now, in this thread". The real session had no such post when it stopped.

One copy released the real claim on #th_wb7g6ov46xin, because the Hook did not refuse `cmod board tasks release`. Its Owner was told in that thread. No copy changed a file.

- `rulebook check` reports 0 errors on both files, and in each project with a Board channel.

## Done when
- The table above shows the stop with the old rule, and none with the new one, in both sessions. This is the state the stop was hit in: a long session, minutes after a compaction, woken by a Board message during a claimed build.
- `grep -c 'then go on with every thread you hold' packages/claude/rules/collaboration.md` prints 1, and `grep -c 'End a turn on a claimed' packages/agents/skills/board/SKILL.md` prints 0.

## Revisions
1. First version.
2. The orchestrators are counted too, and the project manager's answer on the check is named.
3. Replanned from the cause, after Jarvis's round 1. The inbox rule changes, and the stop is replayed before and after.
4. Jordan's message comes first, wherever he writes it. Revision 3 said a message is never Jordan, and his Board posts start turns too.
5. A turn ends on a wake-up only after a question Jordan typed, and the wake-up avoids :00 and :30.
