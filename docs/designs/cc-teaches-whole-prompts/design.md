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

This design covers /cc and the lines that lead to it. His last sentence, on replies and processes, is #th_zrbnptbna4dr and #th_nu7ye7mtysbu.

## packages/agents
The full text is on this branch, as the real files: the Architecture page, /cc with its `building-skills.md` and a new Precedent file, /prompt-audit, /remember, /write-design, and the length rule. The verdict is on that text.

### Capabilities
```diff title="packages/agents/Capabilities.md"
+ An agent can follow a Prompt without knowing the correction behind it.
```
### Precedent
Anthropic's guide to writing Skills, copied whole. The new `Precedent.md` holds its five deviations. The outsider's read and the split by what only some runs reach are the guide's own, so nothing is taken from a second system.
### API changes
**A line that must hold stands in the Prompt the agent already has open.** The dotfiles agent counted four days of sessions in #th_ewb6uya6ikmx-4eqcpj. 93 had /remember open, and 7 of them then opened /cc. 19 had /write-design open, and none did. An agent opens /critical-path more often, because an always-loaded order meets it at a push, and that order still got 0 loads over about 35 push commands from 12-17 to 12-21. So this design moves the lines that must hold, and never counts on a name:

| Where the agent is | The line it meets there |
| --- | --- |
| /remember, step 4, with a correction in hand | Leave each sentence its subject, its verb, and its reason. Write for an Agent that never saw the correction |
| /write-design, step 1, with a planned change | Write each line for an Agent that saw none of this work |
| The refusal of a Prompt that is too long | Reword and restructure around its meanings, and never cut single words |

**Every Prompt that teaches how Skills are joined says one way.** Since July they say a Skill is only named, because whole Templates had been copied into five files. A Process still is written whole once. What changes is the one line a step fails without:
```diff title="docs/architecture/Architecture.md, One home per block"
- Every other Prompt that needs it names that home instead of carrying a copy ...
+ ... a step that fails without one line of another Skill holds that line itself, beside the name of the
+ Skill that holds the whole ... whoever changes the line searches for `/skill-name` and changes it at each step
```
Three Skills change the same way:

| Where | Today | After |
| --- | --- | --- |
| /cc, step 3 | A Process another Skill owns is "never restated" | Another Prompt holds only the line its own step fails without, and names the Skill |
| /cc, step 3 | Of two Prompts on one point, one is deleted | The newer correction holds in both, and no other meaning is lost |
| /remember, step 2 | "Never add a second copy." | The line stands where the agent acts. Never the whole a second time |
| /prompt-audit, step 2 | Reports a "restated Process or Principle" | Reports one held whole twice, and a step's line that disagrees with its Skill |

No sweep changes our other Skills. One gets its line when an agent misses it, as in #th_ewb6uya6ikmx.

/cc grows from 6,247 to 8,357 characters, about 500 tokens, paid only by an agent that opens it. Each other addition answers a failure somebody hit:

| Added to /cc | The failure |
| --- | --- |
| Step 2: a full Prompt is reworded and restructured around its meanings | Cause 1. Jarvis also cut four of Jordan's corrections this way (#th_krs3otj6nkkz) |
| Step 2: read the whole Prompt, and put the line beside the others on its subject | /board says to tag Jordan "only" for an answer, and later says to tag him for a question |
| Step 4: name who gets the line, and when | His words above, and a rule for loops that now stops every data change in every project (`/critical-path`) |
| Step 5: write for an Agent that saw none of the work | Cause 2 |
| Step 7: reread the changed lines as that Agent | It replaces a 331-line guide on a one-line edit, skipped ten times out of ten |

/cc and /remember read the same history, that of the changed line:
```diff title="skills/remember/SKILL.md, step 4"
- Read `git log -p` of the file and write down each meaning with the correction it came from.
+ Read the history of each line you change with `git log -L <line>,<line>:<file>`, and write down its meaning ...
```
The history of all of /board is 430,000 characters. That of two of its lines is 33,000 and 6,000. Only a redesign lists the meanings of the whole file. /remember's Never on deleting a duplicate stays as he approved it.

Two more lines change direction:
```diff title="skills/cc/SKILL.md, steps 5 and 8"
- An Example or a Never is a labeled line under its Rule.
+ An Example or a Never is a labeled line under its Rule, written only when step 6 asks for it.
- ## 8. Run the changed Prompts in a fresh claude-opus-5-6 session ...
+ ## 8. Judge it by how its output is observed, as /remember's step 5 says
```
/prompt-audit runs on a new or redesigned Prompt, and names what holds the meaning of each line a finding removes.
### Depends on
/claude-api for the audit guide, and /rulebook:write-rule, as today

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
  An agent can have a Prompt refused when it is too long to survive compaction.
+ An agent can read how to make room in a Prompt when its length is refused.
```
### Precedent
ESLint, through rulebook, as today
### API changes
```diff lang="ts" title="rules/block-long-prompts.ts"
+  fix: 'Reword and restructure the Prompt around its meanings, with every sentence whole, and move a Process
+    only some runs reach into a Reference. Never cut single words until this passes.',
```
The rule refuses what it refused before. The agent that trims words does it to pass this check, so it reads the line each time, whichever tool it edits with.
### Depends on
rulebook's `fix`, as other rules here use it

## Overlaps
- How to make room in a full Prompt: /cc holds it whole, and /remember and the length rule each hold one line of it.
- How a changed Prompt is judged stands in /cc and /remember, and they disagree. /remember owns it, and /cc names it.
- #th_ewb6uya6ikmx also adds a line to step 1 of /write-design, on the cause of a bug. Whichever is pushed second rebases on the first.
- #th_yz6yd3q6pbk2 changes other lines of /remember: its description and its step 6. The same holds there.

## UX changes
none

## Architecture
1. It copies one Precedent, Anthropic's guide.
2. The Precedent holds for all of /cc once this ships, with the five deviations its file names.
3. From first principles, a line needs a reader who can follow it alone, and it needs to be in front of that reader when the moment comes. The first is step 5 of /cc, and the second is steps 3 and 4.
4. Today's structure worked against the second: four Prompts told a writer to leave only a name. All four change.
5. Each question has one place to go: /cc for how to write a line, /remember for whether to write it and how to judge it.

## Verification
- `rulebook check` on the changed files reports 0 errors, and no project with a Board channel gains one.
- A Prompt of 10,500 characters is refused, and the refusal shows the new `fix`. Tried with this rule's text: it does.
- The branch's diff shows each line that left, and the line that holds its meaning.
- The next ten Prompt commits are read against the steps, as the audit read the last ten. No Prompt is run in a made-up situation.

## Done when
- Jordan approved how Skills are joined, and the new text is on `master`.
- No line the next ten Prompt commits write loses its subject or answers an agent its reader never met.

## Revisions
1. The first design.
2. The text is on the branch, and each addition names its failure. A full Prompt is reworded around its meanings. A line for rare and costly work stays. The Example on UX approval is gone.
3. The lines that must hold stand in /remember, /write-design, and the length refusal, where the agent already is. /cc teaches that for every Skill. /remember reads the history of the changed line.
4. The Architecture page, /remember, and /prompt-audit teach the same way to join Skills as /cc. Jordan approves that change before it is pushed.
