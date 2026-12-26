---
name: prove
description: Show that work does what it should, by using it the way its User does. Use before you say that anything is done, fixed, or passes.
---

# Prove it

## 1. List what the work has to show
That is each sentence the Architect wrote in the thread's source, each line under "Verification" and "Done when" in the design, each Capability you made true, and everything that calls what you changed. Search for the callers, and for each name you removed.

### Compare the work with the design, both ways
Build what the design has and the work doesn't, and take out what the work has and the design doesn't. What the work replaces is gone, and no line of this work is still marked `(not built)`.

## 2. Run the whole test suite, and write down its time, as /benchmark counts it, beside the time before your change

IF it got slower:
### Make it as fast as before, because the work is unfinished

## 3. Use the work as the User does, on real data
Use the project's `verify` skill, or /test-website and /test-app. Take a picture of each state a User can reach, and put it beside the same screen of its Precedent. A reported fault is shown gone where it was reported, by doing all that the reporter was doing.

IF the project has no `verify` skill:
### Make one with /create-verification

## 4. Look at each result as if somebody else had made it

IF a result shows a fault:
### Fix it, and never report it as a remark

## 5. Write what you saw into the thread, closed under `<details>`
Under each thing from step 1 stands what shows it, from after your last change: the input and the output, a picture, or a number. Then comes what you did not check. Nobody goes through it again after you.
