---
name: build
description: Build one accepted design on your worktree's branch, prove it, and bring it to the development branch once it is accepted. Use when a thread at stage=build is assigned to you.
---

# Build

The accepted design says what the User gets. How the code does it is yours.

## 1. Read the design, the thread, and the Module files, claim the thread, and start from the latest development branch
`git fetch origin && git switch -C <worktree-name> origin/<development branch>`, in your own worktree.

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

## 6. Commit once with /commit on your worktree's branch
The commit takes the `(not built)` mark off each line it makes true and includes `Part of @<thread id>`. A fix before the accept goes into the same commit with `git commit --amend`, so the thread stays one commit.

## 7. Hand it over in the thread
Post one handover reply to the orchestrator with what the User can do now, what shows it, and the commit (no `#report` tag, no mid-build progress posts).

IF something slowed you down, such as a flaky test, a broken script, or a wrong doc:
### Complain about it in the same thread, for the Architect to read
Pick the worst two at most, and give each its own reply that tags nobody. Say in a few plain sentences what happened and what it cost you. Fix neither now. When he orders a fix under one, mention your orchestrator there, who files it with /triage.
Example: "The export test failed twice by chance. I ran the whole suite three times, 270 processor seconds of work, before I could push."

### Label the thread `stage=verify`, assign it to the orchestrator, and take the next one

## 8. Once /check-proof accepts it, bring it to the development branch
If the project's `CLAUDE.md` names a land command, run it instead of manual fetch/rebase/push loops. Otherwise run `git fetch origin && git rebase origin/<development branch>` on your branch, then the whole suite, then `git push origin HEAD:<development branch>` as a command of its own. When that push is refused because the development branch moved, rebase again. Then complete the thread.
Never: a commit after the accept, which sends the thread through /check-proof again.
