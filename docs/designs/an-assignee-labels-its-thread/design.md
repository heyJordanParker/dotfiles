# An agent can label the thread it is assigned, whatever its inbox holds

## Problem
An agent that works a thread in another channel cannot move it to `stage=verify`, so finished work stays open. Two sessions hit it on 2026-12-23, on #th_jrabowthlqbd and #th_n7otvu3v2kdo (#th_im47xhsxaq6g).

Cause: the check `limit-board-labels-to-own-channel` lets the assignee through, and learns who the session is from the first item of its inbox. An empty inbox names nobody, so the assignee is refused. An agent that works its inbox to empty, as collaboration.md asks, is the one that gets refused.

## packages/rulebook
### Capabilities
No line changes. This restores one that exists: an agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
### Precedent
GitHub's `CODEOWNERS`, as the rest of these checks. Deviation: none new.
### API changes
```diff
  lib/board.ts
- isAssignee(thread: Thread, reader: string | undefined): boolean
+ isAssignee(thread: string, channel: string, session: string | undefined, board?: readonly string[]): boolean
```
It will ask `cmod board tasks <channel> --for <session> --state all` and look for the thread. The Board itself matches a session to the tasks assigned to it or claimed by it.
### Depends on
`cmod board tasks --for`, which exists.

## Overlaps
`limit-board-schedules-to-own-threads` reads the inbox the same way. With an empty inbox it refuses nothing, and nobody was stopped by it, so it stays.

## UX changes
none

## Architecture
1. The Board answers who a task is for. The check no longer works it out from another list.
2. The question runs only for a label on a thread outside the session's own channel.

## Verification
- `packages/rulebook/tests/board-task-assignees.sh`: a session with 0 items in its inbox labels the task it is assigned, in a channel that is not its folder. Another session is refused on that task. A task that is already complete still passes for its assignee.
- The old check on the same empty inbox answers that the session is not the assignee.

## Done when
- A session with an empty inbox labels a thread assigned to it in another channel.
- The same command from another session is refused.

## Revisions
1. The first design.
