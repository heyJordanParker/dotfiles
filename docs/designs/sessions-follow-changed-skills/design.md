# A running session follows a Skill after it changes

## Problem
An orchestrator's session runs for days. It follows each Skill as the text was when the session loaded it, so a change to a shared Skill does not reach it. Jordan then reads posts written by old steps: copium asked him with the old block command 2.5 hours after /board replaced it, and he got one question in two posts (#th_bmezrsjpshqe-38b6pj).

I counted it on 12-22 at #time:2026-12-22T17:56Z. Of the 25 running sessions that had used a Skill, 20 followed at least one that had changed since. /triage was old in 9 of them, and /board in 8.

It also hides whether a change to a Skill works. /board asks agents to answer under the post they answer. The share that did went from 39% to 41% (#th_hvr75z44z7ca), and the sessions still on the old /board are in that count.

Using the Skill again does not help. I had a session use a Skill, change its file, and use it again. Claude Code answered "Skill /fruitword is already loaded above; instructions unchanged", and the session kept the old word.

## packages/agents
### Capabilities
```diff
+ - An agent can follow the newest text of a Skill it already uses, soon after that Skill changes.
```
### Precedent
Claude Code's own notice for a file: when a file the agent read changes on disk, Claude Code tells it so before its next step. It does this for files opened with Read, and not for a Skill. Deviation: the notice carries the changed lines, and the order names the file to read, because the Hook does not have the old text.
### API changes
none. The `reload_stale_skills` Hook will give one more order, beside the two it gives today:
```diff
  after a compaction:           Use /a, /b now to load them again
  past the Skill's own distance: Use /a now, before anything else
+ after the Skill's file changed: Read <its SKILL.md> now. It changed since you loaded it, and the new text governs.
```
### Depends on
nothing new

## Overlaps
None. cmod can reload a session's Skills with `cmod sessions reload`, but the conversation keeps the old text, and the agent is not told.

## UX changes
None.

## Architecture
1. The Hook already owns the question "which Skills has this session run past", so the new order goes there. No file, event, or setting is added.
2. The Precedent holds for this order alone, and the Hook's other two do not change.
3. The work needs two facts: when the session last took the Skill in, and when its file last changed. The transcript holds the first, as the time on the record of the last use, order, or read. The file system holds the second.
4. Today's Architecture supports it.

The order says to read the file, not to use the Skill, because a second use gives no text. Reading it or being ordered to counts as taking it in, so each change is ordered once.

A Skill the session has not used is never named. A Subagent gets no order, as today.

Rejected: putting the new text in the order itself. Claude Code cuts a Hook's text at 10,000 characters, and /board is about that long.

## Verification
`uvx pytest tests/hooks/test_reload_stale_skills.py`, with these cases added:
- a Skill used, then its file changed: ordered, by its file's path
- the same after that order, or after the agent read the file: nothing
- a file changed again after the order: ordered again
- a Skill used after its file last changed: nothing
- a changed Skill the session never used: nothing

One live session with the Hook: it uses a scratch Skill, the file's word changes, and it answers with the new word at its next step without being told.

## Done when
- The live session above answers with the new word. It answers with the old one today.
- The count of running sessions on an old Skill, taken again a day after the push, is near 0 of those that ran a turn since. It is 20 of 25 today.

## Revisions
1. The first design.
