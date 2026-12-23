---
name: optimize
description: Make code fast, whether a User or an Agent waits on it, by measuring the whole run and deleting the work that limits it. Use when the task is to make something fast, such as a test, a build, CI, a Hook, a command, or a User's Process.
---

# Optimize

Fast means Jakob Nielsen's response-time limits, for whoever waits:
- 0.1 s for what runs on every tool call or keystroke, such as a Hook, a command, or a click.
- 1 s for what runs on every edit, such as one test, one test file, or a lint of the changed files.
- 10 s for what runs once per iteration, such as the full suite, a build, CI, or a User's longest Process.

Jordan set the most two of them may ever take:
- 90 s for a full test suite, every kind of test in it. Under it, keep making the suite faster toward the 10 s.
- 2 minutes for everything one agent checks by hand before it has its answer.

Fix what makes the run slow.
Never: a check, a script, or a time limit that stops or fails a slow run whose tests pass, or a test or check dropped, moved later, or run less often to meet the number.

Measure only an Architecture that is sound. When the Architecture makes the slow work exist at all, change it so the work never runs, with /principle-solve-the-root-cause, and skip the measuring.

## 1. Measure the whole run the way its waiter sees it with /benchmark

## 2. Name the limiter from the measurement

## 3. Fix the limiter in Brendan Gregg's order: don't do it, do it less, do it cheaper
Change whatever the limiter lives in, the Architecture included, such as a file, a Public API, or a database shape.

## 4. Measure again, and repeat from step 2 until the run is under its limit
