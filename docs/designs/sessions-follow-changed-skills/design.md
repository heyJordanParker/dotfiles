# An agent writes on the Board by the current /board

## Problem
Jordan reads posts written by old steps, or by none. copium asked him with the old block command after /board had replaced it, and he got one question in two posts (#th_bmezrsjpshqe-38b6pj). copium had used /board once, on #time:2026-12-16T01:00Z, and has been through ten compactions since.

I counted the Board writes of the 26 running sessions that made any, for the 24 hours before #time:2026-12-22T18:20Z:

| The session's last use of /board | Board writes |
| --- | --- |
| none in its last 3,000 messages | 2,531 |
| before /board last changed | 532 |
| after /board last changed | 125 |
| all | 3,188 |

It also hides whether a change to /board works. /board asks agents to answer under the post they answer, and the share that did went from 39% to 41% (#th_hvr75z44z7ca).

Cause: nothing brings an agent back to /board. An agent uses /triage or /build when that step starts. A Board write is one command in the middle of other work, so agents write it from memory.

A changed Skill that is used again does arrive whole. It did in all 47 such uses I found in the running sessions. So the text is one use away, and only the use is missing.

## packages/rulebook
### Capabilities
```diff
+ - An agent can have a Board write refused until it has used /board as it is now.
```
### Precedent
Claude Code's own Edit: it refuses to change a file the agent has not read, and refuses again when the file changed since that read. Deviation: a use of /board stands for the read.
### API changes
```diff
+ require-current-board-skill, a Board write by a Claude Code session passes when
+   the session used /board since its last compaction, and since /board's SKILL.md last changed
+   or the write names another Board with --board
+   refusal: "This session has not used /board since it last changed." fix: "Use /board, then send it again."
```
A Board write is what `isBoardWrite` in `lib/board.ts` already names: post, reply, edit, schedule, and creating, blocking, or completing a task. Reads, labels, and claims always pass.
### Depends on
nothing new

## Overlaps
None. `reload_stale_skills` still names the Skills a compaction cut, once, right after it. That order did not reach copium, because a Skill leaves it when the agent does not use it again.

## UX changes
None.

## Architecture
1. One new rule in the rulebook, which already refuses Board commands that break /board. No Hook, file, or setting is added.
2. The Precedent holds.
3. The work needs two facts: when the session last used /board, and when the file last changed. The session's transcript holds the first, and the rulebook gives each rule its path. The file system holds the second.
4. Today's Architecture supports it.

The refusal comes only when the agent is about to write, so a session that writes nothing reads nothing. After it, the session is free until /board changes again or a compaction cuts it.

**What it costs.** On those 24 hours it would have refused at most 334 of the 3,188 writes, about 13 a session, plus one after each compaction. Each costs one more use of /board, about 2,500 tokens. /board changed 24 times in that time. On a day with no change, a session pays once per compaction.

**What it saves Jordan.** Every post he reads comes from a session holding the current steps. 125 of 3,188 do today.

The rule reads the transcript from its end and stops at the last compaction. In this session that took 109 ms over 7,838 records. It runs only on a Board write.

Rejected:
- Revision 1's order to read each changed Skill. It interrupted sessions that were not about to write, and it said nothing to a session whose last use was before a compaction.
- The same check for every Skill. Agents do use the others again when their step starts.

## Verification
`zsh packages/rulebook/tests/current-board-skill.sh`, on transcripts the test writes:
- /board never used: refused
- /board used, and the file older than the use: passed
- /board used by the agent, or typed by the person: both passed
- the file changed after the use: refused, and passed after another use
- /board used, then a compaction: refused, and passed after another use
- a read, a label, a claim, and a write with `--board`: passed
- a call with no transcript: passed

One live session: its first Board write is refused, it uses /board, and its second goes through.

## Done when
- copium's next Board write after the push is refused once, and it uses /board before it writes.
- The same count a day after the push shows every Board write after a session's last use of the current /board. It is 125 of 3,188 today.

## Revisions
1. An order to read each Skill that changed.
2. A check on Board writes only. Jarvis showed that a second use does load the new text, that copium's last use was six days old, and that the cost was not weighed.
