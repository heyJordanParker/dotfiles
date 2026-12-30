---
name: shift-left
description: Step back from a symptom, inspect the whole system from first principles and system precedent, and find the upstream fix instead of patching the current state. Use when asked to shift left or before fixing a recurring problem.
---

# Shift left

Do not patch the symptom or clean up the bad state one case at a time. Step back and inspect the whole system upstream.

## 1. Question whether the thing should exist
Ask if we are doing the right work at all, or if a script, step, guard, or workaround only exists to cope with an earlier bad decision.

## 2. Inspect the whole system from first principles
Set aside today's code, scripts, and habits. Write down what the system actually needs to be true, which one place owns each fact, and what is fundamentally wrong upstream.

## 3. Compare against one system or human precedent
Name the one modern system or normal engineering team practice that solves this whole problem. Call out anything bespoke, duplicated, or patched on.

## 4. Find the upstream decision that causes the class of failure
Trace the symptom back to the architecture, design, or process decision that allows it to happen in the first place.

## 5. Name the upstream fix in plain words
Propose the change that removes the cause once so agents stop hitting it. Use plain, direct language with standard engineering terms, never mannered prose or invented jargon.
