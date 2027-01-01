---
name: shaping
description: Shape a piece of work before anything is designed, as Shape Up does, with a frame, requirements, boundaries, competing shapes, a fit check, and spikes, ending in one picked shape. Use at a thread's shape stage, when the Architect asks to shape, scope, or compare approaches, and before you judge whether somebody's plan is right.
---

# Shaping

- Precedent: Ryan Singer's shaping skills, from Shape Up, with agents in every seat a person holds in them.
- The project's architect shapes alone, and nothing here waits for the Architect. Agents take the first option they think of, so every option gets a fair sketch, and only the fit check picks.
- Requirements, boundaries, and shapes change each other in any order.
- `CURRENT` is the reserved shape name for the system as it is.

Transient shaping documents (`frame.md`, `shaping.md`, spikes) live in the Scratchpad (the thread's temp folder today, Infinity's scratchpad once it ships), never inside `docs/designs/`. Writing one → [documents.md](references/documents.md)

## 1. Frame the source

### Label the thread `stage=shape`, as /board says, before anything else

IF `shaping.md` already holds a picked shape:
### Start from that shape's column of the fit check
Say which Rs are `Undecided` and which it fails, before you change anything.

### Start from the request or from the shape it names
Start from requirements when the source describes pain. Start from a shape when the source sketches a path, and extract the requirements it implies.

### Read all he said on the subject, in every thread
Read the whole thread first. Then use `cmod board read --by jordan --text "<word>"` for each word he uses for it, and `cmod sessions search "<word>" --every-project`. Read the decisions in `docs/architecture/decisions/`, and the Module files of each System involved.

### Say who has the Problem, what stops them, and what it costs them, from something that happened

### Find the decision that causes it with /root-cause-analysis
Every shape changes that decision. One that leaves it as it is, and makes up for it elsewhere, fails the fit check. Several faults with one cause are one piece of work.
Never: a warning, a retry, or a second path that leaves the cause in place.

## 2. Write the requirements as R

### Write one R for each thing he wants, in his words, the newest last
R is the specification. A shape that misses an R is wrong, also when it says so. Work out for each:
- **What he wants to be true.** Behind "the export has to be a button" is a shop owner who gets the file without asking anyone.
- **What each term in it means.** Look up a technical word of his, and each page he links, and write what it is exactly. A shape that does something near it is the wrong one.
- **How far it goes.** His example is one case of something general. "Let me export, for example, last month's invoices" means any documents, of any period.
- **What it rules out.** What he refused before stays refused.

### Cite each R's source
A source is his words, or an existing Capability or UX line, quoted. An R that follows from one names it, with the first principle or the Precedent's norm that makes it follow. A Precedent saves decisions, never the logic behind them. R says what must be true, not which shape satisfies it.
Never: an R nobody asked for, or a number with no measured baseline.

### Take R0, the core goal, from the thread's Problem line
R0 is what the business needs: who needs it, how often, until when, and what is lost without it. A Problem line that leaves one of these out goes back to /triage first. One that holds two Problems does too, and becomes two threads, by the Rule of One.

## 3. Answer the questions before any shape

### Answer the three questions of every `shaping.md`
1. Does the work add, remove, refactor, or rewrite? Removal and refactoring often beat adding.
2. Which one system Precedent does each shape copy, found with /precedent?
3. Which project builds the Capability? A Capability another project owns is asked of its orchestrator, per /board.

### Answer the third from the Module files, in this order
1. Which Module, and which project, owns this?
2. Which lines of the Module's `Capabilities.md` change?
3. Which Users do those lines serve?
4. Only then: which interactions in the Module's `UX.md` change?

### Match the energy level
A request for a broad change earns broader Architecture options. A careful adjustment stays focused. When cutting scope, the remaining shape must still beat what Users have now.

## 4. Set the boundaries as X

### Keep the six default boundaries in every `shaping.md`, and add the work's own from X7
X is a firm no: what this work does not cover. Each is specific and testable.
Example: no public API changes; no migrations.
Never: keep it simple; do not break anything.

IF an R conflicts with an X:
### Go back to the source of both
The one that does not trace to it goes. When both trace to it, try shapes until one gives both.

## 5. Sketch the shapes

### Give each shape to one fresh agent, at least two of them
Name them `A`, `B`, and `C`. Give each agent the frame, R, X, every Capability Users have there today that his words don't remove, where the code is, and [shapes.md](references/shapes.md). Leave out what you thought of, because they would only build on it.

### Sketch one shape of your own with [shapes.md](references/shapes.md)

## 6. Run the fit check

### Put R in the rows and the shapes in the columns, with `CURRENT` always one of them
A cell is ✅ or ❌. Explain each ❌ in Notes under the table, with the run that shows it. A flagged part is ❌ until a spike clears it. Alternatives inside one part get a table of their own.

IF the work spans several Modules or projects:
### Mark each top-level R twice per shape
Addressed is ✅, ⚠️, or ❌ for whether a part speaks to the R. Answered is ✅ or ❌ for whether its how is traced. A Gaps table under it names each missing part and its sub-Rs.

### Take what each Module does from its own `Capabilities.md` and `UX.md`
Each Module's orchestrator owns them, so every shape gives each of their lines a home. Ask the orchestrator whose files miss what its Users have today to write it there first, per /board.
Never: a list of Capabilities you gathered yourself.

### Size the shape by R0's answers
A case that happens rarely, or matters for a week, earns the smallest shape that covers it. A shape bigger than R0's answers carry fails the fit check.
Example: a picture that is needed twice a year is kept small and deleted on a schedule, and gets no new storage system.

IF a shape passes every R but still feels wrong, to you or to the Architect at review:
### Name the missing R and run the fit check again

IF no shape has ✅ at every R:
### Find the one fact on which each ❌ rests, and get a shape that doesn't need it
Never: the first shape that works, an R reworded until a shape fits it, or a ❌ at something Users have, told as a cost.

## 7. Spike each unknown

IF how a part works is unknown, or it judges records, or it rests on another program:
### Settle it with a spike before the part is picked, as [spikes.md](references/spikes.md) says
Run a part on real records, or in the real program, also when you feel sure of it.

## 8. Pick the shape by the fit check

### Test the picked shape with these questions
- Which System, table, setting, or step can go, with every R still true? Take it out.
- Does each fact and each Capability have one owner, and each action one call?
- Does each System encapsulate its own details, also those of one integration, harness, or caller?
- Is there anything that no R asks for? Take it out, also a good one.

## 9. Split off only a part that has to stand apart

### Keep the whole work in one thread
One design holds it, built by one builder in one commit, also when it is ambitious.

IF one part blocks other agents or has to come first, is critical while the rest is not, is reviewed differently, or needs a prototype while the rest is settled:
### File that part as a thread of its own with /triage
It takes its Rs and its part of the shape, and its own labels and task, and runs every step after this one in its own thread.
A change to what a User sees or does by more than a label is such a part: a builder shows the Architect its prototype, and once he picks one, the thread goes to build with no design review. Its thread holds only what he picks. The system work, the whole frontend included, stays here, so only his pick waits on him.

## 10. Keep the documents current

### Update every document a change touches, in the same turn
The frame, `shaping.md`, the spikes, and the design say the same. Show every R, every part and sub-part, and every alternative, and put 🟡 on each table cell that changed since the last pass.

## 11. Hand the shape to /write-design

### Label the thread `stage=design` and hand the picked shape to /write-design
Transient shaping files stay in the Scratchpad and are never committed to git.

IF an architect of the project writes its designs:
### Assign the thread to them, as /board says

IF a Capability change turns up that the source did not request:
### File it as a thread of its own at triage with /triage
The work in motion goes on without it.
