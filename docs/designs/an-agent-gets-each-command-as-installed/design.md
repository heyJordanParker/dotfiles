# An agent can run a command and get what that command does everywhere else

## Request
none. The daily architecture review found it, and Jarvis accepted the cause.

## Related requests
> we're just stacking PATCHES & HACKS on top of problems & not shifting left & NOT thinking about the first principles

Jordan, 12-23. Each fault below was patched in the one command that failed, three times in ten days.

> we lost nearly NINE HOURS on waiting on fucking tests???

Jordan, 12-25. Two agents that stood still for hours got there through `ls`.

## Problem
An agent writes a command for the program it knows, and gets another one. On 12-25 two agents asked `ls -t` for the newest file, got an error, and stood still for hours. That call failed 481 times in three days. Another agent's failing test looked green. In the same three days, 76 sessions had a helper of their own refused, because a shortcut of Jordan's has its name.

### Cause
1. An agent runs a command, and it does something else than the agent wrote. `ls -t` answers with an error of another program, `bun test <file>` ran no test and passed, `cd <a folder that isn't there>` can end in another project, and a helper named `g`, `rd`, or `l` is refused with "defining function based on alias". The transcripts of three days hold the last one in 76 sessions of 16 projects.
2. The agent's shell holds other functions and aliases under those names. A live agent's shell holds 204 functions and 254 aliases of `packages/zsh/.zshrc` and the plugins it loads.
3. Claude Code starts a shell that nobody types in, sources `.zshrc` in it, and copies what it finds. Its debug log shows the script.
4. zsh reads `.zshrc` only for a shell somebody types in, so ours was written for that and never says so. Whoever sources it in another shell gets all of it.

**Root cause:** `packages/zsh/.zshrc` holds what a person at a terminal wants, and loads it into every shell that sources it.
**Also causes:** each fault above, the hang of every plain `ls` until 12-16, and the two sessions that stood still over `ls -t` on 12-25. I searched the Board for "alias" and "agent's shell", and the causes of every project's designs. An agent's command ends (docs/designs/an-agents-command-ends) named this cause, and changed only `ls` and the input.
**Proof:** a real Claude Code agent in a home of its own, on this Mac. With today's `.zshrc` its shell holds 245 functions and 252 aliases, `ls`, `cd`, and `bun` are functions, and `g(){ ...; }` is refused. With a `.zshrc` that stops when nobody types, it holds 8 functions, all from Claude Code and `.zshenv`. `ls`, `cd`, and `bun` are the programs and the shell's own, a failing test exits 1, `cd` to a missing folder exits 1, and the helper runs.
**Decided by:** the dotfiles orchestrator.

## Why
An agent's first guess at a command is right, so it neither repeats the command nor builds on a wrong answer.

## Goal
none

## Current state
An agent finds the changed meaning by hitting it, and works around it with `command ls`, `command bun`, or `env -C`. We patch the one command afterwards.

## Solution
`.zshrc` stops at its first line in a shell nobody types in. An agent then gets each program as it is installed. The special cases for agents inside `.zshrc` go.

## User's perspective
An agent's `ls`, `cd`, `bun`, and every helper it names do what they do on any other computer.

- **Jordan's terminal stays as it is,** with every shortcut.
- **The safe `rm` stays for both,** because it stands in `.zshenv`. So do the paths and the input that ends.
- **`python` and `pip` end for agents,** because this Mac has only `python3` and `pip3`. None used either in three days.
- **`bun test` runs Bun's own tests for agents.** `bun run test` runs a project's `test` script, as Bun documents. In one day agents called `bun test` 157 times in two projects, cmod-claude-code and cmod-web-ui. Their scripts are `bun test --parallel=4` and `bun test`, so the answer stays the same.
- **Three projects have a `test` script that does more.** cmod and anyhost's `cli/` build a program first, and rulebook also checks types and runs its Rust tests. The instructions of all three already name the exact command for each case, and none relies on the shell to change it.
- **`bun build` runs Bun's bundler for agents.** `bun run build` runs a project's `build` script. No instruction of ours tells an agent to run a bare `bun build`. The terminal's `bun` also turns `deploy`, `publish`, and `login` into scripts, and no project has a script of those names.

## UX
none

## Architecture
```diff
  Claude Code     starts /bin/zsh -c -l, sources .zshrc, and copies what it finds into every agent's shell
  .zshenv         every shell: the paths, the safe rm, an agent's input that ends
  .zshrc          a person's terminal: prompt, history, keys, plugins, shortcuts
+                 its first line ends it in a shell nobody types in
-                 `ls` asks who runs it
-                 `cd` has a second version for agents, which hides its errors
```
The line is `[[ -o interactive ]] || return`. zsh itself draws this boundary: it reads `.zshenv` always, and `.zshrc` only in an interactive shell. The fault is that a program which sources `.zshrc` by hand goes around it.

What a real agent showed, in a home of its own with a stand-in for Anthropic's API:

- **Its shell:** 8 functions and 2 aliases, against 245 and 252 today. None comes from `.zshrc`.
- **Its programs:** the same paths before and after, both when Claude Code starts with Jordan's full `PATH` and with a bare one.
- **Its start:** Claude Code made the copy in 1.5 seconds, against 4.6 today, in one run each. A copy that takes over 10 seconds is dropped without a word, which happened in the first run with today's file. The agent then works in yet another shell.

1. It copies zsh's startup files alone.
2. The Precedent holds, and better than today.
3. One fact decides it: whether somebody types in the shell. zsh knows it.
4. Today's Architecture worked around it inside `ls` and `cd`. Both go.
5. It adds no call.

No Decision is added.

## zsh, `packages/zsh`
### Capabilities
```diff
  - An agent can run one test file and trust its answer.
  - An agent can free disk space by deleting its own temporary files and build output.
  - A person can get back a file that they or an agent deleted from a project.
  - An agent can run a command that reads an input nobody gives it, and have it end.
- - An agent can list files with the options every `ls` has.
+ - An agent can run a command and get what that command does everywhere else.
```
The new line covers `ls`.
### Precedent
zsh's own startup files. Deviation: none.
### API
```diff
  every shell       rm
- every shell       ls     bun     cd     cld     python     pip     and each other shortcut
+ a terminal        ls     bun     cd     cld     python     pip     and each other shortcut
```
### Depends on
Claude Code, for the name of its snapshot file.

## Related work
Decisions: none
Designs: [an-agents-command-ends](../an-agents-command-ends/design.md) ends an agent's input, which stays. Its split inside `ls` goes.
Other projects: cmod's `repack-core` Skill says that the shell's `bun` is a function, which stops being true. Its commands use `env -C <folder> bun` and `bun run`, which do the same before and after, so the build waits for nothing.

## Overlaps
none

## Verification
- `tests/bin/agent-shell.sh` sources the whole `.zshrc` in a shell nobody types in, and checks a listing, the programs behind `ls`, `cd`, and `bun`, and a helper named `g`. Its five older checks still pass.
- `tests/bin/bun-test.sh` still passes, for Jordan's terminal.

## Done when
- A real agent, started by Claude Code, finds `ls`, `cd`, and `bun` as the installed programs or the shell's own, and runs a helper it named `g`.
- `zsh -ic 'typeset +f; alias'` prints the same names before and after, and `ls` in Jordan's terminal prints the same list.

## Revisions
1. First version.
2. The projects whose `test` script does more, the other commands the terminal's `bun` changes, and why the build waits for nothing.
