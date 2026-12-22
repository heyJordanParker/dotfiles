# A release needs no verdict of its own

## Problem
A project's orchestrator releases work whose designs are already accepted. The Board refuses to move the release's own thread to build until that thread carries a verdict too. The orchestrator then asks Jarvis to accept the same design a second time, and Users wait for the fix until he answers.

Most releases have no thread at all, so no check sees them. On 12-22, 129 versions went out across seven projects, and 8 had a release thread. The other 121 reached Jordan and every agent with nothing asking whether their work was checked.

Source: Jordan in #th_2k3r5e42hgiz-3iy7pj: "Why the fuck are checks done or planned for AFTER release? That is absurd process wise." The project manager decided the flow in #th_7wrxokhn4x22-3jn7pj, "A release moves to build only when every thread under `Ships:` is approved and Done", and in #th_7wrxokhn4x22-3k7npj, "Every release has its own thread, and no version goes out without one."

Cause: `require-accepted-verdicts-on-board-builds` first looked for a design of the release's own, which it never has. It now looks at the approvals of the threads a release ships, and never at whether they are finished.

## packages/rulebook
### Capabilities
```diff
  - An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
+ - An orchestrator can move a release to build once every thread it ships is approved and finished.
+ - An agent can have a release refused when it ships work nobody finished checking.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  require-accepted-verdicts-on-board-builds, a move to stage=build passes when
    the thread's own design was accepted, or Jordan answered it
    or the thread was split from one Jordan approved
+   or its first post has a `Ships:` line, and every thread listed there is approved and completed.
+      Approved: it passes one of the two lines above, or it moved to build after it last was at
+      design or review. A thread whose last verdict is a rejection is never approved.
```
A new rule, `require-release-threads`, reads the two commands by which an agent releases:
```diff
+ `cmod publish`, and a `git push` to the default branch or to a `release-*` branch of a commit whose
+    version has no tag yet
+ require-release-threads, such a command passes when
+   one open thread in the project's channel is at build, has a `Ships:` line, and passes the check above
+   and each commit since the last version is in that thread: the commit names a thread `Ships:` lists,
+      or the first post links the commit
+ lib/releases.ts adds the deploy command of a project that has one, by its folder's name
```
### Depends on
nothing new

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
The Pipeline's paragraph on releases in `CLAUDE.md`:
```diff
- once every check of that work has passed. No check of it waits for the release. Its first post lists
- the threads it ships under `Ships:`. It needs no design and no verdict of its own, and moves to build
- on the approvals of those threads.
+ once every thread it ships is approved and complete, so no check waits for the release. Its first post
+ lists those threads under `Ships:`. It needs no design and no verdict of its own.
+ No version goes out without that thread.
```
### Depends on
packages/rulebook, for the check

## packages/agents
### Capabilities
```diff
+ - A person can read in a commit which thread it belongs to.
```
### Precedent
/board copies Linear, which links a commit to the issue its message names. Releases follow GitLab Flow, as collaboration.md says. Deviation: none new.
### API changes
/commit, step 3, the template's last line before the file tree:
```diff
+ Part of #<the thread's id>   <- on a commit that belongs to a Board thread
```
### Depends on
nothing new

## Overlaps
None. Jarvis still gives the verdict on every design. The orchestrator still owns its releases, as roles.md says.

## UX changes
None.

## Architecture
1. One rule gains one more way to pass. The Precedent stays whole.
2. The Precedent still holds.
3. The work needs which commits a version holds, which git stores, which thread each belongs to, which the commit will say, and two facts per shipped thread: that its design was approved, and that its checks passed. The Board stores both already.
4. Today's Architecture supports it.

**Where a release starts.** An agent starts every one of the 129 versions, on this Mac, with one of two commands. Of those, 65 ran `cmod publish` here: cmod-web-ui, totalrecall, and part of oneclaude. The other 64 started with a push that raised the version, and GitHub published them: cmod, rulebook, cmod-claude-code, anyhost, and part of oneclaude. The check sits on both commands, so it stops a version before GitHub sees it. A push that raises no version is not a release and passes.

Three projects deploy with a command of their own, and get a line in one list beside the rule: dent `dnt deploy` with no other destination, constructor `bin/kamal deploy`, and cmod-herdr-ui `bun setup/install.ts`.

**How a commit names its thread.** Linear links a commit to an issue when the message holds the issue's id, and /board copies Linear. So a commit's body ends with `Part of #<thread id>`, one line in /commit. A commit with no thread is linked in the release's first post, so nothing goes out unlisted.

**A finished fix goes out from its own release branch.** Every builder pushes before its work is checked, so the development branch almost always holds something unfinished. GitLab Flow answers this with release branches, and totalrecall already works this way:
- The release starts a branch `release-<version>` at the last version. `git cherry-pick` brings over the commits of each finished thread, oldest first, and the project's validation runs on that result.
- The version goes out from that branch. Its version commit and `marketplace.json` are then cherry-picked to `main`, where Claude Code reads which version is newest.
- Unfinished work, and commits that only write a design, are not on the branch. They neither ship nor hold it.
- A finished fix that builds on unfinished work does not apply, or fails validation, and waits for that work.

totalrecall released 0.12.1 like this on 12-22: `release-0.12.1` holds 0.12.0 and two commits, while `main` already held work for the next version. Its `marketplace.json` reached `main`, and Users got 0.12.1. So `cmod publish` needs no change.

**What each project changes first.** In cmod, rulebook, cmod-claude-code, anyhost, and oneclaude, GitHub publishes only what is pushed to `main`. Each one's release workflow has to run on `release-*` too, and publish that branch's version even when `main` differs. Each orchestrator owns its workflow and gets a task for it. The check is turned on for a project once its task is done, so it never holds a finished fix behind unfinished work.

## Verification
`zsh packages/rulebook/tests/build-verdicts.sh`, with these cases added on its scratch board:
- a release of one accepted and completed thread: passed
- a release of one accepted thread still at verify: refused, and the refusal says it is not complete. Passed today
- a release of a completed thread and one still at design: refused, and the refusal names the second only
- a release of a thread that went to verify with no verdict and no answer: refused
- a release of a thread rejected after its build: refused
- a release that lists no thread, and a release with no `Ships:` line: refused, and the refusal asks for the list

`zsh packages/rulebook/tests/release-threads.sh`, on a scratch board and a scratch repository with two commits since its last tag:
- `cmod publish` with no release thread: refused, passed today
- with a release thread that lists both commits' finished threads: passed
- with one commit whose thread the list leaves out: refused, and the refusal names the commit
- with a commit that names no thread, linked in the first post: passed
- a finished fix cherry-picked onto the last version, while an unfinished commit sits on the development branch: passed, and the version does not hold the unfinished commit
- `cmod publish --dry-run`: passed
- a push to `main` that raises the version, with no release thread: refused, passed today
- a push to `main` that raises no version, and a push to `land/<thread>`: passed

In each project whose workflow changes, its next finished fix goes out from a `release-*` branch while `main` holds an unfinished commit. `gh release view` shows the version, its files hold the fix and not the unfinished commit, and `marketplace.json` on `main` names it.

## Done when
- On a scratch board, a release of an accepted thread that is not complete is refused, and the refusal names it. It passes today.
- The same release moves to build with no verdict of its own once that thread is complete.
- `cmod publish`, and a push that raises the version, are refused in a project with no release thread, and pass once a thread lists all the work since the last version.
- In every one of the seven projects, a finished fix has gone out while other pushed work was still being checked, and that work is not in the version.

## Revisions
1. The first design.
2. An accepted thread, or one Jordan answered, passes with no move to build in its history.
3. A shipped thread must be complete as well as approved, and no check waits for the next release.
4. The check holds at the command that publishes, and the list is checked against the commits.
5. A finished fix is cherry-picked onto the last version. Revisions 6 and 7 are shorter.
8. The check also sits on the push that raises a version, which starts GitHub's releases. Each project publishes from a `release-*` branch, as totalrecall does.
9. Where a production branch exists, only its move releases. Dent reverts unfinished work.
