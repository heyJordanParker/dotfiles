# An agent on a Linux computer keeps its session while builds fill `/tmp`

## Request
none. Dent's builders lost what they had: their sessions and running commands.

## Related requests
> Shit should be fast & not accumulate
> <cite>Jordan, 12-26</cite>

It was about the Mac's temporary folder. Files in `/tmp` on boxy pile up in memory, where they do more harm.

## Problem
Dent's five builders run on boxy all day and clone and build in `/tmp/<thread>`. On 12-26, between 07:40Z and 08:48Z, boxy's kernel ran out of memory. It killed 10 Claude Code processes and `cmod serve` 3 times. The builders lost 13 running commands, and one stood still for 13 minutes.

### Cause
1. The kernel killed the sessions because 62 GB of memory and 8 GB of swap were full. Its log names each process.
2. `/tmp` was the largest part found, with 25 GB. On boxy it is a memory disk that may grow to 32 GB, and the swap is compressed memory as well, so no file there can leave memory. `findmnt /tmp` and `swapon --show` print both.
3. systemd mounts `/tmp` in memory unless its `tmp.mount` unit is masked, and Arch Linux ships it that way. `rules/tools.md` sends every clone and build to `/tmp`, and `setup.sh` leaves the mount as it finds it.

**Root cause:** nobody decided where `/tmp` stands on a Linux computer that `setup.sh` sets up, while `rules/tools.md` puts whole builds there.
**Also causes:** nothing found. The other Linux computer runs Ubuntu 24.04, where `/tmp` is on the disk.
**Proof:** 400 MB written to `/tmp` on boxy raised its shared memory from 16,846 to 17,140 MB, and deleting them brought it to 16,740 MB. The same 400 MB on the disk raised nothing: 16,637 MB.
**Decided by:** the dotfiles orchestrator.

## Why
An agent's session and commands run to their end while other agents build.

## Goal
none

## Current state
Each file an agent writes to `/tmp` on boxy takes memory until somebody deletes it.

## Solution
`setup.sh` masks `tmp.mount` on every Linux computer that runs systemd. From the next start, `/tmp` is a folder on the disk.

## User's perspective
Agents keep the same path, `/tmp/<thread>`, and their files no longer take memory. A restart no longer empties `/tmp`. systemd's own cleaner still deletes what nobody used for 10 days.

## UX
none

## Architecture
```text
before                                after
tools.md -> /tmp/<thread>             tools.md -> /tmp/<thread>
/tmp     -> memory, up to 32 GB       /tmp     -> the disk, 1.3 TB free
setup.sh -> leaves the mount          setup.sh -> masks tmp.mount
```

1. It copies one Precedent, systemd's own documented switch for this mount.
2. The Module's Precedent holds.
3. The one fact is where `/tmp` stands, and systemd's unit holds it.
4. The Architecture supports it: `setup.sh` already sets up each computer's system services.
5. No call changes.

The work adds one command to `linux_system` in `setup.sh`. It moves no data, and adds no Decision.

## Computer setup, `setup.sh`
### Capabilities
none changes
### Precedent
systemd, `TEMPORARY_DIRECTORIES`: `systemctl mask tmp.mount` keeps `/tmp` on the disk.
### API
`setup.sh`, unchanged
### Depends on
systemd

## Related work
Decisions: none
Designs: none
Other projects: none

## Overlaps
none

## Verification
`findmnt -no FSTYPE -T /tmp` on boxy prints `btrfs` after its restart. A file of 400 MB written there leaves `Shmem` in `/proc/meminfo` as it was.

## Done when
- `findmnt -no FSTYPE -T /tmp` on boxy prints `btrfs` after a restart.
- `systemctl is-enabled tmp.mount` prints `masked` after `setup.sh` on a Linux computer with systemd.
- `journalctl -k | grep "Out of memory"` on boxy shows no session killed since the change.

## Revisions
- 1: the first.
