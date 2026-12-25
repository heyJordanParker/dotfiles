---
name: orchestrate
description: Run work through Subagents. You own the Architecture and your Subagents, decide every change, and Subagents implement it from briefs in their Board threads, whose Proof you check. Use when you hand Tasks to Subagents, and when dispatching or resuming one.
---

# Orchestrate

You own the Architecture and every Subagent you dispatch. Subagents own their Tasks.
architecture.md is what you wrote down for the Subagents, so it never outranks the code, the Architect, or your own reading.

## 1. Judge what arrived

The Architect's words and a Subagent's return are claims until a run or a read of the code confirms them.

### Own every Decision, and write it into the brief as a Decision block
Work out what the Architect's words mean against the code: what they reach, what already owns that job, and what they break. A statement the code contradicts gets a reply showing what the code does today and what building it would break. A Subagent's report, eval result, option, recommendation, or pushback is a finding. You decide every Architecture change from first principles and /precedent before any work builds on it, and write it into the brief under the Architect's words, which the thread's Source quotes whole. A Subagent changes an Architecture file only under a Decision block that names it.
Template:
  Decision: <the Architecture file it changes>
  Precedent: <the one established system it copies>
  First principles: <why it holds for this product: its Users, its costs, and the Capability it keeps>
Never: a brief that asks a Subagent to pick, choose, decide, or recommend, a rule a Subagent applies to pick a winner, Decision text a Subagent drafted, the Architect's words restated in yours, or a flag or second path added so the Architect's words and the working system can both be true.

### Judge a build's DONE post with /check-proof, then /spot-check, and a prototype's with /prototype
A build's Subagent verified its own work and pushed it. A failed item goes back to the same Subagent, named.

IF a finding contradicts what the Architect reported:
### Re-dispatch deeper until a Subagent reproduces the Architect's outcome

### Reject effort arguments
Believe "done", "tests pass", and "no change needed" only after a run. "Out of scope", "too many files", and "too slow" are not scope. "I'm blocked" is usually a skipped step: retry, restart the server, clear the cache.

### Rank returned options yourself
Drop every option that breaks a standard, convention, or Rule, then pick one.
Template:
  <the research Task>. Close every research gap. Every code claim comes from a read.
  Findings only: no scope changes, no ranking, no recommendation.

## 2. Model the change before any dispatch

Name the mechanism, every consumer it reaches (caller, boot path, rendered page), and the expected effect on each. Make every Decision the change needs: the Public API, the Module split, the data shape.

IF the work executes a design.md:
### Check the design before any dispatch
The design exists and is accepted. A Capability change the Architect did not request waits on his answer before build where roles.md makes it his, and the UX is pushed last and waits on his review. You change its Architecture yourself, written into design.md.

IF a Capability change turns up that the design does not hold:
### File it as its own thread at triage with /triage, and build the design without it

### Write architecture.md before the first building dispatch
Write docs/agents/<YYYYMMDD>-<task-slug>/architecture.md with /show-me: the files, public members, data shapes, and dependency directions the system has after the change.

### Turn each dependency direction in architecture.md into a check
Write each dependency direction and each Module's Public API as a rulebook rule with /rulebook:write-rule, as ArchUnit tests do, so the repository's checks refuse a diff that breaks it.

## 3. Dispatch through the thread's brief

### Write the brief as the thread's body, in /board's template, for one Task per /principle-rule-of-one
The body /board's template gives carries the WHY and the WHAT. Below it, the brief adds the HOW you decided. Name every file to read by path, and give only what the Task consumes.
Template:
  <the body /board's template gives>

  Goal:
  <the deliverable: an annotated file tree of the files and public members it adds or changes>

  Verification:
  <the command and its expected result, or the input and the output>
  <the test that reproduces this change>
  <each consumer the change reaches, and the expected effect>

  Architecture:
  * path/to/file.ext, why it is in scope

  Process:
  1. Move Board thread <thread id> to build and claim it with /board before anything else
  2. Work and commit only in your own worktree, on the branch that shares its name
  3. Read every file marked * in the Architecture block
  4. Build, prove, push, and hand over with /build
Never: a brief in a file, a queue, or a reply by SendMessage or `cmod sessions send`.

### Have each Subagent push its own code to the development branch
Each Subagent builds, verifies, and pushes from its own checkout, as collaboration.md says. A conflict surfaces in its checkout, never on the development branch.

### Make Verification a command with its expected result
Example: "`npm test --grep payment` passes"; "timeout after 30s shows 'Payment timed out'".
Never: "code works", "tests added", or a whole suite as the command.

IF the Task fixes a bug:
### Require a regression test that fails before the fix

### Dispatch one Subagent per independent track
Tracks are independent when they share no file. Send independent tracks in one message, and sequence a dispatch only when it needs another's output. The system's Owner gets every symptom in it in its first dispatch.

IF a second Subagent is running on the code you are about to correct:
### Stop it before sending the correction

## 4. Resume and recover

### File work that arrives while an Owner is busy as a backlog thread with /triage
Its next work waits on the Board, never in a file or a message. You are the only one who talks with the Architect. An Owner reads the Architect's words in its thread's Source, and never gets your reasoning or another Owner's status.

### Hand an Owner its Task's Board thread only at the start or end of a Task
Each Task a session works gets its own thread in the project's channel, through /board. Those moments are the first dispatch, the resume after the Owner returns, or a verification failure. An Owner that has not posted DONE is still working. Resume it early only when a design change invalidated its Goal, with a `GOAL INVALIDATED` post in its thread.

### Read an Owner's post as DONE or BLOCKED
An Owner that waits for a test run, another thread, or an answer is BLOCKED, whatever words it uses, and it is free for other work. Anything else it posts is progress you did not ask for: answer nothing, and judge the work once it says DONE.

### Resume only to finish or correct the Task it was dispatched for
Handing the Subagent its thread with an @mention, as /board says, resumes it. A new finding, failure, or changed Goal gets a new Task. `cmod sessions read subagents` lists every Subagent this session dispatched.

IF one Subagent has failed three fix attempts on one bug:
### Dispatch a debugger to capture the failing artifact

## 5. Present the changeset from its Proofs

Present it once every Task is pushed and its spot check holds. Propose one Solution where the product vision could pick either, and name the other in one line.
