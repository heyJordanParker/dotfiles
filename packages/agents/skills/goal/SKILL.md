---
name: goal
description: Keep an outcome the Architect called a goal as one thread, with the work that reaches it. Use when he says "set a goal", when a thread serves one, and when a goal's state may have changed.
---

# A goal

- Precedent: a Linear project.
- Only the Architect sets, changes, or drops a goal, in words. It is the outcome he wants to see.
- What an agent measures on the way stays in the work's own thread, and reaching it closes nothing.

IF he sets a goal:
### Post it as one thread in the channel of the project that reaches it, or in `parkerlabs` when several do
The orchestrator who answers for it writes it. Fill in this Template, with a number only when he gave one:

  cmod board post <channel> "<text>" --label status=on-track

  Goal: <the outcome, in his words>
  Source: <his exact words>
  Done when: <each thing he will see or feel change>
  Threads: <each thread that serves it, and what it gives>

### Plan the whole way to it with /write-design, and file each thread with /triage, labeled `goal=<this thread>`
Each "Done when" has a thread that reaches it.

IF something about it changes:
### Post how far his outcome is, and set `status`
`on-track` when all of it moves, and `at-risk` when a thread of it is late, blocked, or missing.

IF each "Done when" looks true to you:
### Look at the result as he will, show it, and set `status=done`

IF he drops it:
### Quote him, and set `status=done`
