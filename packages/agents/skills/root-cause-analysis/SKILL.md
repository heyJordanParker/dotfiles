---
name: root-cause-analysis
description: Find the decision that causes a Problem. Use for every Problem before you plan a fix, or restart or redo what failed: a bug, slow work, a program that stopped, a refused Proposal, a correction, a wait that repeats, or something a User can't do yet.
---

# Root Cause Analysis

- It copies Toyota Business Practices, the way Toyota solves Problems in any kind of work. The Pipeline runs that system's other steps.
- A Problem is one event. Its root cause is a decision of ours that goes on causing such events until somebody changes it.

## 1. See what happened

Find what recorded the event, such as a log, a post, a screen, or a file. Write who was doing what, and what they met.

### Make it happen again by doing what they were doing
Use their data, and do each thing they did, until you meet what they met. A program that fails goes through /debug, and one that is slow through /optimize, until you have the code that does it. A failure you met by doing something else is another Problem, also when it looks the same.
Example: a clerk says the till hangs while she scans. Yours hangs when it starts, and nobody has scanned yet, so her Problem is still to be found.

IF the Architect refused or corrected your work:
### Take that work, as it reached him, for what happened
He met it, so ask why until you reach the decision that let it go out like that. The Problem the work was meant to solve has a cause of its own, found the same way after this one.

IF nothing recorded what they were doing:
### List what they do there, and do each one, the one they do most first
A page is typed in, clicked, left open, and used beside others. Run them until one meets what they met, before you read the code for a cause.

IF Users are stopped by it now:
### Save what recorded the event, then bring back what they had
That ends the event. The Problem stays open until its cause is gone.

## 2. Ask why until the answer is a decision of ours

Each answer explains the whole of the one before it, and a run, a log, or a text shows it.

### Go on while the answer is an event, a line of code, or somebody's mistake
Code does what somebody decided. An agent does what it was told and shown, and what nothing stopped. When another company's product did it, ask why ours relies on that.

### Stop at the decision that, made differently, would have let none of it happen
It stands in the Architecture, in how we work, or in a Prompt. Something nobody ever decided is one too.
Example: an invoice shows a wrong total, because the page adds the lines up again while the order already holds the total. The decision is that each screen works out its own totals.

## 3. Prove it

Take the cause away, do what the User was doing, and what they met is gone. Put it back, and it returns. Do both on a copy, never in production. When a part of what they met stays, it has a cause you have not found. What happened once is proven by its records, and what a Prompt caused by the lines that caused it.

## 4. Find what else it causes, in every project

Search for the decision and not for the event, in the `### Cause` of every project's designs and on the Board with `cmod board read --text "<words of the decision>"`. Read what you find side by side.

IF another Problem has a cause close to yours:
### Ask why once more, until one decision explains both

IF a thread already changes this decision:
### Give it your Problem, and close yours as its duplicate, as /triage says

Never: a Problem that nobody met.

## 5. Write it into the thread's first post, under the triage lines

Two answers to why are enough for a small Problem.
Template:
  ## Cause
  1. <what the User was doing, what they met, and what shows it>
  2. <why, and what shows it>

  **Root cause:** <the decision, and where it stands>
  **Also causes:** <each other Problem it made, with its project, or nothing, and where you searched>
  **Proof:** <both runs of what the User was doing, the records, or the lines>
  **Decided by:** <its Owner in roles.md>

### Change the decision, and add nothing beside it that makes up for it
When its Owner is somebody else, ask them for the change as /board says.

Next: /shaping, for the change to the decision.
