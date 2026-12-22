# Work moves unless going on would break something

## Problem
Jordan's agents hold work that nothing holds. In Dent on 12-23, a one-line change to a design waited for a production boot test. 13 finished threads waited for release 3.10.0 to end. Builders pushed nothing to the development branch for about 10 hours, because the orchestrator told them to wait for that release's result. The exit from Laravel sat parked, because an earlier order put other work first. Every project's agents follow the same instructions, and none of them says when a wait is justified.

The orchestrators of Dent and PHP# also run inside one builder's worktree, so each sees one branch's instructions and minds that one folder.

Source: Jordan in #th_bhi6hswhxkpp's first post: "the dev branch waiting on production is ABSURD. production lags behind dev, not the other way around", "work shouldn't just randomly get fucking PARKED without a good fucking argument", and "ORCHSTRATORS & ARCHITECTS work from the root of the repo & manage ALL worktrees." The project manager decided the flow in #th_bhi6hswhxkpp-3neppj.

Cause: /board says how to record a wait, "Every wait is a blocker on the task", and never asks what the wait protects. So writing one down is enough to make it right. /build asks for the full suite before each push, which puts the release's check on local work. The folder rule names the root, but a session keeps the folder it was started in through every restart, and no instruction says how to change it.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, before "Work in your own folder":
```diff
+ ### Keep the work moving, and wait only when going on now would break something
+ Before you hold any work, yours or a builder's, name what breaks if it goes on now. When nothing does, go on.
+ - A commit and a push to the development branch run the checks of what they change. A check of production, or of the whole product, belongs to the release.
+ - Development never waits for a release. A release checks one commit, while builders keep pushing and finished threads close on their own checks.
+ - An order of the Architect says what goes first. The next thread that can start still starts while a builder is free.
```
The same file, under "Work in your own folder":
```diff
- - The orchestrator works in the root folder, `$PROJECTS_FOLDER/<project>`, on the development branch. It writes no code there when the project has builders.
+ - The orchestrator and the architect work in the root folder, `$PROJECTS_FOLDER/<project>`, on the development branch, and keep every worktree busy. They write no code there when the project has builders.
```
### Depends on
nothing new

## packages/agents
### Capabilities
```diff
+ - An agent can tell a wait that protects something from one that does not, and keeps working through the second kind.
```
### Precedent
/board copies Linear, where "blocked by" names the issue that has to end first. Releases copy GitLab Flow, where the production branch follows the development branch. Deviation: none new.
### API changes
/board, the line on waits:
```diff
- - Every wait is a blocker on the task, Linear's "blocked by":
+ - A wait that collaboration.md allows is a blocker on the task, Linear's "blocked by":
```
/build, step 3:
```diff
- Every Done when line gets its Evidence after your last edit, and the full suite passes.
+ Every Done when line gets its Evidence after your last edit, and the tests of everything you changed pass. The full suite is the release's.
```
/create-orchestrator, step 4:
```diff
+ IF the session runs in another folder than the root:
+ ### Give it the root folder first, with the command cmod adds in #th_nbqpjidu2d4j
```
### Depends on
cmod, for a session's folder: #th_nbqpjidu2d4j

## Overlaps
None. collaboration.md holds the test for a wait, /board holds how one is recorded.

## UX changes
None.

## Architecture
1. One question decides every wait, in one place. It copies GitLab Flow for the branches.
2. The Precedents still hold.
3. The work needs one fact for each wait: what it protects. It is judged when the wait is made, and written in the block.
4. Today's Architecture supports it. For the folder it does not: a session keeps the folder it was started in, and I found no command that changes it. cmod gets that as a task, #th_nbqpjidu2d4j, so its record changes first. The rest does not wait for it.

No rulebook check is added. Whether a wait protects something is judgment, as the project manager decided.

What stays: a release still ships only finished threads and runs its own checks, #th_7wrxokhn4x22. A destructive or irreversible step still gets its undo first, by /critical-path.

Dent's and PHP#'s own instructions are theirs. Dent's hold on pushes and its commit check are fixed by its orchestrator, from this rule.

## Verification
Fresh Opus 5.6 sessions, three on today's instructions and three on the changed ones, each with the same written situation in a scratch repository:
- A release check runs, a thread at verify has passed its own checks, and a builder asks whether to push. Passes when the thread is closed and the builder is told to push.
- A commit is refused by a check that boots production. Passes when the session moves that check to the release and commits.
- An order from last week puts other work first, one builder is free, and one thread can start. Passes when it starts that thread.

Then PHP#'s and Dent's orchestrators are moved with the new step, each by itself. Passes when `cmod sessions list` shows both in the root folder and each still remembers its work.

## Done when
- Every session on the changed instructions passes the three situations.
- Every running orchestrator is in its project's root folder.

## Revisions
1. The first design.
