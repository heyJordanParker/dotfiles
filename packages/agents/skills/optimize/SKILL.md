---
name: optimize
description: Make something fast that a User or an agent waits for, such as a screen, a command, a test suite, or a build. Use when something is slow, and before you report a speed.
---

# Make it fast

How long somebody may wait, in seconds as /benchmark counts them:

- 0.1 seconds for a key, a click, or a command.
- 1 second for one test, or a check after an edit.
- 10 seconds for a whole build or suite.
- The Architect's outer limit: 90 seconds for a full test suite, and 2 minutes for all an agent checks by hand.

## 1. Ask whether the work has to happen at all
Often the Architecture makes it necessary, and another one doesn't. Change that first.

## 2. Measure the whole wait, as the one who waits sees it, then each step of it
/benchmark says how, and how to find what limits it.

## 3. Change what limits it
Don't do it, else do it once, else do it cheaper.
Never: a check dropped, run less often, or stopped early, or more workers and a bigger machine before you know what limits it.

## 4. Measure again, several times, with /benchmark
Report the middle value, the range, and what limits it now.

IF it is not within its limit:
### Go back to step 2

IF a program or a test can hang or never end:
### Stop it only once it can't finish
It hangs when its processor time, with that of the programs it started, has not grown for 10 minutes. It never ends when it used many times the processor seconds of its slowest correct run, as `ulimit -t` counts them.

IF a test runner stops each test after some clock seconds:
### Keep that limit short, and run only the tests it stopped once more, all at once, with 2 minutes
A correct test on a busy computer then passes. One that passes the second time in less than the short limit has failed, unless the other tests got faster too: it waits for something that comes only sometimes, so find what.
