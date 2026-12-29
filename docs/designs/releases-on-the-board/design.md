# Jordan reads each release apart from each merged thread, as a GitHub team reads its releases apart from its closed issues

## Request

> two, this reveals a fundamental issue in our own process – we're assuming threads are shippable individually & our processes reinforce that
>
> releases should be, in some shape, reflected on the board and in our process.
>
> right now our shape allows for a thread & equated that to a push on master & release, blurring the lines of what's what
>
> this isn't fixed by an agent "fixing" the bad state every time. it's fixed by shifting left & looking at what are we doing wrong here fundamentally & fixing it
>
> give me a better proposal
> (27 December)

> is this similar to how people would do it using github PR, issues, and so on?
>
> we want to use a human precedent for everything
> (29 December, on revision 4)

"Release" is one version of one project going to its Users. "Human precedent" is the way a team of people works on GitHub: an issue for the work, a pull request for the change, a release for the version. Revision 4 kept each thread open until its release, which neither GitHub nor Jira does, so this revision copies GitHub whole. [frame.md](frame.md) holds his earlier words: releases come in batches with each project's own process, master holds only complete work, and no check runs after a release.

## Related requests

[every-piece-of-work-is-shaped-modeled-and-proposed](/Users/jordan/dotfiles/docs/designs/every-piece-of-work-is-shaped-modeled-and-proposed/design.md): his 12-17 process, whose "release" and "closed" rows put a release step on each thread.

## Problem

Jordan reads a merged thread as released. The daily flow numbers in how-we-work call every closed thread a release, under "Releases/day" and "Todo→release", so on 29 December Dent's row read 39.7 releases a day while Dent tagged 5 versions in those 7 days, v3.10.0 to v3.13.0. The proposals after his 12-17 process then moved the release onto each thread, first with `board-ship`, then with revision 4.

## Why

He reads how much work is merged and how much is out to Users, per project, in the same words a GitHub team uses.

## Goal

none

## Current state

- A builder pushes a thread's branch to the development branch once its proof is accepted, and closes the thread, as a merged pull request closes its issue.
- A release is a thread whose first post lists every thread it ships under `Ships:`, also a finished part of a thread still open, as a GitHub release's notes list each merged pull request.
- rulebook refuses a release that holds a commit its `Ships:` leaves out, or that lists a thread nobody approved.
- The flow numbers count every closed thread as a release.

## Root cause

**Root cause:** the flow numbers name a closed thread a release, so the number Jordan reads every morning says that each thread ships alone. The proposals that followed took that meaning and gave each thread a release step.
**Also causes:** `board-ship`, and revision 4's open thread waiting for its release.
**Proof:** `flow-numbers.ts` defines "Releases/day: completions over the 7 days before today"; the Pipeline's step 6 closes a thread at its push; `require-release-threads.ts` reads `Ships:`; all read on 29 December.
**Decided by:** the project manager, for the flow numbers.

## Solution

Our process stays GitHub's: a thread closes at its merge, and a release thread ships a batch of them. The flow numbers count release threads as releases and every other closed thread as merged, in GitHub's words.

## Ways

| What he wants | CURRENT | Revision 4, Jira's versions | GitHub's issues and releases |
|---|---|---|---|
| "use a human precedent for everything" | yes | no: Jira closes an item at its merge too | yes |
| "releases should be ... reflected on the board" | yes | yes | yes |
| no thread "equated ... to a push on master & release" | no: the flow numbers | yes | yes |
| no agent "fixing" the bad state | yes | yes | yes |
| releases in batches, with each project's own validation | yes | yes | yes |
| no check after a release | yes | no: a thread's close waits on production | yes |

## User's perspective

He reads every morning how many threads each project merged and how many versions it released, apart. He opens a release thread and sees what it ships, as today. A closed thread means merged, as a closed GitHub issue does. He gives up nothing.

## UX

He reads the morning flow numbers in how-we-work. On 29 December Dent's row read:

```text
Project  Open  Started  Waiting  Todo→release h  Review rounds  Releases/day, 7d
dent     92    23       38       1.3            1.4            39.7
```

Dent tagged 5 versions in those 7 days. After the change the same week reads:

```text
Project  Open  Started  Waiting  Cycle time h  Review rounds  Merged/day  Releases/day
dent     92    23       38       1.3           1.4            39.7        0.7
```

"Cycle time" is Linear's word for the hours from start to close. The release thread, its `Ships:`, and the Board stay as they are. He approved none of this yet.

## Architecture

![Our work process, today and proposed](artifact:ar_jaxb4dbpi4bd)

- **A thread** is an issue and its pull request in one. It closes when its branch reaches the development branch with an accepted proof, as GitHub closes an issue when the pull request that names it merges. A thread of long work that reaches master in finished parts stays open until its last part, as an issue that pull requests only reference.
- **A release thread** is a GitHub release: its first post holds the notes, `Ships:` with each thread that has a commit since the last version, and its orchestrator ships it by its project's own release program and validation. It closes once its version is out, and tags Jordan with each user-facing change to try.
- **The flow numbers** read a completed thread whose first post holds `Ships:` as a release, and every other completed thread as merged. "Todo→release" becomes "Cycle time".

The fault in today's Architecture is one word: the flow numbers call a merge a release. No check changes.

**The five questions:**
1. It copies GitHub's issues, pull requests, and releases whole, with Linear's cycle time for the hours, as the Board's stages copy Linear.
2. Yes: the Board's Precedent, Linear, also closes an issue at its merge.
3. Facts: a thread's merge, on the development branch; what a release ships, in its `Ships:`; whether a version is out, in the production branch. The flow numbers count both from the Board.
4. Today's Architecture holds it: release threads and `Ships:` exist. Only the flow numbers change.
5. One call: `cmod run .claude/skills/flow-numbers/flow-numbers.ts`, as today.

**Data:** none moves.

## Flow numbers, `parkerlabs/.claude/skills/flow-numbers`

### Capabilities
```diff
  - A person can read every project's open, started, and waiting tasks.
  - A person can read the claims each agent holds, and their age.
- - A person can read the hours from todo to release.
+ - A person can read each project's cycle time, the hours from todo to close.
  - A person can read the review rounds per thread.
- - A person can read the releases per day.
+ - A person can read each project's merged threads per day.
+ - A person can read each project's releases per day.
```
### Precedent
GitHub's Insights, with Linear's cycle time.
### API
```diff
  cmod run .claude/skills/flow-numbers/flow-numbers.ts
- Releases/day: completions over the 7 days before today
+ Merged/day: completed threads with no Ships:, over the 7 days before today
+ Releases/day: completed threads with Ships:, over the 7 days before today
- Todo→release h, median
+ Cycle time h, median
```
### Depends on
the Board.

## Related work

Decisions: 0024, the 12-17 process: its "release" row is a thread's `verify`, and its "closed" row is Jordan's try from the release thread.
Designs: the 12-17 process above; a-thread-closes-at-its-release, revision 4, refused and replaced by this one.
Other projects: the project manager changes the flow numbers.

## Overlaps

none

## Verification

- `cmod run .claude/skills/flow-numbers/flow-numbers.ts` prints Merged/day and Releases/day for each project, and Dent's Releases/day matches its version tags of the last 7 days, 0.7 for the week of 22 December.

## Done when

The morning flow numbers show each project's merged threads and releases apart, and every prompt about a thread's close and a release stays as it is.

## Revisions

5. Copies GitHub whole: a thread closes at its merge, as today, and only the flow numbers change; revision 4 kept each thread open until its release, which no GitHub or Jira team does.
4. A thread waits open at `verify` with its eight stages unchanged, and the release validates the version as a whole, so no change is checked twice; revision 3 added a stage and a second check.
3. A thread waits until its version is out, and is completed and tried as itself; a finished part of long work is its own thread. Revision 2 completed each thread at its push, and kept PHP#'s releases refused.
1. Shape A, Jira's versions, from his request and two fresh agents' shapes.
