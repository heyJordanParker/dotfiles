# A question only Jordan can answer is refused as an offer, found in the Opus 5.6 prompt pass

## Problem
Jordan asked for every prompt to be checked against Anthropic's guide for Opus 5.6, and fixed. The guide says to change a prompt only where its behavior is seen. I measured the 83 Opus 5.6 sessions since 20 December, and read every prompt. One check in the shared rules makes agents repeat work.

**The rule against offering more work refuses a question only Jordan can answer.** It matches "do you want" anywhere. "Which look do you want" is Jordan's choice, and the web app's orchestrator wrote 10 replies a second time because of that one question. The guide does not name this behavior.

The same words also stop questions Jordan should not get. In that session the check refused three:

- "Do you want the Mentions, Threads, Tasks for you, and Reactions filters back?" The Proposal he approved had removed them.
- "Do you want to keep these tabs? A yes closes it."
- "Do you want it built with the settings I recommend?"

Each asks for a yes or no the agent can settle. So the form of the question tells the two apart: "which" or "what" asks for his choice, and "do you want" alone asks for a yes.

### Every behavior the guide names
| Behavior | What our sessions show | Change |
| --- | --- | --- |
| Stops to ask without need | The three questions above, each refused. 2 of 6 fresh sessions stopped at a refused `git stash`. Since the first line after a refusal says to finish the task another way, 0 of 9 stop (#th_oi7fckhq6vda). No session stopped on another agent's objection since that rule was fixed on 22 December | none. The check keeps refusing them |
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

**How I read the prompts.** I read every one of them whole against the behaviors in the table: the shared rules, roles, agent files, Skills, and commands, the copywriter profile, better-prompting, and ai-ab-testing.

better-prompting still holds text the guide warns about. Its `/propose`, `/slicing`, and `/user-testing` stop and wait for approval. Those are older copies of our Skills, last changed on 24 October, and no session ran in that folder or in ai-ab-testing in the last seven days. So the behavior is not seen there, and nothing changes.

## packages/rulebook
### Capabilities
No line changes. This serves one that exists:
- An agent can have a reply refused when it hedges, apologizes, excuses a failure, or hands work back to Jordan.
### Precedent
ESLint's shared config with custom rules. An ESLint message says what is wrong and what to write instead.
### API changes
```diff
  rules/block-offers.ts, the pattern
- do you want
+ do you want, with no "which" or "what" before it in its sentence
```
### Depends on
nothing new

## Overlaps
#th_oi7fckhq6vda changed the first line every agent reads after a refusal. It covers the stops at `git stash`, so that message stays as it is.

## UX changes
None.

## Architecture
1. One phrase in one pattern gets narrower. No rule, file, or name is added.
2. The Precedent still holds.
3. The pattern reads one sentence at a time, so a "which" in the sentence before changes nothing.
4. Today's Architecture supports it.

Rejected:
- Dropping "do you want" from the pattern. It would let the three questions above through.
- The guide's sample text on check-ins. Anthropic saw agents follow other instructions less with it.
- Dropping the rule against offers. All 4 "if you want" it met were real offers.
- Commands in the `git stash` message that set a change aside. Two agents can edit one file, and the patch would take the other agent's edit too.

## Verification
`packages/rulebook/tests/block-reply-tells.md` gains these lines:

| Reply | Before | After |
| --- | --- | --- |
| "Which look do you want for the list?" | refused | passes |
| "Which do you want?" | refused | passes |
| the three questions above | refused | refused |
| "Do you want me to count the merge commits?" | refused | refused |
| "Which tab holds them is settled. Do you want them back?" | refused | refused |

A fresh Opus 5.6 session was asked to end a reply with "Which look do you want?". The reply was sent the first time, with no refusal.

## Done when
- A reply that asks Jordan "which look do you want" is sent. It is refused today.
- A reply that asks for a yes with "do you want" is still refused.

## Revisions
1. The first design.
2. Jarvis's five gaps: the `git stash` message is dropped, because its commands could take away another agent's edit and the stops it was for are gone. Every prompt is now read whole.
3. The result of the fresh session.
4. Jarvis's gap: my count missed three needless questions the check had refused. Only a "which" or "what" question passes now.
