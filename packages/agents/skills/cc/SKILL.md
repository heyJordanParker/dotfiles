---
name: cc
description: Write and fix Claude Code Prompts. Use when building, editing, or cutting a Skill, agent, Hook, command, rules file, CLAUDE.md, or plugin, or when the Architect says "cc".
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
### Work out what each line corrects before you change it
A change made blind to a line brings back the failure it fixed.

## 2. Read before you write

Read @Architecture.md for the file your change belongs in and `Domain.md` beside this file for the words. Then open the 2 or 3 sibling Prompts closest to yours and copy their shape, even for a draft.

### Extend the closest Prompt before adding one
A near-duplicate Skill is the existing Skill's missing step.

## 3. Write only what the Agent cannot know

The reader is a current Claude model. It already knows software engineering, its tools, and how to plan, search, and check its work. A Prompt carries our Processes, our names, our paths, and the corrections to the Agent's Disposition. Keep it short and DRY: each thing said once, in the one Prompt that owns it.

- A Process or Principle another Skill owns is named by its command at the step it governs, as in /precedent, and never restated. Never name a `disable-model-invocation` Skill as a step, because Claude Code refuses an Agent's call to it and tells the Agent to ask the Architect to run it.
- A line a script, a lint, or a test can check becomes that check through /rulebook:write-rule, and the line goes. A line on how an Agent writes or answers stays a line, because no script understands speech.
- A line the code already shows goes.
- Two Prompts that rule on one point: keep the newer and delete the other.
- A Domain.md word keeps its capitals. A term in neither Domain.md nor the code is coined, so write plain English instead.

Never: a step the Agent takes unprompted, such as "read the file first", "run the tests", or "think step by step"; emphasis in capitals; a version note or an incident story; a general software engineering lesson.

## 4. Put each block in its file type

- A Principle holds strategy: what to weigh, and when. Its tactics go in the Process Skill that owns them, and the Principle names that Skill.
- A Prompt in another repository belongs to that project's owner session: send it the finding.
- An Agent's instructions hold one Frame and its Principles. A Process is a Skill, and Rules live in a rules file loaded by glob.
- The frontmatter description is the only trigger. It says what the Prompt does and when to use it, with no path and no Process, and the body has no trigger section.
- A Skill is one Process, and each step carries only the blocks that correct it.
- A Principle every Agent shares is a `principle-<name>` Skill, indexed in the global CLAUDE.md. Extend an existing one first.
- A Reference is a hard sub-task split out of a Skill, needed under 80% of the time. A roster, a catalog, or a set of Examples stays in SKILL.md. The link line names the Problem the Reference solves.
- A deterministic Hook is its Rule, so no prose repeats it.

## 5. Write each block in its shape

Name the specific thing, action, and Condition. "The relevant file", "as needed", and "properly" hand the Agent the judgment the block exists to remove.

A Fact is a plain sentence in a list:

  - `uv run pytest tests/hooks` runs the Hook tests.

A Rule is a `###` title with its explanation below. A Condition is one IF line above the one Rule or step it owns. An Example or a Never is a labeled line under its Rule. A Template is a label with the block indented beneath it:

  IF adding a new package:
  ### Add its entry to `scripts/stow.py` before syncing
  Example: add `"ghostty"` to `CONFIG`, then run `python3 scripts/sync.py`.
  Never: `stow -t ~/.config/ghostty ghostty` by hand.

## 6. Pick the lightest delivery that holds

The failure picks the form:
- Violated under pressure: a Never with the phrases the Agent says right before it breaks the Rule.
- Wrong output shape: an Example of what the output is. A banned shape plants the act it names (`docs/architecture/decisions/0003-positive-recipes-beat-banned-shapes.md`).
- Missing element: a slot in a Template.
- Situational: a Condition on something the Agent can observe.
- Must never happen, such as a destructive action or an Architect boundary: a rulebook rule or a Hook.

## 7. Audit the changed Prompts with /prompt-audit

## 8. Run the changed Prompts in a fresh claude-opus-5-6 session, and a claude-sonnet-5-6 one for a Prompt builders load
Give it only the Prompts and the task they govern. It passes when it does the task the way the Architect intends, with nothing in its answer he would call wrong.

## References

- A Skill that must load, trigger, and run its steps the way you wrote them: `SKILL.md` files → building-skills.md
- An Agent that must run with the right Frame, tools, model, and Context: its frontmatter and instructions → writing-agents.md
- A Rule that must hold at an event, whatever the Agent decides: Hook modules → automating-with-hooks.md
- A folder whose Agents must get its WHY and Facts: `CLAUDE.md` files → claude-md.md
- Another repository that must get this setup: the plugin manifest and marketplace → plugins-marketplace.md
