---
name: principle-solve-the-root-cause
description: "Apply when something fails, runs slow, a check refuses correct work, or a fix starts to work around the code instead of changing it. Ask why until the answer is an Architecture decision, and fix it there."
user-invocable: false
---

# Solve the Root Cause

A hack fixes the place where a failure shows and leaves its cause to fail again. Agents copy the hack, so it multiplies.

- Ask why until the answer is a decision in the Architecture or in how we work. "The code worked that way" is never the last answer. /root-cause-analysis runs the Process.
- Fix the cause once, at the layer that owns it, so every failure it produces is gone. Take out each part of the fix that answers no failure someone hit or reproduced.
- When the Architecture itself causes the failure or the slow work, change it so the Problem cannot happen, wherever that is possible and sensible. Measuring belongs to optimizing an Architecture that is sound.
  Example: a draft synced to the server on every keystroke moves to local state, so no measurement of the sync is needed.
- A guard, a retry, a fallback, a special case, or a flag that hides the failing state is a hack.
- A wait, a timer, or a test change that stops the failure from showing is a hack.
- A broken check is a failure like any other. Its owner fixes it, redesigns it, or removes it at once. When a check refuses your correct work, @mention its owner in your thread with the call it refused. The dotfiles orchestrator owns every rule named `global/`, and a project's orchestrator owns that project's rules and tests.
  Never: a broken check that is silenced, skipped, or gone around.
- More threads, workers, memory, or a bigger machine that hides slow work is a hack. /optimize finds what limits it and deletes it.
  Never: "raise the thread count", "add workers", "about 3 hours instead of 7" before /optimize names the limiter.

Related: principle-code-sets-the-pattern, principle-own-the-outcome.
