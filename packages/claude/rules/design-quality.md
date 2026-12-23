---
paths:
  - "**/docs/designs/*/design.md"
---

A design.md is Shape Up's pitch for one piece of work: the shaped Solution the build runs from.
It places the system first, then its Capabilities, then their Users, then the UX, as the
Module's four files do. For an Architectural Goal, the developer working on the codebase is
the User.

### Solve every open Problem before writing the design with /principle-work-backwards
Research it and find its Solution. Then check the design against the thread: every failure somebody hit is gone, every Capability it asks for is there, and the five questions below hold. When those three are true, the design is finished. A design under review lives on the branch `designs/<thread id>`, as /write-design says, and is committed here with the Builder's work once it is accepted.

### Answer the Architect's five questions on every change, at the top of `## Architecture`
Each answer is checked against the code and the Precedent's own docs. An answer that finds a hack changes the design before the design goes to review.
1. Does the Architecture copy one system Precedent, or is a part of it bespoke or taken from a second system?
2. Does each changed Module's Precedent still hold for the whole system once this ships?
3. With today's code set aside, what does the work need from first principles: which facts, each stored once, and what is worked out from them?
4. Does today's Architecture support that, or does this work around it? Change the Architecture where it does not.
5. Does each action a caller wants have one simple call, with how it is done decided inside? Join calls that differ only in how or when they work, and split one that does several actions.
Example: a web app that folds replies while the Board keeps one read mark per thread works around the Board, so the Board's read record changes first.

### Write the design in this shape
Each Module the work changes gets one section, so its Capabilities, its Precedent, and its API changes are read together, and an overlap shows before the build. Each part is a diff of the Module file it changes, or `none`.
Template:
  # <Design name>

  ## Problem
  <the thread's Problem line: who needs it, how often, until when, and what the business loses without it, then what the system does today, and the Source.>

  ### Cause   <- only in a design that fixes a bug, and before anything is planned on it
  <what makes the bug happen>
  With it taken away: <the run you made, and that the bug is gone>
  With it back: <the run you made, and that the bug returns>
  <- a cause read in the code and not run is a guess, so find the right one with /debug
  <- an event that happened once: its logs, in place of the two runs
  <- a mistake a Prompt caused: the lines that caused it, as /remember step 1 finds them, in place of the two runs

  ## <Module>   <- one section per Module the work changes
  ### Capabilities
  <every line of its Capabilities.md, with the changes as a diff>
  ### Precedent
  <the one established system it copies whole, from its Precedent.md, and each deviation>
  ### API changes
  <every call its Users end up with, as the whole Public API list of Module.md with the changes as a diff, or none when no call changes>
  ### Depends on
  <each Module it uses once the work ships>

  ## Overlaps
  <each Capability, fact, or decision two Modules claim, another project's Module included, and the one that owns it now, or none>

  ## UX changes
  <the diff of each UX.md the work changes, or none>

  ## Architecture
  <how the Modules fit together: the data and files the work adds, moves, or deletes; each Decision it adds or replaces, with its whole text; the system, front end included, is pushed first and the UX last>

  ## Verification
  <one check at the core of each system the design changes, with its command and expected result. For a changed Prompt, where its output is seen and what that shows when it holds, as /remember step 5 says, and never a session started to test it>

  ## Done when
  <each outcome the User gets, with the command that shows it before the release>

  ## Revisions
  <one line per revision: what it changed>

### Keep code to snippets
A code block holds ten lines or fewer.
Never: full implementations or line-by-line instructions.
