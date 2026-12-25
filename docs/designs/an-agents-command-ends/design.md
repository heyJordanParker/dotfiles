# An agent's command ends, or fails with an error the agent reads

## Request
none. The project manager found it while checking which builders stand still.

## Related requests
> we lost nearly NINE HOURS on waiting on fucking tests???

Jordan, 12-25. A builder that waits on nothing is the same loss.

## Problem
An agent wants the result of its command. A command that reads an input nobody gives it never ends, so the agent stands still, and the Board shows its thread as running because background work renews the claim. On 12-25 three commands on one Mac stood like that for 2 to 5 hours. One held an urgent PHP# thread.

### Cause
1. The interpreter builder of PHP#, php#, and cmod each ran a command with a here-document in it, followed by a `grep`, `ai-slop-lint check`, or `tail` that got no file. All three processes hold an open socket as their input, as `lsof` shows.
2. Claude Code gives a command with a here-document an open socket for its input, and `/dev/null` to any other. One command of each kind shows it.
3. Two of the three got no file because `ls -t <files> | head -1` printed an error. In an agent's shell `ls` is eza, whose `-t` wants the name of a time field.
4. Claude Code copies the functions of `.zshrc` into each agent's shell, so an agent gets what we set up for a person at a terminal.

**Root cause:** we set up one shell, for a person, and agents get a copy of it: `ls` in `packages/zsh/.zshrc` is a person's view of a folder, and nothing gives an agent's command an input that ends.
**Also causes:** 461 results in two days in which `ls -t` failed, in 150 transcripts across the projects. Every bare `ls` of an agent hung until 12-16, and that fix changed only `ls`.
**Proof:** `tests/bin/agent-shell.sh` runs the three endings of these commands with an open input. With today's files all three never end. With the changed files all three end.
**Decided by:** the dotfiles orchestrator.

## Why
An agent reads why its command failed and goes on in the same turn.

## Goal
none

## Current state
The command waits until somebody stops it by hand. `ls -t` prints eza's error and no file.

## Solution
Each command an agent runs starts with an input that is already at its end. `ls` is eza for a person at a terminal, and the system's `ls` for an agent.

## User's perspective
An agent's command that lacks a file ends at once. `ls -t`, and each other option, does what every agent expects of `ls`. A person's terminal stays as it is. An agent loses eza's icons, sizes, and links in a plain `ls`, and gets sizes with `ls -l`.

## UX
none

## Architecture
```diff
  Claude Code     starts /bin/zsh -c "source <its copy of .zshrc> && <the agent's command>"
  .zshenv         runs first in every zsh
+                 an agent's command: its input is /dev/null
  .zshrc          `ls`
-                 eza, for everyone
+                 eza in an interactive shell, the system's ls in any other
```
`.zshenv` knows an agent's command by the `shell-snapshots/snapshot-zsh-` file it starts with, so a Hook and a script keep the input they are given. A here-document and a pipe keep theirs too, because they belong to one program of the command.

1. It copies zsh's startup files alone: `.zshenv` for every shell, `.zshrc` for a person's.
2. The Precedent still holds.
3. An agent never types, so its command has no input. That needs one fact: whether the shell is an agent's.
4. Today's Architecture worked around it with a path added to `ls`. That goes.
5. It adds no call.

No Decision is added.

## zsh, `packages/zsh`
### Capabilities
```diff
  - An agent can run one test file and trust its answer.
  - An agent can free disk space by deleting its own temporary files and build output.
  - A person can get back a file that they or an agent deleted from a project.
+ - An agent can run a command that reads an input nobody gives it, and have it end.
+ - An agent can list files with the options every `ls` has.
```
### Precedent
zsh's own startup files. Deviation: none.
### API
```diff
  rm     ls     bun     cld
```
`ls` keeps its name in both shells.
### Depends on
Claude Code, for the name of its snapshot file.

## Related work
Decisions: none
Designs: none
Other projects: none

## Overlaps
none

## Verification
- `tests/bin/agent-shell.sh` prints `ok` five times.
- `tests/bin/bun-test.sh` still passes.

## Done when
- The endings of the three commands, run by a real agent after a here-document, end by themselves, and it reads the result of each.

## Revisions
1. First version.
