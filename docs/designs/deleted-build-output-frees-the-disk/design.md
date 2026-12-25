# An agent that deletes build output gives the space back

## Request
none. The Problem was found while clearing the Mac's Trash. Jordan approved the delete of the build folders and logs that already stood there.

## Related requests
> Yes, you can clean up the fucking trash. I’m not a babysitter for fuck’s sake.

Jordan, 22 December, on 99.6 GB of temporary files agents had sent to his Trash.

## Problem
An agent deletes build output to free the disk that every project builds on, and nothing comes free. The shell's `rm` moves whatever stands outside a temporary folder to the Trash. On 24 December agents deleted two Cargo build folders of rulebook, 9 GB, and 13 debug logs of Dent, 3 GB. All of it stayed on a disk that was 98% full, until Jordan was asked and said yes.

### Cause
`rm` in `packages/zsh/.zshenv` decides by the path alone: `/tmp`, `/var/tmp`, and `/var/folders` free their space, and every other path goes to the Trash. A build folder stands in a project, so its path looks like the source beside it.

With it taken away: the changed `rm` deleted a marked 1,000 MB folder in `~/Developer`, and the disk gained 1,008 MB.
With it back: on 24 December the two build folders and the logs went to the Trash, and the disk gained 0.

## Why
A build makes its output again, so nobody takes it back from the Trash. Space an agent frees is there at once, and Jordan is not asked to empty his Trash.

## Goal
none

## Current state
An agent deletes a build folder. It moves to Jordan's Trash and stays for 30 days, or until he says yes to a delete.

## Solution
An agent's `rm` deletes for good what a build tool marked as a cache. The mark is the file `CACHEDIR.TAG`, which Cargo, uv, pytest, and Ruff write into the folder they fill.

## User's perspective
- An agent frees the disk by deleting a build folder.
- Jordan still finds a project's own files in his Trash, whoever deleted them.
- A build folder that an agent deletes by mistake is built again, not taken back.
- What Jordan deletes in his terminal or in Finder still goes to his Trash. A marked folder he deletes with `!` in Claude Code is gone for good, as a temporary file is today, because the shell cannot tell his `!` from an agent's command.

## UX
An agent runs `rm -r cli/.target` in rulebook. `df` shows the space as free. It runs `rm -r cli/src`, and the folder is in the Trash.

No UX.md changes.

## Architecture
```diff
  rm <paths>
    a temporary folder            deleted
+   a folder a build tool marked  deleted
    every other path              moved to the Trash
```
The fault today: `rm` asks where a path stands, and never whether it can be made again. The tool that made the folder knows that, and writes it there. `rm` reads the mark in the path itself and in each folder above it, so a part of a build folder counts too.

1. It copies the Cache Directory Tagging Specification, https://bford.info/cachedir/, as GNU tar's `--exclude-caches` reads it: the file's first 43 bytes are the signature.
2. zsh's startup files still hold as the package's Precedent.
3. The work needs one fact, whether the folder can be made again. It is stored once, by the tool that makes the folder.
4. Today's Architecture supports it: the choice stays inside one function.
5. One call, `rm`, with the choice inside.

What git ignores is no such mark. A `.target` folder in the Trash since 22 December holds notes, scripts, and a commit message beside its build output. Git ignores that folder, and no tool marked it, so it keeps going to the Trash.

A log carries no mark, so Dent's debug logs keep going to the Trash.

Wait: `rm` in a folder with no mark reads one file name per folder above it. 20 runs took 2 ms.

Decisions: none

## packages/zsh, `packages/zsh`
### Capabilities
```diff
- - An agent can free disk space by deleting its own temporary files.
+ - An agent can free disk space by deleting its own temporary files and build output.
  - A person can get back a file that they or an agent deleted from a project.
```
### Precedent
zsh's own startup files. Deviation: none.
### API
```diff
  rm <paths>
```
### Depends on
`trash`, and the `rm` next on the path.

## Related work
Decisions: none
Designs: [agents-free-the-disk-they-clean](../agents-free-the-disk-they-clean/design.md) freed the space of temporary folders. This adds the second case to the same function.

## Overlaps
none. The rulebook rule decides where an agent may delete, and the shell decides whether a delete can be taken back.

## Plan
1. `rm` and its test in `packages/rulebook/tests/deletes.sh`.
2. The copies of `rm` that open sessions read, in `~/.claude/shell-snapshots`, so agents have it with no restart.

## Verification
- `zsh packages/rulebook/tests/deletes.sh` passes. Its cases for a marked folder fail before the change.

## Done when
- An agent deletes a marked 1 GB build folder inside a project, and `df` shows about 1 GB more free.
- A source folder deleted beside it is in the Trash.

## Revisions
1. The first design.
