---
name: domain-design
description: Build or sharpen a project's Domain.md and Decisions. Use when the Architect wants to pin down project language, record a Decision, or when another Skill needs to change Domain.md.
---

# Domain Design

One Process keeps the project's language and Decisions precise while Shaping or Execution changes them.

## 1. Use the right home

Project language lives in the repo-root `Domain.md`, and a word only one Module uses lives in that Module's root `Domain.md`. The CLAUDE.md in the same folder imports each with `@Domain.md`, so a deeper folder inherits every one above it. Decisions live in `docs/architecture/decisions/`. Create either only when there is something to write.

Template:
  - @Domain.md contains the domain language.

## 2. Challenge language against `Domain.md`

IF a term conflicts with `Domain.md`:
### Propose the meaning that survives before writing
Call out both meanings, and propose the one the code supports.

IF a term is vague or overloaded:
### Propose the precise project word
Check `Domain.md` and the code, then propose the precise word that fits the project.

## 3. Test terms with concrete cases

Use concrete cases that probe edge cases and force precision about the boundaries between concepts.

## 4. Check code claims against code

When the Architect states how something works, read the code and surface any contradiction.

## 5. Update `Domain.md` when a term resolves

Write the term immediately, in the repo-root `Domain.md`, or in a Module's when only that Module uses it.

Template:
    **Term**:
    {One or two sentences defining what it IS, not what it does.}
    _Avoid_: {the words it replaces}

### One word wins
Put replaced words under `_Avoid_`. Domain.md says once, under its title: "An _Avoid_ line lists synonyms that must never name the term above it. The words keep their ordinary meanings everywhere else." Project-specific terms go in `Domain.md`; general programming concepts stay out even when the project uses them heavily. Group terms under subheadings when natural clusters emerge.

### Keep implementation details out
`Domain.md` holds the project's language, not implementation decisions.

## 6. Record a Decision once the Architect accepts its Solution

Record one only when all three hold: it is hard to reverse, it is not obvious from the code, and it came from a real trade-off.

Template:
    docs/architecture/decisions/000N-<the-decision>.md

    # {The Decision}
    {One to three sentences: situation, choice, and WHY, plus measured scores when an experiment produced them.}
