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

A release counts a thread finished once it is at `verify` with an accepted proof and its commits are on the development branch. The orchestrator closes the release with `board-ship <release> <result>`, a new program beside `board-check`, which completes each thread under `Ships:` and then the release, as semantic-release's success step marks each issue a version ships. Before it closes anything, `board-ship` hands each close to `rulebook hook PreToolUse` as the command an agent would type, so every close rule judges it, and it closes nothing when one is refused. `require-releases-behind-closes` lets a thread close once a release of its own channel, at `verify`, lists it under `Ships:`, so the threads close before their release. rulebook refuses a plain close of a release while a thread it ships is open, and names `board-ship`. `Ships:` stays our convention, read only by our programs, so cmod's Board changes nothing. Until the release, the thread waits with its orchestrator, unclaimed and with no due, and the builder's session ends. The temporary folder is read at the development push, where the builder's work ends.

## Ways

- A, `board-ship`: gives every row below.
- B, a Hook that closes shipped threads on the release's close: runs only in an agent's shell, and leaves a pushed thread with its builder.
- C, threads may close at the push as today: breaks "The thread closes at its release".
- D, cmod's Board closes what `Ships:` names: Jarvis refused it, because cmod is open source and our post's wording would become its public API.

The rows: the close at the release in every project that releases, no shipped thread closed by hand, an owner and no due while a pushed thread waits, a proved and pushed thread counted finished, the folder read once at the push, and unchecked work refused.

## User's perspective

A builder in a project that releases ends its work at the push. Its orchestrator closes the release with one call, and every thread it ships closes with it. In dotfiles, a thread closes at its push as today.

## UX

A PHP# builder pushes, then hands the thread back instead of closing it:

```text
$ cmod board tasks release @<thread>
$ cmod board label @<thread> --unset due
$ cmod board tasks assign @<thread> <the orchestrator's profile>
```

A builder that closes it anyway is refused, with the handover. The orchestrator closes the release:

```text
$ board-ship @<release> "0.13.0 is out"
completed 14 threads under Ships:, then @<release>
```

A thread under `Ships:` whose folder still stands stops the whole release, and nothing closes:

```text
$ board-ship @<release> "0.13.0 is out"
refused, nothing closed: @<thread>
error  global/commands/require-deleted-folders-before-close
```

A plain close of that release is refused:

```text
$ cmod board tasks complete @<release> "0.13.0 is out"
error  global/commands/require-releases-behind-closes
14 threads this release ships are open. Close it with: board-ship @<release> "0.13.0 is out"
```

UX.md: none.

## Architecture

```mermaid
flowchart TB
  push["git push to the development branch"] -->|accepted proof| proofs["require-accepted-proofs-behind-pushes"]
  push -->|no /tmp folder of a landing thread, changed| folders["require-deleted-folders-before-close"]
  close["tasks complete of a thread"] -->|pushed commits| pushed["require-pushed-before-complete"]
  close -->|releasing project: a release at verify in its channel lists it, new| behind["require-releases-behind-closes"]
  release["release to build, or publish"] -->|each shipped thread proved and pushed, changed| lack["lackOf in lib/verdicts.ts"]
  lack -->|unpushedOf, moved| releases["lib/releases.ts"]
  ship["board-ship, new"] -->|each close first, as a PreToolUse payload| hook["rulebook hook"]
  hook -->|every close rule| close
  ship -->|completes each thread under Ships:, then the release| board["cmod Board"]
  behind -->|refuses a plain close of a release with open Ships: threads| ship
```

The fault: `lackOf` uses the close as the only mark of finished work, so the close cannot wait for the release.

The checks that refuse an agent, each with its case, stand under Refusals in [breadboard.md](breadboard.md).

The five questions:
1. It copies semantic-release's success step: the release program marks each issue the version ships.
2. rulebook copies ESLint, one rule refusing one action, and each change is such a rule.
3. Stage and verdict live on the Board, commits in git, the shipped list in the release's first post, each once.
4. Today's Architecture stores all three. Only `lackOf` reads the wrong one, and nothing new is stored.
5. A release closes with one call, which closes what it ships.

The files each change touches stand under Files in [breadboard.md](breadboard.md).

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
+- An orchestrator can close a release, and every thread it ships, with one call.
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

- cmod Board, through `Board.thread`, `Board.threads`, and `cmod board tasks complete`
- git

## Related work

Decisions: none.
Designs: `docs/designs/a-release-asks-its-check-itself/design.md`, whose `board-check release` runs `releaseLack` and so counts proved, pushed threads too.
Other projects: none changes code. The context engineer changes `/build`, `/check-proof`, `/board`, and the Pipeline once this is on master, with the builder's handover at the push.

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

- `board-ship` of that release in a test user's Board: each `Ships:` thread completed, then the release
- a plain close of a release with an open `Ships:` thread: refused, naming `board-ship`
- `board-ship` while one `Ships:` thread keeps `/tmp/<thread>` or an unpushed commit: refused, no thread closed
- a close of a thread listed by a release of another channel, or by one not at verify: refused

`build-verdicts.sh`, `release-verdicts.sh`, `claim-stages.sh`, and `rulebook check` keep 0 failed and 0 errors.

## Done when

- A release moves to build with pushed threads still open at verify: case 1.
- A pushed thread waits with its orchestrator, with no due and no builder session: cases 3 and 4.
- One `board-ship` closes the release and what it ships, and nothing closes them earlier: cases 3, 5, 9, and 10, and every close rule judges each of its closes: cases 11 and 12.
- The folder is read at the push: case 6.

## Revisions

1. The first design, from shape A.
2. The Board closes what a release ships, so nobody closes it by hand and the browser app closes it too. A pushed thread waits with its orchestrator, unclaimed and with no due. "A project that releases" is defined.
3. `board-ship` closes what a release ships, instead of cmod's Board, so `Ships:` stays our convention. The Ways became a list.
4. `board-ship` hands each close to `rulebook hook` before it closes anything, and a thread may close once a release of its channel at `verify` lists it, so the close rules judge its closes and pass them in order.
