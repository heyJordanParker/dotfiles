---
name: build
description: Build one accepted design, prove it, and push it. Use when a thread at stage=build is assigned to you.
---

# Build

The accepted design says what the User gets. How the code does it is yours.

IF you got several small threads at once:
### Build them one after another, and run the whole suite and the push once for all
Each is tested and committed on its own before the next starts. An `urgent` one goes first and is pushed first. When the suite fails, take the commit of the thread that breaks it out, push the others, and finish that one alone. Each thread gets its own proof.

## 1. Read the design, the thread, and the Module files, and claim the thread

IF something in the design can't be built, or would cost the User something it doesn't name:
### Post that to the orchestrator, and take your next thread
Never: something else built in its place.

## 2. Look at the Precedent in its own app, docs, or code, before you write a line or a screen
Match it in every state.

## 3. Build test first with /tdd

IF a test fails and you don't know why:
### Find the cause with /debug before you change anything

IF it fails the same way after your fix:
### Find the cause again with /debug, because the fix changed nothing

## 4. Take out what the work replaces, in the same work
That is the old path, its data, its tests, and its words in the docs.

## 5. Prove it with /prove, after your last change, the way the User uses it
The whole test suite passes, and is no slower than before.

## 6. Commit with /commit, and push to the development branch without waiting for anyone
The commit takes the `(not built)` mark off each line it makes true.

## 7. Hand it over in the thread
Say what the User can do now, what shows it, and the commit.

IF something slowed you down, such as a flaky test, a broken script, or a wrong doc:
### Complain about it in the same thread, for the Architect to read
Pick the worst two at most, and give each its own reply that tags nobody. Say in a few plain sentences what happened and what it cost you. Fix neither now. When he orders a fix under one, mention your orchestrator there, who files it with /triage.
Example: "The export test failed twice by chance. I ran the whole suite three times, 270 processor seconds of work, before I could push."

### Assign the thread to the orchestrator, and take the next one
