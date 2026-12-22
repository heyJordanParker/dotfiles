---
paths:
  - "**/docs/plans/*.md"
---

A Plan is Shape Up's pitch for one piece of work: the shaped Solution the build runs from.
It places the system first, then its Capabilities, then their Users, then the UX, as the
Module's four files do. For an Architectural Goal, the developer working on the codebase is
the User.

### Solve every open Problem before writing the Plan with /principle-work-backwards
Research it, find a Solution, and try to break it. Fix what breaks and try again until you can't break it. A Plan under review lives on the branch `plan/<thread id>`, as /write-plan says, and lands here with the Builder's work once Jarvis accepts it.

### Write the Plan in this shape
The Modules section lists every Module the work touches, with its Capabilities and dependencies, so an overlap shows before the build. Each changes section is a diff of the Module file it changes, or `none`, so each decision's Owner reads its part.
Template:
  # <Plan name>

  ## Problem
  <what the system does today, who it hurts, and the thread's Source>

  ## Modules
  - <each Module the work touches>: <the diff of its Module.md, or no change>
    - Capabilities: <each of its Capabilities.md lines the work touches>
    - Depends on: <each Module it uses once the work ships>
  Overlaps: <each Capability or fact two Modules claim, and the one that owns it now, or none>

  ## Capability changes
  <the diff of each Capabilities.md the work changes, or none>

  ## UX changes
  <the diff of each UX.md the work changes, or none>

  ## Precedent
  <the one system Precedent the work copies, from the Module's Precedent.md, and each deviation>

  ## Architecture
  <the data, Public API, and files it adds, moves, or deletes; the system, front end included, lands first and the UX last>

  ## Verification
  <one check at the core of each system the Plan changes, with its command and expected result>

  ## Done when
  <each outcome that is true for the User once the work ships, with the command that shows it>

### Keep code to snippets
A code block holds ten lines or fewer.
Never: full implementations or line-by-line instructions.
