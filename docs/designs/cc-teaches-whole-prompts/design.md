# /cc teaches a Prompt its reader can follow

## Problem
Agents write our shared Prompts in lines that other agents cannot follow (#th_6d2qg3adyoy7). Every agent loads those Prompts on every task, so each broken line comes back as half-done work and hard-to-read replies.

> Opus 5.6 seems to be extremely bad so far. Find the latest /claude-api prompting guidelines & run /doctor prompt-audit
>
> also check if /mattpocock-skills:writing-for-agents has anything useful for our /cc skill
>
> I want our cc skill udpated obviously but I generally want to stop the communication & processes be so half-assed all the time
> <cite>Jordan, 12-23</cite>

An audit read /cc against the Claude guides for Opus 5.6, 5.5, and 5, the Skills he named, vstack, and the ten newest Prompt commits. It found three causes:

1. **A full Prompt is trimmed word by word until the length check passes.** 57 of the 96 versions of /board since #time:2026-12-15T00:00Z hold 9,900 of the 10,000 characters or more. Its line "Delete one you no longer need." no longer says one what. /cc says nothing about a full Prompt, and /remember says to reword lines shorter.
2. **The story of a correction is written into the Prompt.** /write-design says "The size of a UX change and its part in a bug fix excuse nothing." That answers one agent, and no later reader has met it.
3. **/cc is not run.** The dotfiles agent last loaded it with the Skill tool on #time:2026-11-25T15:29Z. None of the ten newest Prompt commits shows step 7 or step 8. Step 8 orders a trial run, and /remember forbids one on his word.

This design covers /cc and the lines that lead to it. Its last sentence, on replies and processes, is the Proposal for the other shared Prompts, which this thread brings him next.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ An agent can follow a Prompt without knowing the correction behind it.
```
### Precedent
Anthropic's own guide to writing Skills and prompts, which /cc copies today. Deviation: it builds evaluations first. Jordan ruled trial runs out, so /remember's step 5 judges a Prompt by his next corrections and by its commit.
### API changes
The full text is drafted: [cc/SKILL.md](/tmp/pm-prompting/out/cc/SKILL.md), [building-skills.md](/tmp/pm-prompting/out/cc/references/building-skills.md), [prompt-audit/SKILL.md](/tmp/pm-prompting/out/cc/prompt-audit/SKILL.md), [remember/SKILL.md](/tmp/pm-prompting/out/cc/remember/SKILL.md), and [agents/CLAUDE.md](/tmp/pm-prompting/out/cc/agents/CLAUDE.md). Section 6 of the [audit](/tmp/pm-prompting/out/cc.md) says where the meaning of each current line went.

The parts of /cc that change what an agent does:
```diff title="skills/cc/SKILL.md, steps 1 and 2"
+ ### Give the line the scope his correction had
+ ### Read the whole Prompt, and keep all lines on one subject together
+ IF the Prompt has no room for the change under its limit of 10,000 characters:
+ ### Restructure the Prompt before you add the line
+ ... Join the lines on one subject, reword them more efficiently, and say each meaning once.
+ Then move a Process that only some runs reach into a Reference. Every sentence keeps its
+ subject, its verb, and its reason ...
```
```diff title="skills/cc/SKILL.md, step 3"
- Two Prompts that rule on one point: keep the newer and delete the other.
+ When two Prompts rule on one point, merge both meanings into the owner, and let the other
+ Prompt name the owner. Where they disagree, the newer correction holds.
```
```diff title="skills/cc/SKILL.md, steps 5 and 6"
+ ### Write for an Agent that saw none of the work behind the line
+ ### Give each Rule its reason in one clause
+ ### State both sides of a Rule that sets a limit
- An Example or a Never is a labeled line under its Rule.
+ An Example or a Never is a labeled line under its Rule, written only when step 6 asks for it.
+ - A choice that differs from case to case: what to weigh, never a list of the cases seen so far.
```
```diff title="skills/cc/SKILL.md, steps 7 and 8"
- ## 7. Audit the changed Prompts with /prompt-audit
+ ## 7. Read the whole changed file as the Agent that loads it
+ IF the Prompt is new or redesigned:
+ ### Audit it with /prompt-audit
- ## 8. Run the changed Prompts in a fresh claude-opus-5-6 session, and a claude-sonnet-5-6 one ...
+ ## 8. Judge it by how its output is observed, as /remember's step 5 says
```
```diff title="skills/remember/SKILL.md, step 4"
- ### Update it, and keep every meaning
+ ### Update it with /cc, and keep every meaning
- ... Make room by rewording lines shorter, restructuring them into a list, and cutting symbols and Fluff.
+ ... Make room as /cc's step 2 says, and keep every sentence whole.
```
```diff title="skills/prompt-audit/SKILL.md"
+ ## 3. Give each finding the correction its line came from
+ ... When nothing will hold its meaning, the finding is a rewrite and never a removal.
```
```diff title="packages/agents/CLAUDE.md"
- - The `/cc` Skill is the Process for writing Prompts.
+ - Every change to a Prompt here runs through the `/cc` Skill, loaded with the Skill tool, whichever tool makes the edit.
```
### Depends on
/claude-api for the audit guide, and /rulebook:write-rule, as today

## packages/claude
### Capabilities
none
### Precedent
the same
### API changes
The full text is drafted: [prompt-writing.md](/tmp/pm-prompting/out/cc/prompt-writing.md).
```diff title="rules/prompt-writing.md"
+   - "**/roles/*.md"
+ Run /cc before the first edit, because its first step decides whether the line is written at all.
- Prompt text follows every Rule in communication.md, short direct sentences first.
+ communication.md's Rules on sentences and names hold for Prompt text, short direct sentences
+ first. Its Rules on what a reply holds do not ...
```
### Depends on
/cc, as today

## Overlaps
- How to make room in a full Prompt stands in /remember and would stand in /cc. /cc owns it, and /remember names it.
- How a changed Prompt is judged stands in both, and they disagree. /remember owns it, and /cc names it.
- #th_yz6yd3q6pbk2 changes other lines of /remember: its description and its step 6. Whichever is pushed second rebases on the first.

## UX changes
none

## Architecture
1. It copies one Precedent, Anthropic's guide, with the one deviation named above.
2. The Precedent holds for all of /cc once this ships.
3. From first principles, a Prompt needs one owner for each meaning, a reader who can follow each line alone, and a writer who opens /cc. The first two are now steps, and the third is one line in the two Prompts a writer meets first.
4. Today's structure supports it. No file is added, and no check is added.
5. Each question has one place to go: /cc for how to write a line, /remember for whether to write it and how to judge it.

Today step 7 asks for a 331-line guide on a one-line edit, and step 8 for two new sessions. Both are skipped. The new step 7 is one reread of one file, and the long audit runs only on a new or redesigned Prompt.

## Verification
- `rulebook check` on the six files reports 0 errors, and no project with a Board channel gains one.
- Each meaning of the old /cc is found in the new text, by section 6 of the audit.
- The next ten Prompt commits are read against the steps, as the audit read the last ten. When the Skill is still not loaded, that is a repeat, and /remember's step 3 then moves it to a rulebook rule.

## Done when
- The new /cc is on `master`, and `cmod sessions` shows the next Prompt change loading it with the Skill tool.
- No line the next ten Prompt commits write loses its subject or answers an agent its reader never met.

## Revisions
1. The first design.
