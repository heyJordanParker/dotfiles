---
name: write-design
description: Turn the shape that passed the fit check into the design.md the build runs from, with one section per Module it changes, holding that Module's Capabilities, Precedent, API changes, and dependencies as diffs of its files, and hand it to Jarvis's design review when it is a major decision, and to the Architect when it is his to decide. Use at a thread's design stage once /shaping has selected a shape.
---

# Write the Design

- design.md is the spec. Only this step changes it: a Builder who finds a change to an accepted Capability line or UX interaction sends the thread back to design.
- The design lives in `docs/designs/<name>/design.md`, beside its `prototype/`, in the shape `~/.claude/rules/design-quality.md` gives. Git keeps every version, so the file is edited in place. Shaping notes stay in the thread, never in the repository.

## 1. Write design.md from the selected shape

Claim the thread and label it `stage=design` in one command with /board, and set `due=<when it is verified>`. Most work is done within 2 hours of its start. A later `due` is posted with the measured run that takes longer, and a wait is a block, never padding.

### Give every sentence of the thread's Source its place in the design
Each one is a change in the design, or names the thread that does it.

### Give each Module the work changes its own section, with its Capabilities, Precedent, API changes, and dependencies
Read each Module's `Module.md`, `Capabilities.md`, and `Precedent.md`. A Module with no Precedent.md gets one with /precedent before the design goes to review. A Capability or a fact that two Modules claim is an overlap. Give it to one Module in the design, and name it under `Overlaps`.

### Write each change as a diff of the Module file it changes
Read the Module's `Module.md`, `Capabilities.md`, and `UX.md`, and write the lines the work adds, changes, or removes as a diff of each. A Module with no such file gets it written with /module, /capabilities, or /ux, as part of the design.

IF the work adds, changes, or removes a control:
### Write the whole interaction from its Capability, and take each control and icon from the Precedent's own screen
Write the control's section in `UX.md` first when it has none, so the design shows what it does for the User today. Then give every state the User can be in, where they see which one they are in, and how they move to each other one.
While you design, open the app `Precedent.md` names, find the control and its icon there, and name that app and screen beside each in the design. One that app does not have is your invention, so leave it out. A control the Architect asked for stays, and its icon still needs a source.
A design that removes a control shows what takes its place, and the Architect hears of both together, with the picture.

### Show the whole API each changed system ends up with
List every call its Users can make once the work ships, not only the ones that change, so the Architect reviews the API he gets. Each action has one call named after it, as /module says.

IF the design changes a Prompt:
### Write each of its lines for an Agent that saw none of this work
The line says what holds now, in whole sentences, and git and the thread keep the story. A line that also stands at a step of another Skill changes there too, and a search for the Skill's command finds each place. /cc holds the rest of how a Prompt is written.

### Say what the work costs in time and load wherever someone waits on it
Under `## Architecture`, name the wait and its measured time today, such as the test suite, a page, or a command, and what the design adds to it. When that is slow, the design removes the cause.

### Design connected Problems together, and unconnected ones apart
/precedent says when Problems connect. Connected ones get one design, however big. Its build is split into versions of the product we can release, the system parts before the UX part. You file each part as its own thread, with the line `Part of: #<this thread>` in its first post, and it builds on this design's verdict. Each unconnected one goes to triage as its own thread with /triage, even when one message lists fifteen.

IF a Capability change turns up that the source did not request:
### File it as its own thread at triage with /triage
The design goes on without it.

## 2. Prototype a meaningful UX change with /prototype

A UX change is meaningful when it adds a screen, adds or removes a step in a flow, changes an interaction, or changes a layout.
Labels and copy, styling inside the existing design system, and fixes that bring back UX the Architect already approved are not.

## 3. Hand the design on

### Commit it to its own branch, and link it in the thread's first post
`~/.claude/skills/write-design/scripts/commit-design.sh <thread id> <the design.md>` pushes each revision to the branch `designs/<thread id>` and prints the `Design:` line for the first post. Your checkout stays on its own branch.

IF the design changes what a User can do or see, how a whole system is built, what another project relies on, or what the business pays:
### Label the thread `stage=review`, then post "@<jarvis's handle> Revision <n> is up: <what changed>"
Every other design is yours to accept, so it goes straight to build.
Jarvis's session is the running session titled `jarvis` in `cmod sessions list --running`. A rejected verdict sends the thread back to step 1 with the gaps that hold. Answer each gap that does not hold in the thread, with the fact that shows it.

IF a review refuses the design for the same gap as the review before:
### Find why your first fix left that gap, and replan from that cause
Never: a third patch of the same fix.

IF the accepted design adds, changes, or removes UX the Architect did not ask for or approve, or holds a Capability change he did not request, a major architectural decision, or major spending, each where roles.md makes it his:
### Present it to the Architect with /present in the thread's first post, and ask him in a reply that tags him, as /board says
The size of a UX change and its part in a bug fix excuse nothing. Only UX he asked for, approved before, or gets back from a fix goes to build unasked.
The system parts build while he decides. The UX parts wait for his answer and are pushed last.

### Move it to build once nothing blocks it and a builder is free
Claim it again and move it to `stage=build` under /board. The Builder commits design.md with its work, so the accepted design is pushed with the code.

Next: the Builder runs /build.
