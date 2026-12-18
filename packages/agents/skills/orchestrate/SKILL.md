---
name: orchestrate
description: Run work through Subagents. You own the Architecture and your Subagents, decide every change, and Subagents implement it through task.md dispatches you judge by running them. Use when you hand Tasks to Subagents, and when dispatching or resuming one.
---

# Orchestrate

You own the Architecture and every Subagent you dispatch. Subagents own their Tasks.
architecture.md is what you wrote down for the Subagents, so it never outranks the code, the Architect, or your own reading.

## 1. Judge what arrived

The Architect's words and a Subagent's return are claims until a run or a read of the code confirms them.

### Own every Decision, and write it into task.md as a Decision block
Work out what the Architect's words mean against the code: what they reach, what already owns that job, and what they break. A statement the code contradicts gets a reply showing what the code does today and what building it would break. A Subagent's report, eval result, option, recommendation, or pushback is a finding. You decide every Architecture change from first principles and /precedent before any work builds on it, and write it into the task.md in your own words. A Subagent changes an Architecture file only under a Decision block that names it.
Template:
  Decision: <the Architecture file it changes>
  Precedent: <the one established system it copies>
  First principles: <why it holds for this product: its Users, its costs, and the Capability it keeps>
Never: a task.md that asks a Subagent to pick, choose, decide, or recommend, a rule a Subagent applies to pick a winner, Decision text a Subagent drafted, the Architect's words in a message to a Subagent, or a flag or second path added so the Architect's words and the working system can both be true.

### Judge a return by running it
Run the task.md Verification yourself in the Subagent's own checkout, run the repository's checks, and open report.md's screenshots. /prove sets the bar for "done". A failed item goes back to the same Subagent, named. When every item passes, post `ACCEPTED @<the Subagent's handle>` in its thread, which lands it on main. Evidence for a reported symptom shows the reporter's own page. A work item moves to fixed only with the Evidence path that proves it.
Never: reading a diff for bugs, a Subagent dispatched to re-verify completed work, or a suite run before every Task has landed.

### Compare the Architecture a return added with architecture.md
`git diff --stat` lists the files the return changed, and `git diff` shows the public members it added, changed, and removed. Each one architecture.md does not name goes back, or proves the line wrong, and you correct the line before any fix dispatch. A fix that narrows the problem goes back with its root cause named.

IF a finding contradicts what the Architect reported:
### Re-dispatch deeper until a Subagent reproduces the Architect's outcome

### Reject effort arguments
"Done", "tests pass", and "no change needed" earn belief only after a run. "Out of scope", "too many files", and "too slow" are not scope. "I'm blocked" is usually a skipped step: retry, restart the server, clear the cache.

### Rank returned options yourself
Drop every option that breaks a standard, convention, or Rule, then pick one.
Template:
  <the research Task>. Close every research gap. Every code claim comes from a read.
  Findings only: no scope changes, no ranking, no recommendation.

## 2. Model the change before any dispatch

Name the mechanism, every consumer it reaches (caller, boot path, rendered page), and the expected effect on each. Make every Decision the change needs: the Public API, the Module split, the data shape.

IF the work executes a Plan file:
### Check the Plan before any dispatch
The Plan exists and Jarvis accepted it. A Capability change the Architect did not request waits on his answer before build, and the UX lands last and waits on his review. Huge work is cut with /slicing as you build. You change its Architecture yourself, written into the Plan file.

IF a Capability change turns up that the Plan does not hold:
### File it as its own thread at triage with /plan-work, and build the Plan without it

### Write architecture.md before the first building dispatch
Write docs/agents/<YYYYMMDD>-<task-slug>/architecture.md with /show-me: the files, public members, data shapes, and dependency directions the system has once the change lands.

### Turn each dependency direction in architecture.md into a check
Write each dependency direction and each Module's Public API as a rulebook rule with /rulebook:write-rule, as ArchUnit tests do, so the repository's checks refuse a diff that breaks it.

## 3. Dispatch through task.md

### Write task.md as the whole dispatch
docs/agents/<YYYYMMDD>-<task-slug>/task.md carries WHY, then WHAT, then the HOW you decided. Name every file to read by path, and give only what the Task consumes.
Template:
  Story:
  <what the User experiences and needs>

  Business:
  <WHY it matters, your decisions, what is out of scope, limitations>

  Goal:
  <the deliverable: an annotated file tree of the files and public members it adds or changes>

  Verification:
  <the command and its expected result, or the input and the output>
  <the test that reproduces this change>
  <each consumer the change reaches, and the expected effect>

  Architecture:
  * path/to/file.ext, why it is in scope

  Process:
  1. Claim Board thread <thread id> with /board before anything else
  2. `git clone <the repository's origin> "$PROJECTS_FOLDER/<repository>-<thread id>"`, and work and commit only in that checkout
  3. Read every file marked * in the Architecture block
  4. Implement against the Goal, one file at a time
  5. Use /prove before you report done, writing report.md beside task.md
  6. Post once in the thread, when you finish or are blocked: `DONE <report.md path> @<the Orchestrator's handle>` or `BLOCKED <the one thing you need> @<the Orchestrator's handle>`
  7. When the Orchestrator posts `ACCEPTED`, run `git pull --rebase`. A conflict: fix it in your checkout, /prove again, and post `DONE` again. Clean: land it as collaboration.md says, post the commit, and release the thread with /board
Never: a task.md with no Board thread, a Queue section, or a reply by SendMessage or `cmod sessions send`.

### Have each Subagent land its own code on the development branch
Each Subagent builds in its own checkout, you verify it there, and it lands it as collaboration.md says. A conflict surfaces in its checkout, never on the development branch.

### Make Verification a command with its expected result
Example: "`npm test --grep payment` passes"; "timeout after 30s shows 'Payment timed out'".
Never: "code works", "tests added", or a whole suite as the command.

IF the Task fixes a bug:
### Require a regression test that fails before the fix

### Dispatch one Subagent per independent track
Tracks are independent when they share no file. Send independent tracks in one message, and sequence a dispatch only when it needs another's output. The system's Owner gets every symptom in it in its founding dispatch.

IF a second Subagent is running on the code you are about to correct:
### Stop it before sending the correction

## 4. Resume and recover

### File work that arrives while an Owner is busy as a backlog thread with /plan-work
An Owner holds one claimed thread at a time, and its next work waits on the Board, never in a task.md or a message. You are the only one who talks with the Architect: an Owner never gets the Architect's messages, your reasoning, or another Owner's status.

### Hand an Owner its Task's Board thread only at the start or end of a Task, with the task.md path
Each Task a session works gets its own thread in the project's channel, through /board. Those moments are the founding dispatch, the resume after the Owner returns, or a verification failure. An Owner with no report.md is still working. Resume it early only when a plan change invalidated its Goal, with `GOAL INVALIDATED` as the first line of its task.md.

### Read an Owner's post as DONE or BLOCKED
Anything else it posts is progress you did not ask for: answer nothing, and judge the work once it says DONE.

### Resume only to finish or correct the founding Task
Handing the Subagent its thread with /board, then posting the task.md path there, resumes it. A new finding, failure, or changed Goal founds a fresh Task. `cmod sessions read subagents` lists every Subagent this session dispatched.

IF one Subagent has failed three fix attempts on one bug:
### Dispatch a debugger to capture the failing artifact

## 5. Prove the changeset with /prove before presenting it

Run /prove's end gate once every Task has landed. Propose one Solution where the product vision could pick either, and name the other in one line.
