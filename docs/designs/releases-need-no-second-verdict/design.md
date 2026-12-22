# A release needs no verdict of its own

## Problem
A project's orchestrator releases work whose designs are already accepted. The Board refuses to move the release's own thread to build until that thread carries a verdict too. The orchestrator then asks Jarvis to accept the same design a second time, and Users wait for the fix until he answers.

Two releases hit it on 12-22, #th_4sosn6lnsous and #th_zlcdkjcymsgn. Each one listed a single thread under `Ships:`, and that thread's design was accepted. Every later release of every project hits it.

The first version of this fix let a release start on approvals alone. So work whose checks had not run could reach Users: on 12-22 the routing that keeps one Jarvis on a thread, #th_5vhp6shbvruq, was released about 30 minutes before its main check ran.

Most releases have no thread at all, so no check sees them. On 12-22, 129 versions went out across seven projects, and 8 had a release thread. The other 121 reached Jordan and every agent with nothing asking whether their work was checked. The routing above was one of them.

Source: Jordan in #th_2k3r5e42hgiz-3iy7pj: "Why the fuck are checks done or planned for AFTER release? That is absurd process wise." The project manager decided the flow in #th_7wrxokhn4x22-3jn7pj, "A release moves to build only when every thread under `Ships:` is approved and Done", and in #th_7wrxokhn4x22-3k7npj, "Every release has its own thread, and no version goes out without one." The first decision was the project manager's on the flow, in #th_7wrxokhn4x22-3cuspj: "A release needs no design and no verdict of its own. It moves to build on the approvals of the threads its first post lists under `Ships:`."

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
A new rule, `require-release-threads`, reads the command that publishes a version:
```diff
+ require-release-threads, a project's release command passes when
+   one open thread in the project's channel is at build, has a `Ships:` line, and passes the check above
+   and each commit since the last version is in that thread: the commit names a thread `Ships:` lists,
+      or the first post links the commit
+ lib/releases.ts lists each project's release command, by its folder's name. The default is `cmod publish`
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
3. The work needs which commits a version holds, which git stores, which thread each belongs to, which the commit will say, and two facts per shipped thread: that its design was approved, and that its checks passed. The Board stores both already. The approval is the verdict, Jordan's answer, or the move to build that this same check let through. The passed checks are the completed task, because /board completes a thread only when each Done when line holds.
4. Today's Architecture supports it.

The check asks each listed thread what it asks a thread that moves to build, with the same functions. The move to build counts too, for one case. I tested it on a scratch board: a task split from a thread Jordan approved loses its link to that thread once it is completed, so its approval can not be found again by the time it ships. Its move to build stays in its history.

A release still needs more when:
- its first post has no `Ships:` line, or the line names no thread: refused, and the refusal says to list them
- a listed thread is not approved, or not complete: refused, and the refusal names that thread and which of the two it lacks

Limit: a thread that moved to build before the check existed counts as approved. Those threads were under the same Pipeline without the check.

**Which command releases, by project.** cmod-web-ui, totalrecall, cmod-claude-code, anyhost, and oneclaude publish with `cmod publish`, so the default covers them. The others get a line in one list beside the rule, because a rulebook rule takes no options from a project's config. Each orchestrator decides its line:
- cmod and rulebook release from a push to `main` that raises the version: `git push origin main`
- dent: `dnt deploy` with no other destination
- constructor: `bin/kamal deploy`
- cmod-herdr-ui: `bun setup/install.ts`
- php-sharp and copium: the step of their own release Skill that publishes

**How a commit names its thread.** Linear links a commit to an issue when the message holds the issue's id, and /board copies Linear. So a commit's body ends with `Part of #<thread id>`, one line in /commit. Today dent's and anyhost's commits often name one, and cmod's, cmod-web-ui's, and totalrecall's never do. A commit with no thread is linked in the release's first post, so nothing goes out unlisted.

**A release is a batch of finished work, and unfinished work never holds it.** Every builder pushes before its work is checked, so the development branch almost always holds something unfinished. The projects already follow GitLab Flow with a production branch, and it answers this:
- **Take what is finished.** The release starts from the last version. `git cherry-pick` brings over the commits of each finished thread, oldest first, and the project's release validation runs on that result.
- **Take the branch as it is** when all of it is finished, as today.
- **The check reads the commits being published,** from the last version to the commit checked out, never the development branch. So another builder's unfinished push is not in the version, and does not hold it.
- **A finished fix that builds on unfinished work** does not cherry-pick or fails its validation. It waits for that work, because it can not run without it.

What this needs from cmod: `cmod publish` pushes its `marketplace.json` to the branch it runs on. From a release's own branch, that file also has to reach the default branch, where Claude Code reads it. cmod's orchestrator decides how, and mods release whole branches until then.

Rejected: letting any thread titled "Release" through. Work with no accepted design would then ship under a release.

## Verification
`zsh packages/rulebook/tests/build-verdicts.sh`, with these cases added on its scratch board:
- a release of one accepted and completed thread: passed
- a release of one accepted thread still at verify: refused, and the refusal says it is not complete. Passed today
- a release of a completed thread and one still at design: refused, and the refusal names the second only
- a release of an accepted and completed thread that never moved to build, as #th_yvxqnmkpoklp did: passed
- a release of a thread that went to verify with no verdict and no answer: refused
- a release of a thread rejected after its build: refused
- a release that lists no thread, and a release with no `Ships:` line: refused, and the refusal asks for the list
- every case the test holds now prints what it prints today, except a release of a thread that is not complete

`zsh packages/rulebook/tests/release-threads.sh`, on a scratch board and a scratch repository with two commits since its last tag:
- `cmod publish` with no release thread: refused, passed today
- with a release thread that lists both commits' finished threads: passed
- with one commit whose thread the list leaves out: refused, and the refusal names the commit
- with a commit that names no thread, linked in the first post: passed
- a finished fix cherry-picked onto the last version, while an unfinished commit sits on the development branch: passed, and the version does not hold the unfinished commit
- `cmod publish --dry-run`: passed

## Done when
- On a scratch board, a release of an accepted thread that is not complete is refused, and the refusal names it. It passes today.
- The same release moves to build with no verdict of its own once that thread is complete.
- `cmod publish` in a project with no release thread is refused, and passes once a thread lists all the work since the last version.
- The first posts of the two real releases above, filed again on the scratch board with their threads complete, move to build.

## Revisions
1. The first design.
2. An accepted thread, or one Jordan answered, passes with no move to build in its history. Revision 1 refused 3 of the 70 accepted threads Jarvis read.
3. A shipped thread must be complete as well as approved, and no check waits for the next real release, as Jordan asked.
4. The check holds at the command that publishes, because most releases have no thread for revision 3 to see. The list is checked against the commits. Parts of a design are left out.
5. A finished fix goes out while other pushed work is still being checked, by cherry-picking it onto the last version, as GitLab Flow does.
