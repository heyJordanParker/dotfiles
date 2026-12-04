---
name: prove
description: Prove work is done by running it the way the User does, and write the Evidence. TRIGGER before reporting a Task complete, writing report.md, presenting a changeset, or claiming fixed, passing, or pre-existing. DO NOT TRIGGER while still implementing.
---

# Prove

- Proof is a run: a test, a command and its output, or the app driven the way the User drives it. Reading code proves nothing.
- Every claim in a report is false until its Evidence exists, and the report is written from the Evidence.
- The repository's verify Skill at `.claude/skills/verify/` launches the app and drives each Critical Path. /create-verification writes it when a repository has none.

## 1. List what the change reached

### List every claim, then every consumer of your diff
Each Verification item, each "fixed", and each "passes" is a claim. Run `trace diff --symbols` on your own files, `trace callers` on each changed symbol, and `trace grep` on each name you removed, across code, docs, scripts, and Hooks. Each consumer joins the list.

### Give every deleted Capability a new home
Name what each deleted or replaced file did and where that lives now. A Capability with no new home is a defect you fix now.

### Delete the second mechanism you just added
Your new method beside one that already did the job is a defect you fix now.

## 2. Run each claim

### Run one test by name while the code is red, then its whole file
Record the concrete input and the observed output.
Example: "POSTed `{email: a@b.co}` to `/api/v1/form-submit`; got 200; redirect to `/thanks`."
Never: "build succeeds", "types check", "logic is sound", or a confidence level in place of a run.

### Run every Critical Path the change reaches through the verify Skill
Screenshot each step the User takes, numbered in order, into the Evidence directory. A repository without `.claude/skills/verify/` gets one from /create-verification first.

### Look at every screenshot against the claim it backs
A screenshot that shows the failure kills the claim. Fix the work.

### Run the full suite once, at the end, before the changeset reaches the Architect
The Agent that presents the changeset runs it. A builder working under an Orchestrator runs only its own tests.

## 3. Report

### Keep the Task open while any gate you ran is red
Fix it, or report it unfinished with the command and its red output. The Orchestrator decides whether a failure came before the change.
Never: "unrelated", "existing failure", "was broken before", or progress reported as a pass.
Never: produce a before state, because the tree holds other Agents' uncommitted work.

### Write report.md in the Evidence directory
docs/agents/<YYYYMMDD>-<task-slug>/report.md carries every claim with its input, its observed output, and its screenshot filenames. End with what was run start to finish and what was not.
