# A thread closes at its release

## Request

> sure go aehad
> <cite>Jordan, his yes to his 12-17 process coming back whole</cite>

That process's step 6 says "The thread closes at its release". A thread closes when `cmod board tasks complete <thread>` runs. A release is a thread whose first post lists what it ships under `Ships:`. Today rulebook makes a thread close at its builder's push, and this design moves the close to the release, in every project that releases.

## Related requests

> master literally only gets complete work
> <cite>Jordan, on the development branch</cite>

## Problem

An orchestrator cannot list a thread under `Ships:` and keep it open until the version is out: rulebook refuses the release's move to build while a shipped thread is not completed. So each builder completes its thread at its push, and every pushed thread reads done while no User has it. PHP#'s release was refused for this on 12-26.

## Why

A person reading the Board sees a thread done only once a User can use it, and a thread whose release fails stays with its owner.

## Goal

> The thread closes at its release
> <cite>Jordan's 12-17 process, step 6</cite>

## Current state

A builder pushes to the development branch once its proof is accepted, deletes `/tmp/<thread>`, and completes the thread. The release lists completed threads only.

## Root cause

Cause: `00b0d0e`, 12-23, "a version goes out only once everything it ships is finished", made a release need each shipped thread completed, because most releases had no thread and unchecked work reached Users. It read "finished" as "completed", because no other mark of finished work stood on the Board then.
Proof: since 12-26 an accepted proof at `stage=verify` is that mark, and the development push needs it, so `lackOf` in `lib/verdicts.ts` asks for a completion where a proof and a push already say the thread is finished.
Decided by: the dotfiles orchestrator, in `00b0d0e`.

## Solution

A release counts a thread finished once it is at `verify` with an accepted proof and its commits are on the development branch. In a project that releases, rulebook refuses to close such a thread until a release that lists it closes, in that call or before, and refuses to close the release until every thread it lists closes with it, as GitHub closes an issue named by `Closes #12` when its pull request merges. The temporary folder is read at the development push, where the builder's work ends.

## Ways

| What he wants, or Users have | CURRENT | A: Ships closes | B: a Hook | C: threads may close first |
|---|---|---|---|---|
| "The thread closes at its release", in every project | no | yes | no | no |
| A proved, pushed thread at `verify` counts as finished | no | yes | yes | yes |
| Closing the release closes each thread under `Ships:` | no | yes | no | yes |
| The temporary folder is read once, at the push | no | yes | yes | yes |
| A release that ships unchecked work is refused | yes | yes | yes | yes |
| A thread no release ships still closes | yes | yes | yes | yes |

- CURRENT: `lackOf` refuses a shipped thread that is not completed.
- B: a release closed in the browser app runs no Hook, and B tells shipped work by a tag or `production`, which not every project moves.
- C: nothing refuses a thread's own close before its release.

## User's perspective

An orchestrator lists pushed threads under `Ships:`, and they close with the release in one call. A builder in a releasing project ends its work at the push. In dotfiles and every project that releases nothing, a thread closes at its push as today. Nobody gives anything up.

## UX

A PHP# builder pushes and closes its thread, as today:

```text
$ cmod board tasks complete @<thread> "Live on main"
error  global/commands/require-releases-behind-closes
This thread ships with a release, and closes when a release that lists it closes.
```

Its orchestrator closes the release with what it ships:

```text
$ cmod board tasks complete @<release> "0.13.0 is out" && cmod board tasks complete @<thread> "Shipped"
```

A release closed alone is refused with that whole command printed. UX.md: none.

## Architecture

```mermaid
flowchart TB
  push["git push to the development branch"] -->|accepted proof| proofs["require-accepted-proofs-behind-pushes"]
  push -->|no /tmp folder of a landing thread, changed| folders["require-deleted-folders-before-close"]
  close["tasks complete"] -->|pushed commits| pushed["require-pushed-before-complete"]
  close -->|a closing release, new| behind["require-releases-behind-closes"]
  close -->|no /tmp folder, only for work never pushed| folders
  release["release to build, or publish"] -->|each shipped thread proved and pushed, changed| lack["lackOf in lib/verdicts.ts"]
  lack -->|unpushedOf, moved| releases["lib/releases.ts"]
```

The fault: `lackOf` uses the close as the only mark of finished work, so the close cannot wait for the release. `lib/verdicts.ts` decides what may ship, `lib/releases.ts` reads git, and each rule refuses one command.

Checks that refuse an agent:
- A builder in a releasing project, closing a thread with an accepted proof that no closed or closing release lists. Case: every builder of PHP#, Dent, constructor, and herdr closes at its push today.
- An orchestrator, closing a release while a thread it lists stays open. Case: shape B left such threads open for good.
- A builder, pushing to the development branch while `/tmp/<thread>` of a landing thread exists. Case: the close no longer ends the builder's work, so the folder check there no longer runs for it.

The five questions:
1. It copies GitHub's closing keywords: the release is the merge, `Ships:` the keyword. Nothing comes from a second system.
2. rulebook copies ESLint, one rule refusing one action, and each change is such a rule.
3. A thread's stage and verdict live on the Board, its commits in git, a release's list in its first post, each once. "Finished" is worked out from verdict and commits, "shipped" from a closed release that lists it.
4. Today's Architecture stores all three. Only `lackOf` reads the wrong one, so it changes.
5. A caller closes a thread or a release with one call, `tasks complete`, and the rule decides what must close with it. `unpushedOf` gets one place for its two callers.

Files:
- `lib/verdicts.ts`: `lackOf(id, folder)` counts a thread finished when completed, or holding `proofAcceptedAt` with `unpushedOf(id, folder)` empty. `unfinishedOf(ships, folder)` passes the folder.
- `lib/releases.ts`: takes `unpushedOf` from `require-pushed-before-complete.ts`.
- `lib/board.ts`: `threadsAt` reads every page through `cursor` while `older` holds threads, since shipped threads now wait at `verify`.
- `rules/commands/require-accepted-verdicts-on-board-builds.ts`: passes the call's folder to `unfinishedOf`.
- `rules/commands/require-releases-behind-closes.ts`: new, where `releasingChannel(folder)` is set. It reads every `tasks complete` of the call, finds releases at build or verify through `threadsAt` and `shipped`, and refuses as above.
- `rules/commands/require-deleted-folders-before-close.ts`: also refuses a development push through `landing()` while a landing thread's folder exists, and on a close skips a thread with an accepted proof and pushed commits.
- `tests/release-closes.sh`: new, with every case of Verification.

Decisions: none.

### Breadboard

The affordance tables stand in [breadboard.md](breadboard.md).

## rulebook, `packages/rulebook`

### Capabilities

```diff
 - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
 - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
 - An agent can have a git command refused when it would throw away another agent's work.
 - An orchestrator can force push, and have a builder's force push refused unless it pushes the builder's own thread branch.
 - An agent can have a delete refused outside the folders agents may clean.
 - An agent can delete its temporary folders on another computer it tests on.
 - An agent can have a command refused when it only waits.
 - An agent can have a commit refused when its message has the wrong shape or credits Claude.
 - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
 - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
 - An orchestrator can move a system thread to build once Jarvis accepted its design and, for a new architecture or spend, Jordan said yes; a UX thread once he picked its prototype.
 - An agent can have a move to design refused when its thread never passed shape.
 - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
 - A reviewer can send work back to build when its Proof falls short.
-- An orchestrator can move a release to build once every thread it ships is approved and finished.
+- An orchestrator can move a release to build once every thread it ships is approved, at verify with an accepted proof, and on the development branch.
 - An agent can have a release refused when it ships work nobody finished checking.
 - An orchestrator can change how its project releases in its own repository, and have the release still checked.
 - An agent can have a Prompt refused when it is too long to survive compaction.
 - An agent can read how to make room in a Prompt when its length is refused.
 - An architect can let an agent other agents start read a project and never change it.
 - An architect can keep an agent other agents start off other machines, unless its file allows them.
 - An agent can trust that no Subagent changes the branch of the folder they share.
 - An agent can switch to any branch or tag by its name.
 - An agent can have a Module file or a design refused when it lacks a section.
 - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
 - A builder can commit a design in the shape it was accepted in, from any worktree.
 - An architect can keep working in their own browser while agents drive a headless one.
 - An agent can edit code that launches a browser with a Python script.
 - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
 - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
 - An agent can answer a person in a direct message.
 - An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
 - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
 - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
 - A person can trust that a late thread on the Board is late because of its Owner.
-- An agent can close a thread once that thread's work is on the development branch.
+- An agent can close a thread once its work is on the development branch, and in a project that releases, once a release that ships it closes.
+- An orchestrator can close a release only with every thread it ships, and read the command that does it.
-- An agent can read which temporary folder its thread left on the disk when it closes the thread.
+- An agent can read which temporary folder its thread left on the disk when it pushes the thread, or closes work never pushed.
 - An agent can close a post once its work is finished, with no stage on it.
 - An agent can have a task refused when it is filed without saying how important it is.
 - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
 - An agent can have a design or a build refused when nobody found the cause of its Problem.
 - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
 - An agent can have a commit refused when it changes the Pipeline without a post where Jordan said yes.
```

### Precedent

ESLint: one rule refuses one action with a message and a fix. No deviation.

### API

none: the package has no Module.md, and its rules are listed under Files.

### Depends on

- cmod Board, through `Board.thread` and `Board.threads`
- git

## Related work

Decisions: none.
Designs: `docs/designs/a-release-asks-its-check-itself/design.md`, whose `board-check release` runs `releaseLack` and so counts proved, pushed threads too.
Other projects: none. The context engineer changes `/build`, `/check-proof`, `/board`, and the Pipeline once this is on master.

## Overlaps

none

## Verification

`zsh packages/rulebook/tests/release-closes.sh`, in a releasing test repository, prints 0 failed and:
- a release whose shipped thread is at verify, accepted, and pushed moves to build: passed
- the same with its commit unpushed: refused
- the builder's close of the pushed thread: refused
- the release closed alone: refused, printing the command
- the release closed with each listed thread in one call: passed
- a development push while `/tmp/<thread>` exists: refused
- a canceled task with `/tmp/<thread>`: refused
- a close in a project with no release: passed

`build-verdicts.sh`, `release-verdicts.sh`, `claim-stages.sh`, and `rulebook check` keep 0 failed and 0 errors.

## Done when

- A release moves to build with pushed threads still open at verify: case 1.
- Closing the release closes what it ships, and nothing closes that earlier: cases 3 to 5.
- The folder is read at the push: case 6.

## Revisions

1. The first design, from shape A.
