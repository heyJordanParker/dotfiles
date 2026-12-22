# What an agent deletes from a temporary folder frees the disk

## Problem
The Mac that every project builds on is 95% full, and an agent that cleans up frees nothing. On 22 December agents deleted 11 GB of test data from `/private/tmp/ct`, and all of it stayed on the disk. A full disk stops the builds of every project.

The shell's `rm` moves everything to the Trash, for agents as for Jordan. That protects a project file an agent deletes by mistake. It protects nothing in a temporary folder, where agents keep test databases and copies.

The Trash holds 98 GB in 2,424 items. The Trash's own record says where 696 of them came from:

| Deleted from | Items |
| --- | --- |
| a temporary folder | 569, about 70 GB |
| a project, dotfiles, or `~/.claude` | 119, under 1 GB |
| Jordan's Library and Applications, all of Notion Mail | 8 |
| no record | 1,728, about 27 GB |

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
none. The package gains one test, `tests/deletes.sh`.
### Depends on
packages/zsh, whose `rm` its delete rule sends agents to.

## Overlaps
none. The rule decides where an agent may delete, and the shell decides whether a delete can be undone.

## UX changes
none. What Jordan deletes in his terminal or in Finder goes to his Trash as today.

## Architecture
1. The change stays inside one function of zsh's startup file, which already replaces `rm`.
2. zsh's startup files still hold as the Precedent of the package.
3. The work needs two facts: where the path really is, and whether a person typed the command. zsh knows both, so nothing is stored.
4. Today's Architecture supports it.

What it costs: an agent that deletes the wrong temporary file cannot get it back. A command Jordan runs in Claude Code with `!` counts as an agent's, in temporary folders only.

A session copies `rm` when it starts, so a session running now keeps the old one until it restarts.

What is already in the Trash:
1. The 569 items recorded as deleted from a temporary folder are deleted for good. Agents may not delete in the Trash, and this cannot be undone, so Jordan says yes first.
2. Items with no record stay, because nothing shows who deleted them. Finder's setting to remove items after 30 days is on.
3. Jordan's 8 items and the 119 from projects stay too.

Rejected:
- Real deletes for agents everywhere: a project file deleted by mistake would be lost, to free under 1 GB.
- A job that empties the Trash: it would have to guess which items are Jordan's.

## Verification
- `zsh packages/rulebook/tests/deletes.sh` passes its 10 cases. 5 of them fail on today's shell.
- In a new session, an agent deletes a 1.5 GB file from `/tmp`, and `df` shows about 1.5 GB more free.
- `rulebook check` finds no new error in any project.

## Done when
- A large temporary file an agent deletes frees its space on the disk. It frees 0 MB today.
- A file Jordan deletes in his terminal still goes to his Trash.
- The 569 items agents deleted from temporary folders are out of the Trash, and Jordan's 8 items are still in it.

## Revisions
1. The first design.
