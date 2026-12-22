---
name: write-plan
description: Turn the shape that passed the fit check into the Plan the build runs from, with one section per Module it changes, holding that Module's Capabilities, Precedent, API changes, and dependencies as diffs of its files, and hand it to Jarvis's design review and, when it changes what Users can do or see, to the Architect. Use at a thread's design stage once /shaping has selected a shape.
---

# Write the Plan

- The Plan is the spec. Only this step changes it: a Builder who finds a change to an accepted Capability line or UX interaction sends the thread back to design.
- The Plan lives in `docs/plans/<name>.md`, in the shape `~/.claude/rules/plan-quality.md` gives. Shaping notes stay in the thread, never in the repository.

## 1. Write the Plan from the selected shape

Claim the thread and label it `stage=design` in one command with /board, and set `due=<when it ships>`. Most work ships within 2 hours of its start. A later `due` is posted with the block or the measured run that takes longer, and a wait is a block, never padding.

### Give each Module the work changes its own section, with its Capabilities, Precedent, API changes, and dependencies
Read each Module's `Module.md`, `Capabilities.md`, and `Precedent.md`. A Module with no Precedent.md gets one with /precedent before the Plan goes to review. A Capability or a fact that two Modules claim is an overlap. Give it to one Module in the Plan, and name it under `Overlaps`.

### Write each change as a diff of the Module file it changes
Read the Module's `Module.md`, `Capabilities.md`, and `UX.md`, and write the lines the work adds, changes, or removes as a diff of each. A Module with no such file gets it written with /module, /capabilities, or /ux, as part of the Plan.

IF the work is too big to build and verify at once:
### File each releasable part as its own thread at triage with /triage
Each part is a version of the product a User could receive. The system parts are pushed before the UX part.

IF a Capability change turns up that the source did not request:
### File it as its own thread at triage with /triage
The Plan goes on without it.

## 2. Prototype a meaningful UX change with /prototype

A UX change is meaningful when it adds a screen, adds or removes a step in a flow, changes an interaction, or changes a layout.
Labels and copy, styling inside the existing design system, and fixes that bring back UX the Architect already approved are not.

## 3. Hand the Plan to design review

### Commit the Plan to its own branch, link it in the thread's first post, label `stage=review`, then post "@<jarvis's handle> Revision <n> is up: <what changed>"
`~/.claude/skills/write-plan/scripts/commit-plan.sh <thread id> <the Plan's file>` pushes each revision to the branch `plan/<thread id>` and prints the `Plan:` line for the first post. Your checkout stays on its own branch.
Jarvis's session is the running session titled `jarvis` in `cmod sessions list --running`. A rejected verdict sends the thread back to step 1 with the gaps that hold. Answer each gap that does not hold in the thread, with the fact that shows it.

IF the accepted Plan changes a meaningful UX or the money, or changes a Capability and is not a fix for a failure an Agent or a person hit:
### Present it to the Architect with /present, and block the thread on him as /board says
The system parts build while he decides. The UX parts wait for his answer and are pushed last.

### Move it to build once nothing blocks it and a builder is free
Claim it again and move it to `stage=build` under /board. The Builder commits the Plan's file with its work, so the accepted Plan is pushed with the code.
