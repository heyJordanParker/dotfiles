# A thread closes at its release

## Request

> sure go aehad
> <cite>Jordan, his yes to his 12-17 process coming back whole</cite>

That process's step 6 says "The thread closes at its release". A thread closes when `cmod board tasks complete <thread>` runs. A release is a thread whose first post lists what it ships under `Ships:`. Today rulebook makes a thread close at its builder's push, and this design moves the close to the release, in every project that releases.

A project releases when its folder has a Board channel and either an `origin/production` branch or a `v*` tag, as `releasingChannel` in `lib/releases.ts` reads it today. Dent, PHP#, constructor, copium, cmod, and oneclaude release. dotfiles has neither, because every computer runs its `master` within five minutes of a push, so its push is its release.

## Related requests

none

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

A release counts a thread finished once it is at `verify` with an accepted proof and its commits are on the development branch. When a release closes, the Board closes each thread its `Ships:` names, as GitHub closes the issue a merged pull request names after `Closes`. The Board does it, so nobody types those closes, and the browser app closes them too. Until then the thread waits with its orchestrator, unclaimed and with no due, and the builder's session ends. The temporary folder is read at the development push, where the builder's work ends.

cmod owns the Board, so its orchestrator builds that closing in a thread of its own.

## Ways

| What he wants, or Users have | CURRENT | A: the Board closes | B: a Hook | C: threads may close first |
|---|---|---|---|---|
| "The thread closes at its release", in every project that releases | no | yes | no | no |
| Nobody closes a shipped thread by hand | yes | yes | yes | no |
| A release closed in the browser app closes what it ships | no | yes | no | no |
| A pushed thread has an owner and no due while it waits | no | yes | no | no |
| A proved, pushed thread at `verify` counts as finished | no | yes | yes | yes |
| The temporary folder is read once, at the push | no | yes | yes | yes |
| A release that ships unchecked work is refused | yes | yes | yes | yes |

B is a Hook, which runs only in an agent's shell. C refuses no early close.

## User's perspective

A builder in a project that releases ends its work at the push. Its orchestrator closes the release in one call, and every thread it ships closes with it. In dotfiles, a thread closes at its push as today.

## UX

A PHP# builder pushes, then hands the thread back instead of closing it:

```text
$ cmod board tasks release @<thread>
$ cmod board label @<thread> --unset due
$ cmod board tasks assign @<thread> <the orchestrator's profile>
```

A builder that closes it anyway is refused:

```text
$ cmod board tasks complete @<thread> "Live on main"
error  global/commands/require-releases-behind-closes
This thread closes when the release that ships it closes. Hand it to your orchestrator:
cmod board tasks release @<thread> && cmod board label @<thread> --unset due && ...
```

The orchestrator closes the release, and the Board closes what it ships:

```text
$ cmod board tasks complete @<release> "0.13.0 is out"
completed @<release>, and the 14 threads under Ships:
```

UX.md: none.

## Architecture

```mermaid
flowchart TB
  push["git push to the development branch"] -->|accepted proof| proofs["require-accepted-proofs-behind-pushes"]
  push -->|no /tmp folder of a landing thread, changed| folders["require-deleted-folders-before-close"]
  close["tasks complete of a thread"] -->|pushed commits| pushed["require-pushed-before-complete"]
  close -->|releasing project: a closed release lists it, new| behind["require-releases-behind-closes"]
  release["release to build, or publish"] -->|each shipped thread proved and pushed, changed| lack["lackOf in lib/verdicts.ts"]
  lack -->|unpushedOf, moved| releases["lib/releases.ts"]
  done["the release completes, on the Board"] -->|closes each thread under Ships:, in cmod| board["cmod Board"]
```

The fault: `lackOf` uses the close as the only mark of finished work, so the close cannot wait for the release.

Checks that refuse an agent:
- A builder in a releasing project closing a proved, pushed thread no closed release lists. Case: every PHP#, Dent, and constructor builder today.
- A builder pushing while `/tmp/<thread>` of a landing thread exists. Case: the close no longer ends its work.

The five questions:
1. It copies GitHub's closing keywords: the release is the merge, `Ships:` the keyword, and the server closes what it names.
2. rulebook copies ESLint, one rule refusing one action, and each change is such a rule.
3. Stage and verdict live on the Board, commits in git, the shipped list in the release's first post, each once.
4. Today's Architecture stores all three. Only `lackOf` reads the wrong one, and the Board gains the one write it lacks.
5. A release closes with one call from anywhere, and the Board closes what it ships.

Files:
- `lib/verdicts.ts`: `lackOf(id, folder)` counts a thread finished when completed, or holding `proofAcceptedAt` with `unpushedOf(id, folder)` empty. `unfinishedOf(ships, folder)` passes the folder.
- `lib/releases.ts`: takes `unpushedOf` from `require-pushed-before-complete.ts`.
- `lib/board.ts`: `threadsAt` reads every page through `cursor` while `older` holds threads, since shipped threads now wait at `verify`.
- `rules/commands/require-accepted-verdicts-on-board-builds.ts`: passes the call's folder to `unfinishedOf`.
- `rules/commands/require-releases-behind-closes.ts`: new, where `releasingChannel(folder)` is set. It refuses a `tasks complete` of a thread with an accepted proof and pushed commits that no completed release lists, found through `threadsAt` and `shipped`, and prints the handover.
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

- cmod Board, through `Board.thread` and `Board.threads`, and its closing of the threads a completed release lists under `Ships:`
- git

## Related work

Decisions: none.
Designs: `docs/designs/a-release-asks-its-check-itself/design.md`, whose `board-check release` runs `releaseLack` and so counts proved, pushed threads too.
Other projects: cmod's orchestrator builds the Board's closing of what a completed release lists under `Ships:`, in a thread of its own. The context engineer changes `/build`, `/check-proof`, `/board`, and the Pipeline once this is on master, with the builder's handover at the push.

## Overlaps

none

## Verification

`zsh packages/rulebook/tests/release-closes.sh`, in a releasing test repository, prints 0 failed and:
- a release whose shipped thread is at verify, accepted, and pushed moves to build: passed
- the same with its commit unpushed: refused
- the builder's close of the pushed thread: refused, printing the handover
- the handover, then a turn end of the builder's starter: passed, the builder ended
- the same thread's close once its release completed: passed
- a development push while `/tmp/<thread>` exists: refused
- a canceled task with `/tmp/<thread>`: refused
- a close in a project with no release: passed

With cmod's closing built, completing the release in a test user's Board leaves each `Ships:` thread completed, from `cmod board tasks complete` and from the browser app.

`build-verdicts.sh`, `release-verdicts.sh`, `claim-stages.sh`, and `rulebook check` keep 0 failed and 0 errors.

## Done when

- A release moves to build with pushed threads still open at verify: case 1.
- A pushed thread waits with its orchestrator, with no due and no builder session: cases 3 and 4.
- Closing the release closes what it ships, and nothing closes that earlier: cases 3 and 5, and the Board check.
- The folder is read at the push: case 6.

## Revisions

1. The first design, from shape A.
2. The Board closes what a release ships, so nobody closes it by hand and the browser app closes it too. A pushed thread waits with its orchestrator, unclaimed and with no due. "A project that releases" is defined.
