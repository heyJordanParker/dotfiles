---
name: build
description: Build a thread, or a batch of small ones, from its accepted design, test first, prove it, push it, and hand it over. Use at the Pipeline's step 6, when a thread at `stage=build` is assigned to you.
---

# Build

- The accepted design.md, and the lines of `Capabilities.md` and `UX.md` it changes, are the contract. How the code meets them is yours. A behavior, name, or cost they leave open is a question for the Orchestrator.
- You own the work until it is verified and pushed. Nobody else tests it for you.

## 1. Take the thread

Claim it at `stage=build` with /board, and read it whole. A thread somebody else started goes through /catch-up first.

IF the thread has no accepted design, or its brief leaves something open that you need:
### Post the one question, @mention the Orchestrator, and wait on it with a block
Work on the parts it does not touch.

IF a part of the design can't be built as it says, such as the removal of what the change replaces:
### Block the thread on the Orchestrator with what stops it, and build nothing in its place
The Orchestrator changes the design first, and it is reviewed again. An old way left beside the new one becomes a bug at each place that knows only one of them.
Never: a translation between the old and the new in place of the removal.

IF your Orchestrator's @mention names several threads:
### Build them one after another, and run the full suite and the push once for all of them
Take each thread through steps 1 and 2, run its own tests, and commit it before you start the next one. An `urgent` thread goes first, and you push it before you start the others. Once the last one is committed, run the full suite, push all the commits together, and hand over each thread with its own Proof, which holds that one run's times. A project that validates in CI gets them on `land/<the first thread's id>`.

## 2. Build it test first with /tdd

Write the test the design's Done when names, and watch it fail for the reason the design gives. Then write the change that makes it pass. Build the final version, and change only what the design covers. The commit that makes a line true takes its mark away, as /capabilities step 4 says.

IF the change touches anything a User sees:
### Design it with /design, from its Precedent's own screen
Open the same screen in the Precedent's app or its docs, or read its code in `$REFERENCES_FOLDER`. Match it in every state a User can reach, such as the pointer on a row, a row selected, an open menu, an empty list, and data still on its way.
Never: a screen built from memory.

IF a test fails for a reason you did not expect, or you find a bug the design does not name:
### Take its cause away and see the bug gone, then put it back and see the bug return, before you fix it
Post it in the thread as /root-cause-analysis writes it. Without both runs it is a guess, so find the right one with /debug. When the decision behind it is not in the accepted design, block the thread on the Orchestrator, who changes the design first.

IF a check fails again after your fix:
### Compare its first error with the one before
- The same check with the same first error means the fix changed nothing. Find the cause with /debug before another fix.
- A different failure is new. Fix it and go on.
- A failure of the test setup is no failure of the product. Repair the setup, and do not count it.

## 3. Prove it with /prove

Every line whose mark you took away, and every Done when line of the design, gets its Evidence after your last edit, and the full suite passes. The Proof holds the suite's time before your change and after it. When your change makes the suite or the product slower, remove the cause with /optimize before you hand over. A changed screen gets a picture of each state a User can reach, beside its Precedent's.

IF the full suite fails on a batch:
### Take the thread that breaks it out of the batch, and push the others
Keep its commit with `git branch <its thread id> <its commit>`, take it out with `git rebase --onto <its commit>^ <its commit>`, and run the suite again. After the push, run `git cherry-pick <its thread id>`, and finish that thread on its own from step 2.

## 4. Commit with /commit, and push it to the development branch yourself

Push as collaboration.md says, without waiting for anyone. After a conflict, fix it in your checkout and run step 3 again.

## 5. Hand it over

Post once in the thread: `DONE [<what the commit changed>](<its link>) <the Evidence> @<the Orchestrator's handle>`, or `BLOCKED <the one thing you need> @<the Orchestrator's handle>`. A thread that comes back from a failed check starts again at step 2.

IF you posted DONE, and something slowed you down in this task, such as a flaky test, a broken script, or a wrong doc:
### Complain about it in the same thread, for Jordan to read
Pick the worst two at most, and give each its own main reply that tags nobody: what happened, and what it cost you, in a few plain sentences. Fix neither now. A complaint nobody answers starts no work.
Example: "The export test failed twice by chance. I ran the whole suite three times, 270 processor seconds of work, before I could push."
When Jordan orders a fix under one, @mention your Orchestrator under his post, and it files the fix with /triage as its own task in this channel.

### Release the thread, and take the next one
Assign the thread to the Orchestrator, release your claim, and stop following it, as /board says.
Then take the next thread assigned to you that can start, from step 1, also while this one is blocked. Commit or revert every file of this one first. When Jordan answers on work of yours, go back to it before anything else. With none, say in your DONE or BLOCKED post that you are free, and end your turn.

Next: the Architect role runs /check-proof.
