---
name: critical-path
description: Measure the blast radius of a risky change, and make every action outside the repository undoable before you run it. Use before editing a file that 20 or more files import, and before any push, pull-request operation, deploy, production or shared-infrastructure change, paid run, or third-party upload.
---

# Critical Path

## 1. Measure the blast radius

Search for every caller and importer of what you are changing. Read the nearest CLAUDE.md for what it protects.

## 2. Make every action outside the repository undoable, then run it yourself

### Write down how you undo it before you run it
A deploy names the release it rolls back to. A production data change runs on a backup taken first. A delete proves nothing reads the file, from its callers and its access log, and keeps a copy until the next release.

### Run it, and post the command and its Evidence in the work's Board thread
The Owner runs the push, the deploy, the delete, or the install.
Never: a push, a deploy, a delete, or an install handed to the Architect for his yes.

IF the action changes existing data at scale, such as a backfill, a re-tag, or a list publish:
### Run it on at most 20 items first, and ask the Architect to look at them before the rest
An Agent misjudges what good output looks like, and the whole run spends a day and a budget before anyone sees one result.

IF the action spends money he has not approved, such as a paid CI run, a paid API, or a new subscription:
### Ask the Architect in the thread with /board before you run it

IF the action is a run the business pays for, such as training a model on a rented machine:
### Look at what its cheapest part produces before you pay for the rest
Write in the thread what the last run produced, what this run changes, and why that change gives a better result. A run that ends with no error can still produce nothing anyone can use, so judge what came out, never only that it ran. When the cheap part fails the way the last run failed, stop, and change the work before you spend more.
Example: before 40,000 letters are printed, one is printed and read.

### Never bypass safety checks
Never: `--no-gpg-sign` to get past a guard.

### Find the root cause of an obstacle instead of deleting it
Unfamiliar files, branches, and locks are another Agent's work in progress until you trace them.

## 3. Prove the dependent Capability held with /prove
