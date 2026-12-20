---
name: shaping
description: "Shape a piece of work before it is built, as Shape Up does: requirements, boundaries, competing shapes, a fit check, and research on unknown mechanics, ending in the Plan. Use at a thread's design stage, and when the Architect asks to shape, scope, or compare approaches."
---

# Shaping

- Shaping copies Ryan Singer's Shape Up. It defines the Problem and compares shapes before Execution, and it ends in the Plan, Shape Up's pitch, which the build runs from.
- The Orchestrator shapes alone, and the Architect reviews only what changes a Capability he did not request or the UX. Shaping is where Agents fight their own tunnel vision: every option gets a fair sketch before one wins.
- Requirements, boundaries, and shapes can change each other in any order; every checkpoint shows the current state of all three.
- `CURRENT` is the reserved shape name for the existing system.

## 1. Start from the thread's source

### Start from the request or from the shape it names
Start from requirements when the source describes pain. Start from a shape when the source sketches a path, and extract the requirements it implies.

### Ask the three discovery questions before any shape is chosen
- Does the work add something, remove something, refactor, or rewrite? Removal and refactoring often beat adding, per /principle-good-architecture-deletes.
- Which one system Precedent does each shape copy, found with /precedent?
- Which project owns the Capability, this one or another? A Capability another project owns is asked of its Orchestrator, per /board.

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

## 8. Keep every checkpoint in shaping.md

### Show the full current state
After any iteration that changes R, X, shapes, or fit checks, update requirements and statuses, boundaries, outstanding Decisions, and what changed.

### Mark changed cells
Use 🟡 on every table cell that changed since the previous checkpoint. Show every R, every shape part including sub-parts, and every alternative.

## 9. Write the Plan from the selected shape

IF a shape is selected and the fit check passed:
### Write the Plan in `docs/plans/`, in the shape plan-quality.md gives
The Plan is Shape Up's pitch: the Problem, the requirements, each with its logical root, the Capability lines and UX lines the work adds, changes, or removes, the Architecture (its Precedent, data, Public API, and what it deletes), the rabbit holes cleared, the no-gos, and Verification run the way its User uses it. Agents talk in code by default, so the Plan names Capabilities and UX, and code appears only in its Architecture section.

### Land the system before the UX
Order the Plan so the whole system, front end included, lands first and the UX lands last. The UX waits on the Architect's review, so nothing else stalls behind it.

IF the work is huge, beyond one Orchestrator's build:
### Cut it with /slicing during build

IF a Capability change turns up that the source did not request:
### File it as its own thread at triage with /plan-work
The work in motion goes on without it.

## References

- Writing `frame.md`, `shaping.md`, or a research Prompt → [documents.md](references/documents.md)
