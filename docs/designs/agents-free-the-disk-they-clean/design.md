# What an agent deletes from a temporary folder frees the disk

## Problem
The Mac that every project builds on is 95% full, and an agent that cleans up frees nothing. On 22 December agents deleted 11 GB of test data from `/private/tmp/ct`, and all of it stayed on the disk. A full disk stops the builds of every project.

The shell's `rm` moves everything to the Trash, for agents as for Jordan. That protects a project file an agent deletes by mistake. It protects nothing in a temporary folder, where agents keep test databases and copies.

It fills the disk now. Everything in the Trash came in on 22 December, about 20 GB an hour in the evening, and 44 GB is free.

The Trash holds about 102 GB in 2,442 items. Two facts say where an item came from: the Trash's own record of its folder, and its file group. A file made in `/tmp` gets the group `wheel`, and one made in a project or in Jordan's home gets `staff`.

| Came from | Shown by | Items | Size |
| --- | --- | --- | --- |
| a temporary folder | the record | 576 | 70.4 GB |
| a temporary folder | the group `wheel`, with no record | 823 | 29.1 GB |
| a project, dotfiles, or `~/.claude` | the record | 118 | 0.8 GB |
| Jordan's Library and Applications, all of Notion Mail | the record | 8 | 0.3 GB |
| unknown | no record, and the group `staff` | 917 | 1.7 GB |

I deleted a 1.5 GB file from `/tmp` with each version of `rm`:

| `rm` | Space freed |
| --- | --- |
| today's | 0 MB |
| this design's | 1,510 MB |

Source: the project manager's Kanban Meeting on 22 December, and #th_6jg2jrxo7uoa.

## packages/zsh
### Capabilities
The package has no Capabilities.md. The build writes it:
```diff
+ - An agent can free disk space by deleting its own temporary files.
+ - A person can get back a file that they or an agent deleted from a project.
```
### Precedent
zsh's own startup files, as its Precedent.md says. Deviation: none.
### API changes
```diff
  rm <paths>
-   moves every path to the Trash
+   deletes a path inside a temporary folder, when an agent or a script runs it
+   moves every other path to the Trash
```
A temporary folder is `/tmp`, or `/var/folders`, where macOS keeps `$TMPDIR`. The path is judged after its links and `..` are followed. An agent's shell is one nobody types in, which zsh reports as not `interactive`.
### Depends on
`trash`, and the next `rm` on the path. In Claude Code that is its own guard, which still refuses system folders.

## packages/rulebook
### Capabilities
No line changes. "An agent can have a delete refused outside the folders agents may clean" holds as it is, and `/tmp` is one of those folders.
### Precedent
ESLint's shared config with custom rules. It stays as it is.
### API changes
none. The package gains one test, `packages/rulebook/tests/deletes.sh`.
### Depends on
packages/zsh, whose `rm` its delete rule sends agents to.

## Overlaps
none. The rule decides where an agent may delete, and the shell decides whether a delete can be undone.

## UX changes
One. When Jordan deletes a file in a temporary folder with `!` in Claude Code, it is gone for good. Today it goes to his Trash. The shell cannot tell his `!` from an agent's command.

What he deletes in his terminal or in Finder goes to his Trash as today, and so does a project file he deletes with `!`.

## Architecture
1. The change stays inside one function of zsh's startup file, which already replaces `rm`.
2. zsh's startup files still hold as the Precedent of the package.
3. The work needs two facts: where the path really is, and whether a person typed the command. zsh knows both, so nothing is stored.
4. Today's Architecture supports it.

What it costs: an agent that deletes the wrong temporary file cannot get it back.

**When the filling stops.** Claude Code copies the shell's functions into `~/.claude/shell-snapshots/` when a session starts, and reads that copy again for every command. So the build also replaces `rm` in every copy that holds today's version, once. Every running session then frees the space from its next command, with no restart. I ran this on duplicates of all 125 of them: each still loads, and the patched copy of my own running session freed a 500 MB file.

**What is already in the Trash,** in this order:
1. The change to `rm` ships first, so the space does not fill again.
2. The items from a temporary folder, 1,399 of them and about 99 GB, are deleted for good after Jordan says yes. The build counts them again by the same two facts. Agents may not delete inside the Trash, so his yes also covers the way: they are moved to a temporary folder and deleted there.
3. The other 1,043 items stay, under 3 GB. Finder's setting to remove items after 30 days is on.

What Jordan is asked, once this design is accepted:
> **Delete about 99 GB of temporary files from your Trash?** These 1,399 items were made in or deleted from temporary folders. Nearly all are agents' test databases and copies. The Trash does not record who deleted an item, so a temporary file of your own would go with them. This cannot be undone. Your Notion Mail items, project files, and everything of unknown origin stay.

Rejected:
- Real deletes for agents everywhere: a project file deleted by mistake would be lost, to free under 1 GB.
- A restart of every session: it stops running work, and the disk fills until the last one restarts.
- A job that empties the Trash: it would have to guess which items are Jordan's.

## Verification
- `zsh packages/rulebook/tests/deletes.sh` passes its 10 cases. 5 of them fail on today's shell.
- In a new session, an agent deletes a 1.5 GB file from `/tmp`, and `df` shows about 1.5 GB more free.
- A session that was running before the change deletes a large file from `/tmp`, and `df` shows its size as free.
- An hour later, no new item in the Trash came from a temporary folder.
- `rulebook check` finds no new error in any project.

## Done when
- A large temporary file an agent deletes frees its space on the disk. It frees 0 MB today.
- A file Jordan deletes in his terminal still goes to his Trash.
- The items from temporary folders are out of the Trash, and the 8 items from Jordan's Library and Applications are still in it.

## Revisions
1. The first design.
2. Running sessions get the new `rm` at once. The file group shows where 29 GB with no record came from. The question to Jordan says only what the record shows, and `UX changes` names his `!`.
