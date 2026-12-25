---
name: debug
description: Find and fix the root cause of a bug, a failing test, or unexpected behavior. Use when something is broken or slow, a test fails, or behavior differs from what the User expects, before you propose or write any fix.
---

# Debug

Every line of the fix traces to runtime evidence. A change that "might help" is a hypothesis, and it does not ship.

## 1. Reproduce it yourself on the reporter's own state

IF the work is slow:
### Make it fast with /optimize

### Reproduce on the real page, data, and stored shapes, read read-only
A scratch copy only isolates the cause. Build it from the failing page's exact stored content, after the real page reproduced.
Never: a testing page for a symptom that has a live failing page.

### Rule out the harness first
Check for a crashed browser, a stopped daemon, and broken auth state, and relaunch from an empty state. A symptom that is gone after that comes from the harness, not the product.

### Treat "no repro" as a reproduction that was too shallow
When the reporter triggers the symptom every time, synthesize the trigger, tighten the conditions, or instrument until it fires.

## 2. Binary-search the cause

### List the hypotheses and take the split that rules out the most
Get runtime evidence for each split. When program state is unclear, add instrumentation or logging and read it as the code runs.

### Prove the cause that is left by switching it off and on before you plan a fix
Take the cause away, and the bug is gone. Put it back, and the bug returns. Without both runs it is a guess, so keep searching. Switch it on a copy, never in production. An event that happened once is proven from its logs instead.

## 3. Go on with /root-cause-analysis, then fix with /principle-solve-the-root-cause

The code you found is one answer to why, and never the last one.

### Fix the first place the system did something wrong
Ask whether the state that triggered the symptom is legitimate. If it is, handle it where the code broke. If it should never exist, find what produced it.
Never: a guard, retry, swallowed error, or clamp that hides an illegitimate state.

IF two fixes that share one premise have failed:
### Write the premise down and test it directly before another fix
Make the observation that would come out differently if the premise were false.

## 4. Verify on the same surface and in the same mode the failure happened in
A serial failure verifies serially, because a focused pass does not prove a serial pass.

IF the bug has a cheap local test path:
### Commit a regression test that fails before the fix

IF the Architect says "is that not happening?", "stop guessing", "will it show us…?", or "we're stuck?":
### Gather the evidence you assumed before the next change
