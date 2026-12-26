---
name: prove
description: Show that work does what it should, by using it the way its User does. Use before you say that anything is done, fixed, or passes.
---

# Prove it

## 1. List what you claim
That is each line under "Verification" and "Done when" in the design, each Capability you made true, and everything that calls what you changed. Search for the callers, and for each name you removed.

## 2. Run the whole test suite, and write down its time, as /benchmark counts it, beside the time before your change

IF it got slower:
### Make it as fast as before, because the work is unfinished

## 3. Use the work as the User does, on real data
Use the project's `verify` skill, or /test-website and /test-app. Take a picture of each state, and put it beside the same screen of its Precedent.

IF the project has no `verify` skill:
### Make one with /create-verification

## 4. Look at each result as if somebody else had made it

IF a result shows a fault:
### Fix it, and never report it as a remark

## 5. Write what you saw into the thread, closed under `<details>`
That is the input, the output, the pictures, and what you did not check.
