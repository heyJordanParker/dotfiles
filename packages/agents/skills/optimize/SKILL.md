---
name: optimize
description: Make code fast, whether a User or an Agent waits on it, by measuring the whole run and deleting the work that limits it. Use when the task is to make something fast, such as a test, a build, CI, a Hook, a command, or a User's Process.
---

# Optimize

Fast means Jakob Nielsen's response-time limits, for whoever waits, in seconds as /benchmark counts them:
- 0.1 s for what runs on every tool call or keystroke, such as a Hook, a command, or a click.
- 1 s for what runs on every edit, such as one test, one test file, or a lint of the changed files.
- 10 s for what runs once per iteration, such as the full suite, a build, CI, or a User's longest Process.

Jordan set the most two of them may ever take:
- 90 s for a full test suite, every kind of test in it. Under it, keep making the suite faster toward the 10 s.
- 2 minutes for everything one agent checks by hand before it has its answer.

Fix what makes the run slow.
Never: a check, a script, or a time limit, in any unit, that stops or fails a slow run whose tests pass, or a test or check dropped, moved later, or run less often to meet the number.

IF a program or a test can hang or never end:
### Stop it only once it can't finish
- **It hangs:** its processor time, and that of the programs it started, has not grown for 10 minutes. A shorter limit stops a program that waits for a server at work.
- **It never ends:** it used many times the processor seconds of its slowest correct run, as `ulimit -t` counts them.

IF a test runner stops each test after some clock seconds:
### Keep that limit short, and run only the tests it stopped once more, all at once, with 2 minutes
The short limit shows a builder at once that a test waits for what never comes. It also stops a correct test on a busy computer, and the second run lets that one pass.
Never: a second run for a test that failed for any other reason.

IF a stopped test passes the second time in less than the short limit:
### Treat it as a failed test, and find what it waited for
A slow computer did not stop it, unless the other tests slowed as much between the two runs. It waits for something that comes only sometimes, and so will the User.

IF a User hit slowness that a test has to keep away:
### Compare the processor time of that one call
Example: a search over a long name froze the page, so its test measures that search alone.

Measure only an Architecture that is sound. When the Architecture makes the slow work exist at all, change it so the work never runs, with /principle-solve-the-root-cause, and skip the measuring.

## 1. Measure the whole run the way its waiter sees it with /benchmark

## 2. Name the limiter from the measurement

## 3. Fix the limiter in Brendan Gregg's order: don't do it, do it less, do it cheaper
Change whatever the limiter lives in, the Architecture included, such as a file, a Public API, or a database shape.

## 4. Measure again, and repeat from step 2 until the run is under its limit
