# Every computer runs the newest instructions, hooks, and settings

## Request
none. Agents hit it on two computers on 12-24.

## Related requests
none. On the Board and in his sessions, Jordan typed nothing about how dotfiles reaches his other computers.

## Problem
A person or an agent opens a session on another computer and gets old instructions, hooks, and settings, because nothing updates the copy of dotfiles there after a push. On 12-24 the server's copy was 326 commits behind, so its sessions had no usage line and no `/accounts`. The Mac Studio's was 17 behind, so each prompt there waited on a hook that was already fixed. An agent updated both by hand, and the server was 8 behind again four hours later. dotfiles got 323 commits in the last 7 days.

The daily update of the installed tools also fails on the Mac Studio, with `env: node: No such file or directory`, because launchd starts it without Homebrew's folder in `PATH`. So its tools fall behind too.

### Cause
`setup.sh` clones the copy once, and `tools-autoupdate` updates only the installed tools.
With it taken away: `tests/bin/dotfiles-autoupdate.sh` passes, and a pushed commit reaches the copy.
With it back: the same test on today's script prints `FAILED  a pushed commit reaches the copy`.

## Why
A fix to an instruction or a hook helps every session, on whichever computer it runs.

## Goal
none

## Current state
An agent finds an old copy by chance, and merges it by hand over SSH.

## Solution
Each computer updates its own copy every 5 minutes. It keeps the copy's uncommitted edits. When it can't, it changes nothing, and the dotfiles orchestrator gets a message after an hour.

## User's perspective
Sessions on every computer follow the same instructions. Nobody signs in to update one. The edits Claude Code and other programs make to the shared files on a computer stay there.

## UX
none

## Architecture
```diff
  setup.sh
    tools-autoupdate start
      daily at 04:00       tools-autoupdate            the installed tools
+     every 5 minutes      tools-autoupdate dotfiles   this copy of dotfiles
+       git fetch                                      GitHub out of reach: the next run tries again
+       a trial merge of the uncommitted edits         a conflict: nothing changes
+       git merge --ff-only                            the edits stay
+       scripts/sync.py                                links and Hook wiring, once per commit
+       stuck for an hour: cmod sessions send          the dotfiles orchestrator, once
```
1. It copies chezmoi, which keeps dotfiles on several computers: `chezmoi update` runs `git pull --autostash --rebase` and then applies the files.
2. The Precedent of `tools-autoupdate`, `brew autoupdate`, still holds: one script schedules itself through launchd or systemd.
3. The work needs two facts, the newest commit and the copy's own edits. Git holds both.
4. Today's Architecture supports it: `scripts/sync.py` already applies a changed copy.
5. One call updates the copy, and decides inside how.

The trial merge deviates from chezmoi. Without it a conflict writes its markers into `settings.json`, and Claude Code then can't read its settings.

A copy with commits that were never pushed is left alone and reported, because the update can't know whether they are finished.

A run with nothing new is one `git fetch`, 0.5 to 3.5 seconds of waiting on the network and under 0.2 seconds of CPU.

## packages/bin, `packages/bin`
### Capabilities
none is recorded. The work keeps what the root `CLAUDE.md` promises, one setup on every computer.
### Precedent
Homebrew's `brew autoupdate` for the schedule, and chezmoi's `update` for the copy.
### API
```diff
  tools-autoupdate
  tools-autoupdate start
+ tools-autoupdate dotfiles
```
### Depends on
git 2.38 or newer, `scripts/sync.py`, and cmod for the message

## Related work
Decisions: none
Designs: none

## Overlaps
none

## Plan
1. The script and its test.
2. `tools-autoupdate start` on the server, the Mac Studio, and the MacBook.

## Verification
`bash tests/bin/dotfiles-autoupdate.sh` prints 12 lines that start with `ok`.

## Done when
- A commit pushed to `master` is on the server and the Mac Studio within 5 minutes with nobody signing in, shown by `git log -1` there.
- `git diff` there shows the same edits as before.
- The daily update of the tools passes on the Mac Studio when launchd starts it.

## Revisions
1. The first design.
