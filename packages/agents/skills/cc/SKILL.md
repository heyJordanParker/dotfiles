---
name: cc
description: Write and fix Claude Code Prompts. Use when building, editing, or cutting a Skill, agent, Hook, command, rules file, Claude.md, or plugin, or when the Architect says "cc".
---

# Claude Code

- Every file under `packages/agents/` is a Prompt: instructions that correct the Agent's Disposition toward what the Architect intends.
- One Process: write or fix a Prompt so every line earns its place.
- After a compaction the Harness restores each used Skill up to 5,000 tokens (20,000 characters) and drops the rest of its text for the session.
- It restores the used Skills newest first and stops at 25,000 tokens (100,000 characters) across all of them, so a session whose used Skills total more than that loses its oldest for the session.

## 1. Understand the Problem the Prompt solves

A Prompt exists to solve one Problem. Understand that Problem before you touch the Prompt. Find out what the Agent does by default and what the Architect wants instead.

IF fixing an existing Prompt:
### Understand what the Prompt already solves before you change it
Every line in it was written to correct something. Work out what that is first. A change made blind to it brings the old failure back.

### Name a Disposition, never an incident
A correction you just received is one incident; a Rule corrects what the Agent does by default. Write it only when the Agent would fail the same way again without it.
Never: a Rule whose real subject is the mistake you just made.

IF unsure whether the Harness base prompt already covers the gap:
### Let the control run in step 7 decide
Never guess.

## 2. Read the Architecture and the Domain

@Architecture.md tells you which Prompt file your change belongs in. Then read `Domain.md` beside this file for the domain language you write in.

## 3. Name the Prompt type and fill only what it owns

### Move a misplaced block to its home first
A block in the wrong file type invalidates every later step.

### Agents never carry Rules or a Process
A Process is a Skill that loads on demand from its own description. Rules load from rules files by glob.

### The frontmatter description is the only trigger
The body never carries a trigger section.

### A Skill step carries a block only where it corrects something
A blank filled for symmetry is Fluff. A Skill never carries a Frame, never Principles beyond its one Process.

IF the block is a Principle every Agent shares:
### Write it as a `principle-<name>` Skill and index it in the global Claude.md
Copy the shape of the existing `principle-*` Skills. Extend an existing one before you add another.

### Only a Process becomes a Reference
A roster, catalog, worked-example set, or data table stays in SKILL.md even when that makes it long. Never split out content needed 80% of the time: the Agent writes a working Prompt from SKILL.md alone. A Reference that reads as optional background is never opened; cut it or fold it back. The link line names the Problem the Reference solves.

### A Process another Skill owns is named, never restated
Use `/skill-name` in the step that needs it. Both Harnesses take the named Skill whole.
Never name a `disable-model-invocation` Skill. The Architect fires those, and an Agent naming one falls through to whatever Claude ships under that name.

### A deterministic Hook IS its Rule
Duplicate prose is cut. A model-backed Hook batches its event's Rules into one call and fails open, so the prose fallback stays.

## 4. Correct with the lightest delivery that holds

Three axes pick the delivery: load guarantee (always-loaded, Condition-loaded, Skill the Agent uses), recency (session start, per turn, at the moment of the action), strength (prose, Example, checked, blocked).

- A Hook enforces what prose cannot: a destructive or irreversible action, an Architect boundary, or a fact only the Harness holds.
- A step that interprets no human language is code, not Prompt.

The failure picks the form:

- Violated under pressure: a prohibition plus the red-flag phrases that precede the violation.
- Wrong output shape: a positive recipe of what the output IS. A banned shape plants the act it names (`docs/architecture/decisions/0003-positive-recipes-beat-banned-shapes.md`).
- Missing element: a required slot in a Template.
- Situational: a Condition on an observable predicate, as one IF line owning exactly one Rule.

Never: a nuance clause appended to a winning correction. One banned phrase plus one positive recipe beat a 20-item banned-vocabulary list (`docs/architecture/decisions/0003-positive-recipes-beat-banned-shapes.md`).

## 5. Write every block in its shape

### Write every block specific, never abstract
Name the specific thing, the specific action, and the specific Condition it holds under. An abstraction hands the Agent the choice of which case is meant, and it chooses differently each time. That judgement is what the block was written to remove.
Example: "Run the Hook tests with `uv run pytest tests/hooks` from the repo root" is specific in all three.
Never: an abstract noun standing in for the thing, such as "the relevant artifact" or "the appropriate layer"; an abstract qualifier such as "as needed", "where appropriate", "if relevant", "properly", "correctly", or "generally"; or a principle written where an instruction belongs.

A block's format identifies its type without its heading. Structure shows the Problem Hierarchy (Architecture.md), so nesting is legal wherever it shows a real ranking. Use an unnumbered listicle by default, a numbered one when order matters, one item for the WHY. A list whose items are not equals indents the ranking or breaks apart into Skills, more rules files, or more folders.

A Fact is a plain sentence in a listicle:

  - @Domain.md contains the domain language.
  - `uv run pytest tests/hooks` runs the Hook tests.

A Rule is a ### title with its explanation on the lines below, no bold lead:

  ### Restow after adding, removing, or renaming any file inside a package
  Run `cd packages && stow -R -t <target> <pkg>` or `python3 scripts/sync.py`.

A Condition is one IF line above the one Rule or step it owns, markdown, never an XML tag (measured tie on firing and bleed; the shape that doesn't clash with markdown wins):

  IF adding a new package:
  ### Add its entry to `scripts/stow.py` before syncing

An Example or a Never is a labeled line directly under its Rule:

  Example: add `"ghostty"` to `CONFIG`, then `python3 scripts/sync.py`.
  Never: `stow -t ~/.config/ghostty ghostty` by hand, because sync.py never restows it again.

A Template is a label with the block indented on new lines beneath it.

## 6. Audit every line

- Corrects nothing: cut.
- Restates what the code already shows: cut.
- States something a script, a lint, or a test can check: write that check with /rulebook:write-rule, then cut the line.
- Contradicts the code: fix it against the code.
- Cut what the Agent does not need to know. Every Prompt is written on a need-to-know basis.
- Corrects too hard: smaller and positive ("Use X", never "consider using X"; the Agent mirrors the voice of the rules it reads).
- Needed under 80% of the time: split out per Progressive Disclosure.
- Correcting more than the failure costs is Overprompting: the volume buries the signal and the Agent starts ignoring instructions wholesale.
- Every Domain.md word keeps its capitalization. A term that traces to neither Domain.md nor the code is coined, so write plain English instead.

### Write for the current model
Current Claude models follow every line literally, so a dated line over-applies:
- Emphasis such as CRITICAL, MUST, or NEVER in capitals, and generic boosters such as "be thorough": state the rule at normal volume with its reason.
- "Double-check your work" or "think step by step": cut it. The model checks and plans unprompted, and `effort` controls depth.
- A version number, a "since v2.1.x" note, or an incident story: state the current rule only.
- Two Prompts that rule on one point differently: keep the newer and delete the other, because the model reconciles them by guessing.
- A rule no check, test, or reviewer enforces, which agents visibly break: enforce it in code or delete it.

## 7. Verify against real behavior, never intent

Control run first: if the failure doesn't show without the line, there is no gap and the line is not written. Then pressure-test (testing-skills.md). Done when the correction held under pressure and the control showed the gap.

## References (each solves one Problem)

- Building or restructuring a skill → building-skills.md
- Your Example isn't changing behavior → building-examples.md
- Proving a skill holds under pressure → testing-skills.md
- Documenting a folder for Agents → claude-md.md
- Making the Harness react to an event → automating-with-hooks.md
- Giving one Agent a Frame → writing-agents.md
- Shipping this setup to another repo → plugins-marketplace.md
