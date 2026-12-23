# /cc teaches a Prompt its reader can follow

## Problem
Agents write our shared Prompts in lines that other agents cannot follow (#th_6d2qg3adyoy7). Every agent loads those Prompts on every task, so each broken line comes back as half-done work and hard-to-read replies.

> Opus 5.6 seems to be extremely bad so far. Find the latest /claude-api prompting guidelines & run /doctor prompt-audit
>
> also check if /mattpocock-skills:writing-for-agents has anything useful for our /cc skill
>
> I want our cc skill udpated obviously but I generally want to stop the communication & processes be so half-assed all the time
> <cite>Jordan, 12-23</cite>

> be VERY f*cking careful of overprompting
> be very fucking careful of doing random shit & NOT thinking about WHO and WHEN do they get our prompts
> <cite>Jordan, 12-23, #th_renhq2b7ivcq-4bm8</cite>

An audit read /cc against the Claude guides for Opus 5.6, 5.5, and 5, the Skills he named, and the ten newest Prompt commits. It found three causes:

1. **A full Prompt is trimmed word by word until the length check passes.** 57 of the 96 versions of /board since #time:2026-12-15T00:00Z hold 9,900 of the 10,000 characters or more. Its line "Delete one you no longer need." no longer says one what. /cc says nothing about a full Prompt.
2. **The story of a correction is written into the Prompt.** /capabilities says "It also covers a session whose computer is off, because they move it either way." That answers one design, and no later reader has seen it.
3. **/cc is not run.** The dotfiles agent writes most shared Prompts and last opened /cc on #time:2026-12-19T21:11Z. None of the ten newest Prompt commits shows step 7 or step 8. Step 8 orders a trial run, and /remember forbids one on his word.

This design covers /cc and the lines that lead to it. His last sentence, on replies and processes, is the Proposal for the other shared Prompts, which this thread brings him next.

## packages/agents
The full text is on this branch, as the real files: /cc with its `building-skills.md` and a new Precedent file, /prompt-audit, and /remember. The verdict is on that text.

### Capabilities
```diff title="packages/agents/Capabilities.md"
+ An agent can follow a Prompt without knowing the correction behind it.
```
### Precedent
Anthropic's guide to writing Skills, copied whole. The new `Precedent.md` holds its four deviations. The outsider's read and the split by what only some runs reach are the guide's own, so nothing is taken from a second system.
### API changes
/cc grows from 6,247 to 8,159 characters, about 480 tokens, paid only by an agent that opens it to change a Prompt. Each addition answers a failure somebody hit:

| Added to /cc | The failure |
| --- | --- |
| Step 2: a full Prompt is reworded and restructured around its meanings | Cause 1. Jarvis also cut four of Jordan's corrections this way (#th_krs3otj6nkkz) |
| Step 2: read the whole Prompt, and put the line beside the others on its subject | /board says to tag Jordan "only" for an answer, and later says to tag him for a question |
| Step 4: name who gets the line, and when | His words above, and a rule for loops that now stops every data change in every project (`/critical-path`) |
| Step 5: write for an Agent that saw none of the work | Cause 2 |
| Step 7: reread the changed lines as that Agent | It replaces a 331-line guide on a one-line edit, skipped ten times out of ten |

Step 1 shows how to find what a line corrects by that line alone:
```diff title="skills/cc/SKILL.md, step 1"
- ### Work out what each line corrects before you change it
+ ### Work out what each line you change corrects
+ ... `git log -L <line>,<line>:<file>` shows the history of that line alone.
```
The history of all of /board is 430,000 characters. That of two of its lines is 33,000 and 6,000.

Three lines change direction:
```diff title="skills/cc/SKILL.md, steps 3, 5, and 8"
- Two Prompts that rule on one point: keep the newer and delete the other.
+ When two Prompts rule on one point, the Prompt that owns it takes the meaning of both ...
- An Example or a Never is a labeled line under its Rule.
+ An Example or a Never is a labeled line under its Rule, written only when step 6 asks for it.
- ## 8. Run the changed Prompts in a fresh claude-opus-5-6 session ...
+ ## 8. Judge it by how its output is observed, as /remember's step 5 says
```
Two Skills follow it:
```diff title="skills/remember/SKILL.md, step 4, and skills/prompt-audit/SKILL.md"
- ### Update it, and keep every meaning
+ ### Update it with /cc, and keep every meaning
- ... Make room by rewording lines shorter, restructuring them into a list, and cutting symbols ...
+ ... Make room as /cc's step 2 says: reword more efficiently, restructure, and cut symbols and Fluff.
+ ## 3. Name what holds the meaning of each line a finding removes
```
/remember's Never on deleting a duplicate stays as he approved it, and /cc's step no longer says to look for one.
### Depends on
/claude-api for the audit guide, /remember, and /rulebook:write-rule, as today

## packages/claude
### Capabilities
none
### Precedent
none yet, because the change is open
### API changes
**How an agent comes to open /cc is open.** A better /cc changes nothing while the agent that writes the shared Prompts does not open it.

What the loads show, read from that agent's session:
- It opened /critical-path 10 times since the morning of 12-22, each time by itself, right before a push or a build. collaboration.md orders it at that moment.
- The same order, in the same place, got 0 loads over about 35 push commands from 12-17 to 12-21.
- The line that names /cc gives no moment. It says /cc "is the Process for writing Prompts", a fact.

So a reworded line is not enough, and revision 1 was wrong to rest on one. Agents skip /debug in the same way, and #th_ewb6uya6ikmx is at design to find why. One cause gets one answer, so this part comes from there.
### Depends on
#th_ewb6uya6ikmx

## Overlaps
- How to make room in a full Prompt stands in /remember and would stand in /cc. /cc owns it, and /remember names it.
- How a changed Prompt is judged stands in both, and they disagree. /remember owns it, and /cc names it.
- Why agents do not open a Skill belongs to #th_ewb6uya6ikmx.
- #th_yz6yd3q6pbk2 changes other lines of /remember: its description and its step 6. Whichever is pushed second rebases on the first.

## UX changes
none

## Architecture
1. It copies one Precedent, Anthropic's guide.
2. The Precedent holds for all of /cc once this ships, with the four deviations its file names.
3. From first principles, a Prompt needs one owner for each meaning, a reader who can follow each line alone, and a writer who opens /cc. The first two are now steps. The third is open above.
4. Today's structure supports the first two. One file is added, the Precedent.
5. Each question has one place to go: /cc for how to write a line, /remember for whether to write it and how to judge it.

## Verification
- `rulebook check` on the five files reports 0 errors, and no project with a Board channel gains one.
- The branch's diff of `skills/cc/SKILL.md` shows each line that left, with the line that holds its meaning beside it.
- The next ten Prompt commits are read against the steps, as the audit read the last ten.

## Done when
- The new /cc is on `master`.
- `cmod sessions` shows the next Prompt changes made with /cc open.
- No line the next ten Prompt commits write loses its subject or answers an agent its reader never met.

## Revisions
1. The first design.
2. The text is on the branch, each addition names its failure, and /cc is about 670 characters shorter than in revision 1. A full Prompt is reworded around its meanings. A line for rare and costly work stays. The Example on UX approval is gone. How an agent comes to open /cc is open.
