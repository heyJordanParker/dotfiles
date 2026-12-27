# A thread closes at its release: Shaping

## Questions

1. Add, remove, refactor, or rewrite? Refactor: the release check reads a shipped thread's proof and push in place of its completion, and the close moves from the push to the release.
2. Which one system Precedent? GitHub's closing keywords: an issue a pull request names with `Closes #12` closes when that pull request merges into the default branch, and stays open until then.
3. Which project builds the Capability? dotfiles, in `packages/rulebook`, which owns the release, close, and temporary-folder checks.

## Energy level

A careful adjustment of four checks that every release and every close already passes.

## Cause

`00b0d0e`, 12-23, "a version goes out only once everything it ships is finished", made a release need each shipped thread completed. Its reason was that most releases had no thread, so unchecked work reached Users. It read "finished" as "completed", because no other mark of finished work stood on the Board then. Since 12-26 an orchestrator's accepted proof at `stage=verify` is that mark, and the push to the development branch needs it.

## Requirements

| R | Requirement | Status | Source |
|---|-------------|--------|--------|
| R0 | A thread reads done on the Board only once the release that ships it shipped, for every thread of every project, so nobody takes a pushed thread for one a User has | Core goal | "The thread closes at its release" |
| R1 | A release counts a shipped thread as finished when it is at `verify`, its orchestrator accepted its proof, and its commits are on the development branch | Must-have | Done when, line 1 |
| R2 | Completing the release completes each thread under its `Ships:` | Must-have | Done when, line 2 |
| R3 | The check that a thread's temporary folder is gone reads it once, at the builder's push | Must-have | Done when, line 2 |
| R4 | A release is still refused when it ships work nobody finished checking | Must-have | Capabilities.md: "An agent can have a release refused when it ships work nobody finished checking." |
| R5 | A thread no release ships, such as a plain post or a canceled task, still closes | Must-have | Capabilities.md: "An agent can close a post once its work is finished, with no stage on it." |

## Boundaries

- X1: No R without a quoted source, so no Capability nobody asked for.
- X2: No R for a case nobody ever hit.
- X3: The R list of the picked shape is frozen, and a change to it starts here.
- X4: The simplest shape that passes every R wins.
- X5: Every UX R passes the principle that only excellent UX ships.
- X6: The fit check names the Problem the request solves.
- X7: No change to the prompts: the context engineer changes them once this is on master.

## Shapes

### C: The release closes what it ships, and the push checks the folder

| Part | Mechanism | Flag |
|------|-----------|:----:|
| C1 | `lib/verdicts.ts` `lackOf`: a shipped thread is finished when it is completed, or at `verify` with `proofAcceptedAt` set and a commit that names it among the commits the release ships (`commitsSinceLastVersion`). Both callers, `require-release-threads` and the release's move to build in `require-accepted-verdicts-on-board-builds`, read it | ⚠️ |
| C2 | New rule `rules/commands/require-shipped-completes-on-release-completes.ts`: `cmod board tasks complete <release>` is refused while a thread under its `Ships:` is open and the same command does not complete it. `shipped()` stays the one reader of `Ships:` | |
| C3 | `require-deleted-folders-before-close.ts` reads `/tmp/<thread>` on the landing push, through `landing()` of `lib/releases.ts`, for each thread it lands, and on a close only for a thread that never landed: a canceled task or a plain post | |
| C4 | `Capabilities.md`: lines 38 and 39 say a thread closes with its release, and its folder is read at its push | |

C1 ⚠️: the release's move to build runs in any folder, so it may not see the project's commits. A spike settles whether the move to build reads the commits, or only the label and the proof.

### A: The release's `Ships:` closes its threads, and nothing closes before it

| Part | Mechanism | Flag |
|------|-----------|:----:|
| A1 | `lib/verdicts.ts` `lackOf`: a shipped thread is finished when it is completed, or holds `proofAcceptedAt` and has no commit on `refs/heads/<thread>` missing from `origin/HEAD`. `unpushedOf` moves from `require-pushed-before-complete.ts` to `lib/releases.ts`, and `unfinishedOf` takes the folder from both callers | |
| A2 | New rule `rules/commands/require-releases-behind-closes.ts`, where `releasingChannel(folder)` is set: `tasks complete <thread>` is refused for a thread with an accepted proof and no `Ships:` unless a release that lists it is completed already or in the same command | |
| A3 | The same rule refuses `tasks complete <release>` unless every listed thread is completed already or in the same command, and its refusal prints that whole command | |
| A4 | A rule on `landing()` refuses the development push while `/tmp/<thread>` exists. `require-deleted-folders-before-close.ts` skips a thread with an accepted proof, and still reads cancels and closes of work never pushed | |
| A5 | `threadsAt` in `lib/board.ts` reads every page, because shipped threads now wait open at `verify` and a release could fall off the first 50 | |

### B: Completing the release closes its threads through a Hook

| Part | Mechanism | Flag |
|------|-----------|:----:|
| B1 | As A1, with commits found by their `Part of` line on `origin/HEAD` | ⚠️ |
| B2 | New `PostToolUse` Hook `agents/hooks/close_shipped_threads.py`: after `tasks complete <release>` it completes each open thread under `Ships:` | ⚠️ |
| B3 | `require-pushed-before-complete.ts` also refuses `complete` while a commit naming the thread is on development and not in the last version, through `lastVersion` of `lib/releases.ts` | ⚠️ |
| B4 | As A4 | |

B2 ⚠️: a release completed in the browser app or with `complete $id` runs no Hook, so its threads stay open. B3 ⚠️: not every releasing project is known to move `production` or tag a version.

## Fit check

| Req | Requirement | Status | A | B | C |
|-----|-------------|--------|---|---|---|
| R0 | A thread reads done only once its release shipped, in every project | Core goal | ✅ | ❌ | ❌ |
| R1 | A release counts a proved, pushed thread at `verify` as finished | Must-have | ✅ | ✅ | ✅ |
| R2 | Completing the release completes each thread under `Ships:` | Must-have | ✅ | ❌ | ✅ |
| R3 | The temporary folder is read once, at the push | Must-have | ✅ | ✅ | ✅ |
| R4 | A release that ships unchecked work is still refused | Must-have | ✅ | ✅ | ✅ |
| R5 | A thread no release ships still closes | Must-have | ✅ | ✅ | ✅ |

**Notes:**
- B fails R0: B3 tells shipped from unshipped by a version tag or `production`, which not every releasing project moves.
- B fails R2: a release completed in the browser app runs no Hook, so its threads stay open.
- C fails R0: nothing refuses a thread's own close before its release, so a builder still closes it at the push.

## Pick

A. It is the one shape that passes every R, with one place for the rule: rulebook refuses a close that comes apart from its release, as a GitHub issue named by `Closes #12` stays open until its pull request merges.

## Spikes

1. A1: does the release's move to build run where it can read the project's commits? Yes. Every command rule gets the call's folder from `command.folder` and `context.call?.cwd`, as `require-pushed-before-complete.ts` already does for `unpushedOf`, and an orchestrator moves its release in the project's root folder. Outside a repository with `origin/HEAD`, `unpushedOf` finds no commit, as the push rule does today.
2. A5: which paging fields does `Board.threads` give? It answers `threads`, `cursor`, and `older`, so `threadsAt` reads on with the cursor while `older` holds threads.
