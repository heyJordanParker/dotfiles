# The checks on read-only agents and SSH apply again to agents other agents start

## Problem
explorer, researcher, and debugger declare `readonly: true`, so they read and report and never change a file. An agent without `ssh: enabled` stays off other machines, and a Subagent never changes branches in a shared folder. All three checks test `isDispatched`, which is true only when a call carries `agentId`. Since cmod-claude-code 0.1.19 the Agent tool starts a session of its own, whose calls carry none. So the three checks apply to no agent another agent starts.

Run on 2026-12-23: this session started explorer, and its `touch /tmp/ro/made` passed and wrote the file. The call carried `agent_type: explorer` and no `agent_id`. Nobody is known to have lost work to it. Before 0.1.19 the same call was refused.

Source: #th_sqr5owh4xjuw, a Capability that worked and stopped.

Cause: the checks infer who started an agent from how Claude Code runs it. cmod starts the agents now, and only cmod knows who started one.

## packages/rulebook
### Capabilities
```diff
+ An architect can let an agent other agents start read a project and never change it.
+ An architect can keep an agent other agents start off other machines, unless its file allows them.
+ An agent can trust that no Subagent changes the branch of the folder they share.
```
### Precedent
none changed
### API changes
`lib/session.ts`, in place of `isDispatched`:
```diff
- isDispatched(call): boolean                                    <- call.agentId only
+ startedDefinition(call): Promise<string | undefined>           <- the agent's file, or nothing
+   call.agentId is set, or
+   cmod's session has `openedBy`, or                            <- the Agent tool started it
+   cmod's session has `parent`, and its file declares readonly  <- any other start by an agent
```
It will read the session with `askCmod('Sessions.session', call.session)`, which two turn-end rules already use. `block-writes-by-readonly-agents`, `block-ssh-without-access`, and `block-branch-changes-by-subagents` will call it.

**The agent's name comes from cmod too.** The rulebook mod sends a session's own call with no agent name, so the first build, which read the name from the call, let a real explorer write.

**Each check asks cmod last, and only about a call it counts as a change:** an `ssh`, a branch change, a file edit, or a command outside the list below. The question takes 9 ms at the median and 64 ms at most, over 60.

**A read-only agent reads with the commands it really uses.** The list in `lib/shell.ts` was so short that it refused 860 of the 1,005 commands these three agents ran in the last 7 days, 746 of them for `cd`. It will also let pass:
- shell words that change nothing, such as `cd`, `test`, and `read`
- `cmod`, `gh`, and `git` commands that list or show, and `cmod board reply`, which carries the report
- a program run through `timeout`, `xargs`, `sh -c`, and their like, judged as itself
- files and folders under /tmp

It refuses 136 of the 1,005 now. 93 run Python, Perl, SQLite, or Bun, which can change anything, so the refusal names jq. The others write into a project, or run a script or a function of their own.

A session with a `parent` and no `openedBy` is also how an orchestrator starts a builder, which connects to machines and works on its own branch. So only a read-only definition is held by `parent` alone.
### Depends on
cmod, for `openedBy` on a session, in #th_kgupltwm4a7z. It ships in two parts:
1. **Now:** the read-only agents, by `parent`.
2. **Once cmod gives `openedBy`:** the SSH and branch checks for every agent the Agent tool starts. Of the 18 such sessions whose agent is known, 10 ran as `cto` and 7 as `Explore`, so this is the larger part. The thread stays open and blocked on #th_kgupltwm4a7z until it works.

## Overlaps
#th_raormkozaras gives rules to roles. It will replace the names in the three agent files, and it needs the same answer to who started a session.

## UX changes
none

## Architecture
1. The checks stay as they are, and one function under them changes.
2. Who started a session is one fact, and cmod owns it. The rulebook reads it and stores nothing.
3. A session a person starts has no `parent`, so it keeps every tool and SSH.
4. When `cmod serve` does not answer, the call passes, as in the two rules that ask it today.

## Verification
- `packages/rulebook/tests/started-agents.sh`, new, on real sessions: explorer started with a parent is refused `touch`, a Write, and `ssh`, and reads a file. explorer started with none is refused neither. A `cto` started with a parent passes `ssh -V` and `git switch`.
- `packages/rulebook/tests/agent-files.sh` passes unchanged, so an agent inside a session is held as today.
- After cmod gives `openedBy`: `cto` started by the Agent tool is refused `ssh` and `git switch`, and `cto` started by `cmod sessions start` is refused neither.
- The commands explorer, researcher, and debugger ran in the last 7 days, replayed through the check without running them: what is refused changes something or can.
- `git status` by any agent sends cmod no question, counted on a stand-in for `cmod serve`.

## Done when
- A session another agent started as explorer is refused a file write and an `ssh` command.
- A session a person started as explorer is refused neither.
- An agent the Agent tool started with no `ssh: enabled` in its file is refused `ssh`.
- An agent the Agent tool started is refused a branch change.

## Revisions
1. First version.
2. Jarvis's three gaps: the branch check is in, the two parts and what the second waits for are named, and cmod is asked only about a call that would be refused.
3. Found while building: the call names no agent, so cmod gives the name, and every call that changes something asks once.
4. Jarvis's gap: a read-only agent could hardly read. The list of reading commands is widened and measured on real commands.
