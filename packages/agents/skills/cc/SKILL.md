---
name: cc
description: Write and fix Claude Code Prompts. Use before you write, change, or cut any line of a Skill, agent, role, Hook, command, rules file, CLAUDE.md, or plugin, and when the Architect says "cc".
---

# Claude Code

- Every file under `packages/agents/` is a Prompt.
- After a compaction the Harness restores each used Skill up to 5,000 tokens, newest first, and stops at 25,000 tokens across all of them. A long Skill loses its tail.

## 1. Name the gap and the thinking behind it

Say what the Agent does by default and what the Architect wants instead. A correction you just received is one incident. Write a line only when the Agent would fail the same way again without it.

### Find the principle behind the Architect's words before you write
His words show what he wants and why. Work out the philosophy, the Principle, and the reasoning that would make an Agent reach his answer on its own, and write that, in the Prompt's own words.
Never: his words quoted in a Prompt, or his example written down as the Rule.

IF the change reaches more than one Prompt:
### Design the whole set of Prompts before you write any one
Name each Prompt that changes, what each one owns, and how the work moves through them, then write them.

IF fixing an existing Prompt:
### Work out what each line you change corrects
A change made blind to a line brings back the failure it fixed. `git log -L <line>,<line>:<file>` shows the history of that line alone.

## 2. Read before you write

Read @Architecture.md for the file your change belongs in and `Domain.md` beside this file for the words. Then open the 2 or 3 sibling Prompts closest to yours and copy their shape, even for a draft.

### Read the whole Prompt you change, and put the line beside the others on its subject
Two lines on one subject in two places soon say different things, and an Agent follows either one.

### Extend the closest Prompt before adding one
A near-duplicate Skill is the existing Skill's missing step.

IF the change does not fit under the Prompt's limit of 10,000 characters:
### Reword and restructure the Prompt around its meanings, then add the line
The limit is never the length to aim for. Rewrite a wordy passage so fewer words carry all of its meaning, and move a Process that only some runs reach into a Reference. Every sentence keeps its subject, its verb, and its reason, because an Agent cannot ask what a shortened line meant.
Never: single words cut from unrelated lines until the length check passes.

## 3. Write only what the Agent cannot know

The reader is a current Claude model. It already knows software engineering, its tools, and how to plan, search, and check its work. A Prompt carries our Processes, our names, our paths, and the corrections to the Agent's Disposition. Keep it short.

- A line that must hold at a step stands at that step, in the Prompt the Agent has open there, because an Agent rarely opens a second Skill the first one names.
- A Process or Principle has one Skill that holds it whole. Any other Prompt holds only the line its own step fails without, and names that Skill by its command, as in /precedent. A change to the line is made at every step that holds it, which a search for the command finds. Never name a `disable-model-invocation` Skill as a step, because Claude Code refuses an Agent's call to it and tells the Agent to ask the Architect to run it.
- A line a script, a lint, or a test can check becomes that check through /rulebook:write-rule, and the line goes. A line on how an Agent writes or answers stays a line, because no script understands speech.
- A line the code already shows goes.
- When two Prompts disagree on one point, the newer correction holds in both, and no other meaning of either line is lost.
- A Domain.md word keeps its capitals. A term in neither Domain.md nor the code is coined, so write plain English instead.

Never: a step the Agent takes unprompted, such as "read the file first", "run the tests", or "think step by step"; emphasis in capitals; a version note or an incident story; a general software engineering lesson.

## 4. Put each block in its file type

### Name who gets the line, and what they are doing at that moment
A line in an always-loaded Prompt costs every Agent on every Task, and it stops work the Architect never spoke of when his correction was about one Process. A Skill's line reaches only an Agent that opened the Skill. A rules file loaded by glob reaches an Agent that opens a matching file with its file tools, and never one that edits by a script.

- A Principle holds strategy: what to weigh, and when. Its tactics go in the Process Skill that owns them, and the Principle names that Skill.
- A Prompt in another repository is its Owner's to change, as /remember's step 6 says.
- An Agent's instructions hold one Frame and its Principles. A Process is a Skill, and Rules live in a rules file loaded by glob.
- The frontmatter description is the only trigger. It says what the Prompt does and when to use it, with no path and no Process, and the body has no trigger section.
- A Skill is one Process, a step is one action, a Rule corrects one thing, and a sentence has one idea, per /principle-rule-of-one. Each step carries only the blocks that correct it.
- A Principle every Agent shares is a `principle-<name>` Skill, indexed in the global CLAUDE.md. Extend an existing one first.
- A Reference is a hard sub-task split out of a Skill, needed under 80% of the time. A roster, a catalog, or a set of Examples stays in SKILL.md. The link line names the Problem the Reference solves.
- A deterministic Hook is its Rule, so no prose repeats it.

## 5. Write each block in its shape

Name the specific thing, action, and Condition. "The relevant file", "as needed", and "properly" hand the Agent the judgment the block exists to remove.

### Write for an Agent that saw none of the work behind the line
The correction shapes the line and leaves no trace in it. The line says what holds now, and git keeps the story.
Example: "A Capability names what the User gets, and never how it works."
Never: "It also covers a session whose computer is off", which answers one design the reader never saw.

### Write every line in plain, literal words, also in a Prompt only you read
An Agent copies the language of its Prompts into its own replies. Each sentence names the real thing, says what that thing does, and has one possible meaning. An Example shows a case from our own kind of work, told as directly as the Rule and without the Task it came from.
Example: "A paused builder sends its question to the Agent that started it. A design that posts the question on the Board goes back."
Never: a made-up story from another trade in place of the case, such as a cook, a storeroom, and a waiter.

A Fact is a plain sentence in a list:

  - `uv run pytest tests/hooks` runs the Hook tests.

A Rule is a `###` title with its explanation below. A Condition is one IF line above the one Rule or step it owns. An Example or a Never is a labeled line under its Rule, written only when step 6 asks for it. A Template is a label with the block indented beneath it:

  IF adding a new package:
  ### Add its entry to `scripts/stow.py` before syncing
  Example: add `"ghostty"` to `CONFIG`, then run `python3 scripts/sync.py`.
  Never: `stow -t ~/.config/ghostty ghostty` by hand.

## 6. Pick the form that fits the failure

/remember's step 3 ranks the levels, a check in code first. In a Prompt, the failure picks the form:
- Violated under pressure: a Never with the phrases the Agent says right before it breaks the Rule.
- Wrong output shape: an Example of what the output is. A banned shape plants the act it names (`docs/architecture/decisions/0003-positive-recipes-beat-banned-shapes.md`).
- Missing element: a slot in a Template.
- Situational: a Condition on something the Agent can observe.
- Must never happen, such as a destructive action or an Architect boundary: a rulebook rule or a Hook.

## 7. Read the changed Prompt as the Agent that gets it

It has seen no thread, no correction, and no earlier version. Read the lines you changed and the section around them, and fix the text until both hold:
- Each line you changed still holds what it corrected.
- Each sentence is literal, says who does what, and each "it" or "one" has its noun right before it.

IF the Prompt is new or redesigned:
### Audit it with /prompt-audit

## 8. Judge it by how its output is observed in real work, as /remember's step 5 says

## References

- A Skill that must load, trigger, and run its steps the way you wrote them: `SKILL.md` files → building-skills.md
- An Agent that must run with the right Frame, tools, model, and Context: its frontmatter and instructions → writing-agents.md
- A Rule that must hold at an event, whatever the Agent decides: Hook modules → automating-with-hooks.md
- A folder whose Agents must get its WHY and Facts: `CLAUDE.md` files → claude-md.md
- Another repository that must get this setup: the plugin manifest and marketplace → plugins-marketplace.md
