# An agent cannot end its turn while a program it left behind still runs

## Problem
Jordan and every agent share one Mac, all day, for as long as agents work on it. At #time:2026-12-22T16:11Z it was 0% idle, with a load of 190 on 12 cores. Agents leave servers and browsers running after the work ends, and stop them only when somebody asks. They were asked on 12-17 and again on 12-22.

Today the turn-end check names finished Claude Code sessions only. Nothing names a program.

Source: #th_jlwgb2ueh5uz, for the project manager's #th_ll5p24yzm5bl.
> yes you fuck. why the FUCK aren't our agents cleaning up their own CRAP?
> <cite>Jordan, 12-22</cite>

I traced each reported leftover. Each program lost its parent: its shell exited, and it ran on alone.

| Leftover | How it started | What still names its session |
| --- | --- | --- |
| the project manager's web server | `nohup ... &` | its environment |
| cmod builder 2's test server | a shell left in the background | its environment |
| cmod-web-ui's and Dent's browsers | agent-browser detaches itself | its environment |
| anyhost's five `workerd` servers | miniflare, with an emptied environment | only its process group, which is the shell of the agent's command |

The same trace finds older ones, such as two `cloud_sft.sh` scripts of a copium session that ended, up for 10 days.

## packages/rulebook
### Capabilities
```diff
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
+ - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
```
### Precedent
ESLint's shared config with custom rules, as #th_mgnnjnsjpznd records. Deviation: none new.
### API changes
```diff
+ require-stopped-programs-at-turn-end   an @reply rule
+   refuses: "These programs you started run on without you: 2554 bun run server.ts"
+   fix:     "kill 2554. Start one you still need with run_in_background, so it stays yours."
```
### Depends on
packages/zsh, for the process groups of a session's commands.

## packages/zsh
### Capabilities
none
### Precedent
zsh's own startup files: https://zsh.sourceforge.io/Doc/Release/Files.html. The build writes this in the package's Precedent.md. Deviation: none.
### API changes
`.zshenv` records the process group of each command an agent runs, as one empty file:
```diff
+ ~/.local/state/agent-commands/<session id>/<process group>
```
### Depends on
nothing

## Overlaps
none. `require-ended-sessions-at-turn-end` keeps Claude Code sessions, and the new rule never names one.

## UX changes
none

## Architecture
1. It is one more ESLint rule. Finding leftovers by an id each process inherits is what GitHub's Actions runner does after every job, in "Cleaning up orphan processes".
2. ESLint still holds for the Module, and zsh's startup files for theirs.
3. The work needs one fact: which session started a program. A process carries it in its environment, `CLAUDE_CODE_SESSION_ID`. A program that empties the environment keeps its process group, so that one fact is recorded when the command starts.
4. Today's Architecture supports the first. Nothing records the second, so `.zshenv` starts to.

A program is a leftover when all three hold:
- its parent has exited, so its parent is process 1
- its environment names the session, or its process group is one the session's commands ran in
- it is not an app in `/Applications`, cmod or one of its programs, or a login helper that starts itself: 1Password's `op daemon`, and GnuPG's `keyboxd` and `gpg-agent`

The rule deletes a recorded group once no process is left in it, so a reused number never points at a stranger's program.

What stays up without an exception: a server started with `run_in_background` keeps its parent, so a prototype Jordan is trying or a run a thread waits on passes. A builder's containers are Docker's children, never the session's.

Rejected: stopping programs without asking. A wrong match would kill another agent's run, and a refusal costs one line.

Not covered here:
- Every builder's environment, its containers included. It stays up with or without a session in its checkout, as Jordan told Dent on 12-22, in #th_y3hterkklshh-3a65pj. The rule reads processes only, and Docker runs the containers.
- A server an agent keeps under `run_in_background` after its work ended. None of the reported cases is one.
- `zprobe-follow`, a cmod probe with no parent recorded, which is gone.

## Verification
`zsh packages/rulebook/tests/stopped-programs.sh` starts each program from a command of its own and reads the turn end:
- a server left by `nohup`, one with an emptied environment, a test run's child that outlives it, and a headless browser: refused, each named with its `kill`
- a server whose parent still runs, another session's server, and `op daemon`: passed
- after the printed `kill`: passed

The check reads the process list once, which took 0.4 s at a load of 230.

## Done when
- An agent that leaves a server or a browser behind cannot end its turn, and the refusal names it and the command that stops it.
- A `workerd` server started through miniflare is traced to the session that started it.
- For a day after the push, `ps` on this Mac shows no program without a parent that a running session started before its last turn ended.

## Revisions
1. The first design.
2. A builder's environment always stays up, by Jordan's words to Dent. A test run's leftover child joins the check.
