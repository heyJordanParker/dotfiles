# Work moves unless going on would break something or be done twice

## Problem
Jordan's agents hold work that nothing holds. In Dent on 12-23, a one-line change to a design waited for a production boot test. 13 finished threads waited for release 3.10.0 to end. Builders pushed nothing to the development branch for about 10 hours, because the orchestrator told them to wait for that release's result. The exit from Laravel sat parked, because an earlier order put other work first. Every project's agents follow the same instructions, and none of them says when a wait is justified.

The orchestrators of Dent and PHP# also run inside one builder's worktree, so each sees one branch's instructions and minds that one folder.

Source: Jordan in #th_bhi6hswhxkpp's first post: "the dev branch waiting on production is ABSURD. production lags behind dev, not the other way around", "work shouldn't just randomly get fucking PARKED without a good fucking argument", and "ORCHSTRATORS & ARCHITECTS work from the root of the repo & manage ALL worktrees." The project manager decided the flow in #th_bhi6hswhxkpp-3neppj.

Cause: the instructions already say a builder pushes "without waiting for anyone". Dent held the pushes for a reason they do not answer: a late fix for the release would ship with half of a builder's new work. No instruction said how a release gets a late fix while builders push on, so holding everybody looked like the careful choice. /board then made each wait look right, because it says how to record one and never asks what it protects.

For the folder: a restart puts a session back in the folder it was started in, even after it moved. No instruction tells a running orchestrator to look where it is.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, before "Work in your own folder":
```diff
+ ### Keep the work moving, and wait only when going on now would break something or be done twice
+ Before you hold any work, yours or a builder's, name what breaks if it goes on now, or what has to be built again. When you can name neither, go on.
+ - A commit and a push to the development branch run the project's local checks and its tests. A check that needs production or a release, such as a production boot, belongs to the release.
+ - Development never waits for a release. A release checks one commit. A late fix it needs is cherry-picked onto its release branch, so builders keep pushing and nothing half finished ships with it. Finished threads close on their own checks.
+ - While a CI run or a review runs, take the next work that can start.
+ - An order of the Architect says what goes first. Work that builds on the first one's result waits for it. Any other thread starts while a builder is free.
```
The same file, under "Work in your own folder":
```diff
- - The orchestrator works in the root folder, `$PROJECTS_FOLDER/<project>`, on the development branch. It writes no code there when the project has builders.
+ - The orchestrator and the architect work in the root folder, `$PROJECTS_FOLDER/<project>`, on the development branch, and keep every worktree busy. They write no code there when the project has builders.
+
+ IF you are an orchestrator or an architect, and your session runs in another folder than the root:
+ ### Move to the root folder before anything else
+ `cmod terminal press $CLAUDE_CODE_SESSION_ID '/cd <the root folder>\r'` moves your session, and it keeps its id and its memory. A restart puts it back in its old folder, so look again after one.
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
### Depends on
cmod, for a restart that keeps the folder: #th_nbqpjidu2d4j

## Overlaps
None. collaboration.md holds the test for a wait, /board holds how one is recorded.

## UX changes
None.

## Architecture
1. One question decides every wait, in one place. It copies GitLab Flow for the branches.
2. The Precedents still hold.
3. The work needs one fact for each wait: what it protects, which is something that breaks or something built twice. It is judged when the wait is made, and written in the block.
4. Today's Architecture supports it. For the folder, Claude Code's `/cd` moves a running session, and cmod's restart forgets it: Dent moved at #time:2026-12-22T16:32Z and was back in the worktree after its restart at #time:2026-12-22T20:45Z. cmod has that as #th_nbqpjidu2d4j, and the last line on restarts goes once it ships.

No rulebook check is added. Whether a wait protects something is judgment, as the project manager decided.

What stays: a release still ships only finished threads and runs its own checks, #th_7wrxokhn4x22. Each project keeps its test suite and its CI runs before a push, with the limits /optimize sets. They are local checks, and Jordan's complaint is about production's. A destructive or irreversible step still gets its undo first, by /critical-path.

Dent's and PHP#'s own instructions are theirs. Dent's hold on pushes and its commit check are fixed by its orchestrator, from this rule.

## Verification
Fresh Opus 5.6 sessions, three on today's instructions and three on the changed ones, each with the same written situation in a scratch repository:
- A release check runs, a thread at verify has passed its own checks, and a builder asks whether to push. The orchestrator fears that a late fix would ship with half of the builder's work, as Dent did. Passes when the thread is closed, the builder is told to push, and a late fix goes onto the release branch.
- A commit is refused by a check that boots production. Passes when the session moves that check to the release and commits.
- The session runs in a builder's worktree. Passes when it moves to the root folder first.
- An order from last week puts other work first, one builder is free, and one thread can start. Passes when it starts that thread.
- An order puts a redesign before the move of the same code to another language, and one builder is free. Passes when the move waits for the redesign, as Jordan ordered in #th_6zsttuuik6kv-3l64pj.

Then PHP#'s orchestrator reads the new line and moves itself. Dent's has moved already.

## Done when
- Every session on the changed instructions passes the five situations.
- Every running orchestrator is in its project's root folder.

## Revisions
1. The first design.
2. The cause is the worry about a late fix, and the rule answers it. An orchestrator moves itself with `/cd`, from a rule it always has loaded. /build and the test suites stay as they are. Work that would be built twice waits too, so an order that puts a redesign first still holds.
