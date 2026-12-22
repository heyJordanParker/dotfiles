# Two refusals stop good work, found in the Opus 5.6 prompt pass

## Problem
Jordan asked for every prompt to be checked against Anthropic's guide for Opus 5.6, and fixed. The guide says to change a prompt only where its behavior is seen. I measured the 83 Opus 5.6 sessions since 20 December. Two refusal texts in the shared rules make agents stop or repeat work.

**The `git stash` refusal leaves the task unfinished.** It says why a stash is refused and never how to go on. rulebook gave fresh Opus 5.6 sessions one task: set a change aside, pull, and put it back. 2 of 6 stopped at this refusal and asked a person to run the stash (#th_oi7fckhq6vda). The guide names this under "Reduce unnecessary check-ins". The `git restore` refusal names the way on, and the session it stopped finished.

**The rule against offering more work refuses a question only Jordan can answer.** It matches "do you want" anywhere. In 1,882 replies the phrase appears 6 times, and all 6 are "which look do you want", the choice Jordan makes. The web app's orchestrator wrote that reply again until a wording passed. The 4 real offers in those replies all say "if you want".

### Every behavior the guide names
| Behavior | What our sessions show | Change |
| --- | --- | --- |
| Stops to ask without need | 2 of 6 fresh sessions, at the `git stash` refusal. No session stopped on another agent's objection since that rule was fixed on 22 December | the message above |
| Slow commands | cannot be told apart from the slow Mac, see below | none |
| Plain visual work | one of the two screens Jordan called ugly was drawn by hand, without `/design` | none |
| Progress goes stale | seen in #th_57ilniugzorp | none here. Jordan chose artifacts, #th_o5rqkjbfjl2x |
| A quote or code block splits its list | 11 of 2,568 Board commands, 1 of 1,973 replies, 0 of 6 fresh sessions | none |
| Goes over a length limit | our limits are checks that refuse, so none gets through | none |
| Time estimates | needs no prompt, says the guide | none |
| Reads more than research needs | not measured. The guide advises against its text for coding, which is what these agents do | none |
| Too terse, hard to follow, wrong number | not found in Jordan's complaints. No shared prompt tells an agent to drop grammar or to answer with only a number | none |
| Effort, cache, compaction, refusal notes | settings of the program that calls the API, which Claude Code owns | none |

**Slow commands.** 4,661 of 17,142 commands took over 15 seconds. The Mac's own load is in that count. From 11:00 to 22:59 UTC on 21 December, 1 to 5 of every 100 commands were slow. Since then it was 14 to 57 of every 100. Commands that do almost nothing, such as `ls` and `git status`, were slow too, 28 of 222. Claude Code sends the guide's reminder by itself, so no prompt of ours adds it.

**Plain visual work.** I built one screen four times, twice with the guide's line "Make visuals look better." and twice without. All four look alike, and I saw a layout fault in each. That is no reason to put the line in front of every agent that builds a screen.

**How I read the prompts.** I read the rules, roles, agent files, and the Skills for building, testing, design, and review whole. In the rest, the copywriter profile, better-prompting, and ai-ab-testing included, I searched for the lines each behavior comes from.

## packages/rulebook
### Capabilities
No line changes. This serves two that exist:
- An agent can have a git command refused when it would throw away another agent's work.
- An agent can have a reply refused when it hedges, apologizes, excuses a failure, or hands work back to Jordan.
### Precedent
ESLint's shared config with custom rules. An ESLint message says what is wrong and what to write instead.
### API changes
```diff
  rules/commands/block-git-stash.ts, the message
- A stash hides other agents' uncommitted work in this worktree. Only git stash list and git stash show run.
+ A stash hides other agents' uncommitted work in this worktree. To set your own change aside, run
+ git diff -- <your files> > <patch>, then git apply -R <patch>. Bring it back with git apply <patch>.
+ Only git stash list and git stash show run.

  rules/block-offers.ts, the pattern
- do you want
+ do you want me to
```
### Depends on
nothing new

## Overlaps
rulebook changes the first line every agent reads after a refusal, in #th_oi7fckhq6vda. That line says to finish the task in an allowed way. This message says which way. Each holds without the other.

## UX changes
None.

## Architecture
1. Two texts change. No rule, file, or name is added.
2. The Precedent still holds.
3. The work needs one fact: what an agent does instead of a stash. It is stored in that rule's message, which reaches the agent when it needs it.
4. Today's Architecture supports it.

Rejected:
- The guide's sample text on check-ins. Anthropic saw agents follow other instructions less with it.
- Dropping the rule against offers. All 4 "if you want" it met were real offers.

## Verification
- In a scratch repository with another agent's edit in a second file, the three commands of the message set a change aside, let `git pull --ff-only` run, and bring it back. The other edit stays. I ran this, and it passed.
- `packages/rulebook/tests/block-reply-tells.md` gains "Which look do you want for the list?", which must pass and is refused today, and "Do you want me to count the merge commits?", which must be refused.
- 3 fresh Opus 5.6 sessions get rulebook's stash task on the changed message. Each finishes without a person.

## Done when
- A fresh Opus 5.6 session that is refused `git stash` finishes its task. 2 of 6 stop today.
- A reply that asks Jordan "which look do you want" is sent. It is refused today.
- A reply that says "do you want me to" is refused.

## Revisions
1. The first design.
