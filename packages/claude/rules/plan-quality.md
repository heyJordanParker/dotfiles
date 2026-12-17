---
paths:
  - "**/docs/plans/*.md"
---

A Plan is Shape Up's pitch for one piece of work: the shaped Solution the build runs from. It
opens with a Frame written as a User Story: who the Plan serves, the experience they need,
and the Capabilities they use. For an Architectural Goal, the developer working on the
codebase is the User in the story.

A Goal is a User Goal or an Architectural Goal. Each Goal holds the Problems in its way, and
each Problem holds one specific Solution, named by the Capabilities and UX it changes.

### Solve every open Problem before writing the Plan with /principle-work-backwards
Research it, find a Solution, and try to break it. Fix what breaks and try again until you can't break it. The Plan is drafted in its Board thread and lands here once Jarvis accepts it.

### Write the Plan in this shape
Template:
  # <Plan name>

  <the User Story: who the Plan serves, the experience they need, and the Capabilities they use>

  ## Goal: <a User Goal or an Architectural Goal>
  ### Problem: <what stops the Goal, as a Capability or the Architecture>
  Solution: <the Capability lines and UX lines it adds, changes, or removes>

  ## Architecture
  <its one system Precedent, the data and Public API it adds or changes, and what it deletes>

  ## Rabbit holes
  <each unknown cleared before build, and what the research found>

  ## No-gos
  <what this work will not do>

  ## Landing order
  <the system, front end included, first; the UX last>

  ## Verification
  <the commands and User paths that prove it, each with its expected result>

### Mark a Capability change the Architect did not request
Write `(waits on the Architect)` after its Solution. It is built only after his answer.

### Keep code to snippets
A code block holds ten lines or fewer.
Never: full implementations or line-by-line instructions.
