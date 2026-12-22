---
paths:
  - "**/docs/plans/*.md"
---

A Plan is Shape Up's pitch for one piece of work: the shaped Solution the build runs from.
It places the system first, then its Capabilities, then their Users, then the UX, as the
Module's four files do. For an Architectural Goal, the developer working on the codebase is
the User.

### Solve every open Problem before writing the Plan with /principle-work-backwards
Research it, find a Solution, and try to break it. Fix what breaks and try again until you can't break it. A Plan under review lives on the branch `plan/<thread id>`, as /write-plan says, and is committed here with the Builder's work once Jarvis accepts it.

### Write the Plan in this shape
Each Module the work changes gets one section, so its Capabilities, its Precedent, and its API changes are read together, and an overlap shows before the build. Each part is a diff of the Module file it changes, or `none`.
Template:
  # <Plan name>

  ## Problem
  <the thread's Problem line: who needs it, how often, until when, and what the business loses without it, then what the system does today, and the Source>

  ## <Module>   <- one section per Module the work changes
  ### Capabilities
  <every line of its Capabilities.md, with the changes as a diff>
  ### Precedent
  <the one established system it copies whole, from its Precedent.md, and each deviation>
  ### API changes
  <the diff of its Public API in Module.md, or none>
  ### Depends on
  <each Module it uses once the work ships>

  ## Overlaps
  <each Capability or fact two Modules claim, and the one that owns it now, or none>

  ## UX changes
  <the diff of each UX.md the work changes, or none>

  ## Architecture
  <how the Modules fit together: the data and files the work adds, moves, or deletes; the system, front end included, is pushed first and the UX last>

  ## Verification
  <one check at the core of each system the Plan changes, with its command and expected result>

  ## Done when
  <each outcome that is true for the User once the work ships, with the command that shows it>

### Keep code to snippets
A code block holds ten lines or fewer.
Never: full implementations or line-by-line instructions.
