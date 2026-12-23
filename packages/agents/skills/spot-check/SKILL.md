---
name: spot-check
description: Spot check pushed work whose Proof is sufficient, then close its thread. Use at the Pipeline's step 8, once /check-proof passed.
---

# Spot Check

- This is a safety net. The builder's verification stands, and you repeat none of it.

## 1. Pick what to check

Pick what you doubt, and what would hurt Users most if the Proof is wrong. No count is set.

## 2. Check it the way the User does

Run it on the pushed code, from another device through cmod sessions, in a headless browser, or in Jordan's own browser through `ardia browse`. A project's verify Skill drives its Critical Paths.
Never: the builder's whole verification run again, a Subagent sent to verify it again, or a wait on Jordan to test.

### Have your answer within the limit /optimize sets for checks by hand
When it takes longer, find what the walk waits on with /optimize, and fix that or file it with /triage. Run checks that share nothing at the same time.
Never: one slow walk counted as several short checks.

## 3. Close the thread, or send it back

IF a check fails:
### Send the thread back to the same builder at `stage=build`, with the run
The builder runs /build from step 2.

IF it holds:
### Complete the thread with /board, in the same turn

This is the last step. A release is a task of its own.
Next: take the next thread with /triage.
