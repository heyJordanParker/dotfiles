---
name: check-proof
description: Check that a builder's Proof is sufficient against its accepted design, by reading its Evidence. Use at the Pipeline's step 7, when a builder posts DONE for a build. A prototype is checked with /prototype.
---

# Check the Proof

- The builder verified its own work and pushed it. You judge whether what it posted shows that, and you run nothing the builder ran.
- The Architect role runs this. An Orchestrator that holds both roles goes straight on to /spot-check.

## 1. Compare each line of the design files with its Evidence

Label the thread `stage=verify`. `git diff` of `Capabilities.md` and `UX.md` over the pushed commits shows each line the work made true, and design.md holds the Done when. Each of these lines needs all of these:
- Evidence made after the builder's last edit.
- Evidence that shows what the line claims. Open every screenshot, because one that shows the failure kills the claim.
- The full suite's time, before the change and after it. A Proof with no time, or with a suite or a product that got slower, sends it back, also when a new thread holds the slowness.
- For a reported symptom, Evidence from the reporter's own page, made by doing what the reporter was doing. One that leaves out a part of it sends the work back.
- For a changed screen, a picture of each state a User can reach, the pointer on a row included, beside its Precedent's. A defect you see in one, or a state with no picture, sends it back.

### Compare the product with the files both ways, and with his words where no line holds them
Each of these sends the work back, also when every other line passes:
- a line of this work that is still marked
- something a User can now do or see that the accepted design does not name, also when the work wrote a line for it
- a sentence of the thread's Source that no line and no other thread holds, and the work does not do

## 2. Compare the Architecture the work added with its design

`git diff --stat` over the pushed commits lists the files, and `git diff` shows the public members they added, changed, and removed. One that design.md, or the brief's architecture.md, does not name goes back, or proves that file wrong, and then you correct the file. A fix that narrows the problem goes back with its root cause named.
What the design replaces is gone from the code and from the stored data. One that is still there goes back, also behind a translation. Only an old name a User types or opens, such as a link, is translated, once, where it comes in.
Never: reading the diff for bugs.

## 3. Pass it on, or send it back

IF a line falls short:
### Send the thread back to the same builder at `stage=build`
Name each line and what its Evidence lacks, assign the thread to the builder, and @mention it. When it is the same failure as last time, with the same first error, say so, and the builder starts with /debug. Otherwise it runs /build from step 2.

IF every line holds:
### Say so in a reply under the DONE post

Next: the Orchestrator runs /spot-check.
