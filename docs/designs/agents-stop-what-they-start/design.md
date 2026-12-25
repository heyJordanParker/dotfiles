# An agent cannot end its turn while a program it left behind still runs

## Problem
Jordan has to tell agents to clean up after themselves, and then each agent stops its work to look. It happened on 12-17 and again on 12-22. Agents leave servers and browsers running after the work ends, for minutes to 15 days, and stop them only when somebody asks.

This does not free the Mac. At #time:2026-12-22T16:23Z the leftovers still running used 4% of one core and 781 MB, 673 MB of it one browser. The 21 Claude Code processes used two cores and 9.2 GB. #th_ludvlnqeag7f holds that Problem. One small leftover still adds up: a test program of anyhost used 7 hours of processor time in 8 days.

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
| copium's two `cloud_sft.sh` scripts | a test run that ended without them, in a session that ended too | its environment |

## packages/rulebook
### Capabilities
```diff
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
+ - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
```
### Precedent
ESLint's shared config with custom rules. How a leftover is found copies GitHub's Actions runner: after a job, `JobExtension.cs` reads each process's environment for the id the job gave it.
Deviation: the runner stops what it finds, and the rule names it with its `kill` <- the runner looks once, when the job is over. A turn end is not the end of the work: on 12-19 constructor started its gate with `nohup` in one turn to read it in a later one, and cmod-web-ui did the same with its dev server. Stopping those without a word would lose the run, and the agent would wait for a result that never comes. The refusal tells it, and it starts the run again with `run_in_background`, which also wakes it at the end.
### API changes
```diff
+ require-stopped-programs-at-turn-end   an @reply rule
+   refuses: "These programs you started run on without you: 2554 bun run server.ts"
+   fix:     "kill 2554. Start one you still need with run_in_background, so it stays yours."
```
### Depends on
packages/zsh, for what each command left running, and cmod's session list, for a session's project.

## packages/zsh
### Capabilities
none
### Precedent
zsh's own startup files: https://zsh.sourceforge.io/Doc/Release/Files.html. The build writes this in the package's Precedent.md. Deviation: none.
### API changes
When the shell of an agent's command exits, `.zshenv` records each program still in its process group:
```diff
+ ~/.local/state/agent-leftovers/<session id>     one line per program: <pid> <its start time>
```
### Depends on
nothing

## Overlaps
none. `require-ended-sessions-at-turn-end` keeps Claude Code sessions, and the new rule never names one.

## UX changes
none

## Architecture
1. It is one more ESLint rule. It finds leftovers as GitHub's Actions runner does, and reports them where the runner stops them.
2. ESLint still holds for the Module, and zsh's startup files for theirs.
3. The work needs one fact: which session started a program. A process carries it in its environment, `CLAUDE_CODE_SESSION_ID`. A program that empties its environment is still in the shell's process group when the shell exits, so the shell records it then.
4. Today's Architecture supports the first. Nothing records the second, so `.zshenv` starts to.

A program is a leftover when all three hold:
- its parent has exited, so its parent is process 1
- its environment names the session, or the session's record holds its pid and its start time
- it is not an app in `/Applications`, cmod or one of its programs, or a helper that starts itself: 1Password's `op daemon`, GnuPG's `keyboxd` and `gpg-agent`, and Chromium's `chrome_crashpad_handler`, which exits with its browser

Whose turn end names a leftover depends on why its session has no process, which cmod's session list gives as `end.reason`:

| The session | Its server from `run_in_background` | Its other leftovers are named to |
| --- | --- | --- |
| runs | stays up, its parent runs | the session itself |
| was released, or went idle (`release`, `idle`) | Claude Code stops it as it exits | the session itself, once it resumes |
| crashed or was quit (`lost`, `quit`) | a crash leaves it up, without a parent | the session itself, once it resumes |
| was ended by someone (`end`) | Claude Code stops it as it exits | the next session of its project that ends a turn |

So only a session somebody ended hands its leftovers over. No other session is ever told to stop a program of a session that can still come back to it, and a stopped turn is a running session.

I ran the three exits on a scratch session with a server from `run_in_background`. After a release and after an end the server was gone. After a `kill -9` of Claude Code it still answered.

The one new record:

| Question | Answer |
| --- | --- |
| Its key | the pid with its start time, so a number the system uses again never matches |
| Its one writer | the exiting shell adds a line, and the turn-end rule removes the lines of programs that are gone |
| After a restart of the Mac | every start time is older than the restart, so no line matches, and the next turn end empties the file |
| After a shell is killed | it writes no line. A program that kept its environment is still found, and one that emptied it is missed |

I ran the exit record: it names a server left by `nohup` and one with an emptied environment, and writes nothing for a command that leaves nothing. It adds about 0.05 s to a command, at a load of 145.

What stays up without an exception: a server started with `run_in_background` keeps its parent, so a prototype Jordan is trying or a run a thread waits on passes. It ends with its session's process, today as after this change, so a session that shows Jordan a prototype has to stay open. A builder's containers are Docker's children, never the session's.

Rejected: stopping programs without a word, for the reason under Precedent.

Not covered here:
- Every builder's environment, its containers included. It stays up with or without a session in its checkout, as Jordan told Dent on 12-22, in #th_y3hterkklshh-3a65pj. The rule reads processes only, and Docker runs the containers.
- A server an agent keeps under `run_in_background` after its work ended. None of the reported cases is one.
- `zprobe-follow`, a cmod probe with no parent recorded, which is gone.

## Verification
`zsh packages/rulebook/tests/stopped-programs.sh` starts each program from a command of its own and reads the turn end:
- a server left by `nohup`, one with an emptied environment, a test run's child that outlives it, and a headless browser: refused, each named with its `kill`
- a leftover of a session with `end.reason` `end`, read from another session of its project: refused
- a leftover of a released, idle, quit, or lost session, read from another session of its project: passed, and refused in the session itself once it resumes
- a server whose parent still runs, a running session's server read from another session, a recorded pid with another start time, and `op daemon`: passed
- after the printed `kill`: passed

The check reads the process list once, which took 0.4 s at a load of 230.

## Done when
- An agent that leaves a server or a browser behind cannot end its turn, and the refusal names it and the command that stops it.
- A `workerd` server started through miniflare is traced to the session that started it.
- A day after the push, `ps` on this Mac shows no program without a parent whose session ended its turn or ended, except the ones the rule names as staying up.

## Revisions
1. The first design.
2. A builder's environment always stays up, by Jordan's words to Dent. A test run's leftover child joins the check.
3. The leftovers are measured, and the Problem says what this does not fix. An ended session's leftovers go to its project. The record is the pid with its start time, written when the shell exits, in place of the process group.
4. Only a session somebody ended hands its leftovers over, with a table of each way a session stops and what I measured. The deviation from GitHub's runner is written with its reason.
5. Chromium's crash handler joins the helpers that stay up. Its browser starts it without a parent, so a running browser was named as left behind.
