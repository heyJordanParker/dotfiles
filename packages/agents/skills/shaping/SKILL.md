---
name: shaping
description: "Shape a piece of work before it is built, as Shape Up does: requirements, boundaries, competing shapes, a fit check, and research on unknown mechanics, ending in the design. Use at a thread's design stage, and when the Architect asks to shape, scope, or compare approaches."
---

# Shaping

- Shaping copies Ryan Singer's Shape Up. It defines the Problem and compares shapes before Execution, and it ends in the shape that passes the fit check, which /write-design turns into design.md.
- The Orchestrator shapes alone, and the Architect reviews only the Capability changes he did not request and the UX, where roles.md makes them his. Shaping is where Agents fight their own tunnel vision: every option gets a fair sketch before one wins.
- Requirements, boundaries, and shapes can change each other in any order; every checkpoint shows the current state of all three.
- `CURRENT` is the reserved shape name for the existing system.

## 1. Start from the thread's source

### Start from the request or from the shape it names
Start from requirements when the source describes pain. Start from a shape when the source sketches a path, and extract the requirements it implies.

### Take R0 from the thread's Problem line, before any question about a Module
R0 is what the business needs: who needs it, how often, until when, and what is lost without it. A Problem line that leaves one of these out goes back to /triage first. One that holds two Problems does too, and becomes two threads, per /principle-rule-of-one.

### Shape the change to the decision that /root-cause-analysis found
A shape that leaves that decision as it is, and makes up for it elsewhere, fails the fit check.

### Ask the four opening questions in order, after R0
1. Which Module, and which project, owns this? A Capability another project owns is asked of its Orchestrator, per /board.
2. Which lines of the Module's `Capabilities.md` change?
3. Which Users do those lines serve?
4. Only then: which interactions in the Module's `UX.md` change?

### Ask the two discovery questions before any shape is chosen
- Does the work add something, remove something, refactor, or rewrite? Removal and refactoring often beat adding, per /principle-good-architecture-deletes.
- Which one system Precedent does each shape copy, found with /precedent?

### Match the energy level
A request for a broad change earns broader Architecture options. A careful adjustment stays focused. When cutting scope, the remaining shape must still beat what Users have now.

## 2. Maintain requirements as R

### R states what is needed, and each R names its source
Use `R0, R1...` for the Problem space. Each R names its logical root: the thread's source, a first principle, or the norm of the Precedent it copies. A Precedent saves decisions, never the logic behind them. R says what must be true, not which shape satisfies it.
Never: an R nobody asked for, or a number with no measured baseline.

### Keep top-level R readable
Use no more than nine top-level Rs. Group overflow as `R3.1`, `R3.2`.

Template:
  ```markdown
  | R | Requirement | Status |
  |---|-------------|--------|
  | R0 | Core Goal | Core Goal |
  | R1 | User can return to the same search state | Must-have |
  | R2 | Search survives page refresh | Nice-to-have |
  ```

## 3. Maintain boundaries as X

### X is a firm no
Use `X0, X1...` for what this work does not cover. Boundaries are specific and testable.
Example: no public API changes; no migrations.
Never: keep it simple; do not break anything.

IF an R conflicts with an X:
### Surface the conflict instead of dropping either side
Go back to the source: the R or the X that does not trace to it goes. When both trace to it, the conflict is a question for the requester, asked in the thread.

## 4. Maintain shapes as S

### Shapes are mutually exclusive approaches, each sketched by its own Agent
Use `A`, `B`, and `C` for approaches, and give each a short title that captures the approach. Dispatch one fresh Subagent per shape with the frame and R, so no shape is a straw man written by the shape's rival.
Example: `C: Two data sources with hybrid pagination`.

### Components combine within a shape
Use `C1`, `C2` for parts that compose inside a selected shape. Use `C3-A`, `C3-B` for alternatives inside a component.
Example: `Shape E = C1 + C2 + C3-A`.

### Preserve notation as an audit trail
Do not renumber old parts just to make the table prettier. The notation shows what changed across iterations.

## 5. Write shape parts as mechanisms

### Parts describe what changes
A part names the thing built or changed. It does not restate intent, boundary, or R.
Example: `B1: Signing handler, with the WaiverSignatures table and its handler`.
Never: `B4: Data model`.

### Parts are vertical
Co-locate the data model with the feature it serves. Extract shared logic into a standalone part that other parts reference.
Example: `B1: Signing handler`, then `B2 → calls B1` and `B3 → calls B1`.

### Add hierarchy only when flat stops working
Start with `E1`, `E2`. Use `E1.1` only when there are too many parts or the final file layout must be shown.

### Name what each selected part builds on
Each selected shape part names the existing file or system it builds on, with its path, or the research proving none exists.

## 6. Run the fit check

### The fit check decides which shape to pursue
Use one table: requirements as rows, shapes as columns.

Template:
  ```markdown
  | R | Requirement | A | B | C |
  |---|-------------|:-:|:-:|:-:|
  | R0 | Core Goal text | ✅ | ✅ | ❌ |
  | R1 | Full requirement text | ❌ | ✅ | ✅ |
  ```

### Shape columns are binary
Use ✅ or ❌ only in shape columns. Put short explanations in a minimal Notes section below the table.

### Unknown mechanics fail the fit check
A flagged unknown means the WHAT is described but the HOW is not. The shape is ❌ until the unknown is researched and cleared by a Decision.
Never: mark ⚠️ as passing.

IF the work spans several Modules or projects:
### Mark each top-level R twice per shape
Addressed is ✅, ⚠️, or ❌ for whether a part speaks to the R. Answered is ✅ or ❌ for whether its HOW is traced. A Gaps table under it names each missing part and its sub-Rs.

### Take what each Module does from its own `Capabilities.md` and `UX.md`
Each Module's Orchestrator owns them, so every shape gives each of their lines a home. Ask the Orchestrator whose files miss what its Users have today to write it there first, per /board.
Never: a list of Capabilities you gathered yourself.

### Size the shape by R0's answers
A case that happens rarely, or matters for a week, earns the smallest shape that covers it. A shape bigger than R0's answers carry fails the fit check, and goes back to step 4 before anyone reviews it.
Example: a picture that is needed twice a year is kept small and deleted on a schedule, and gets no new storage system.

IF a shape passes every R but still feels wrong:
### Name the missing R and rerun the fit check
The discomfort means the table is missing a requirement.

## 7. Research unknown mechanics

IF mechanics or feasibility are uncertain:
### Research each unknown before proposing the part
Read the existing code, and research libraries and vendors with /research.

### Research acceptance names understanding, not a Decision
Acceptance says what you will be able to describe after research. The Decision clears the flag afterward; the research does not.
Example: we can describe how Users set their language.
Never: whether this is a blocker.

IF a part judges, counts, or picks from records that exist already, or its cost grows with the records a computer holds:
### Run the part on those records before proposing it, also when you feel sure of it
Read whether its answers are right, and measure its cost on a computer that holds a full day of work. The design states the result beside the part. A rule looks right until it meets ordinary records.
Example: a rule that finds which change raised our cost runs first on hours in which nothing changed, and finds none there.

IF a part rests on what another program does, such as Claude Code, cmod, or a browser:
### Run that program before proposing the part, also when you feel sure of what it does
Use it the way the part will, on a computer its Users work on, with their other programs running. Make happen to it what will happen there, such as a restart or a compaction, instead of waiting for it, so the run takes minutes. Its types, its docs, its code, and a test that stands in for it show only what somebody meant it to do. The design states beside the part what you ran and what it showed.
Example: a line that a Hook adds to a prompt is looked for in the prompt of a real session, and again after that session was compacted.

## 8. Post every checkpoint in the thread

### Show the full current state
After any iteration that changes R, X, shapes, or fit checks, update requirements and statuses, boundaries, outstanding Decisions, and what changed.

### Mark changed cells
Use 🟡 on every table cell that changed since the previous checkpoint. Show every R, every shape part including sub-parts, and every alternative.

## 9. Hand the selected shape to /write-design

IF a Capability change turns up that the source did not request:
### File it as its own thread at triage with /triage
The work in motion goes on without it.

## References

- Writing the frame, a checkpoint, or a research Prompt → [documents.md](references/documents.md)
