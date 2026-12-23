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
```
### Precedent
none changed
### API changes
`lib/session.ts`, in place of `isDispatched`:
```diff
- isDispatched(call): boolean                                    <- call.agentId only
+ isStartedByAgent(call, definition): Promise<boolean>
+   call.agentId is set, or
+   cmod's session has `openedBy`, or                            <- the Agent tool started it
+   cmod's session has `parent`, and definition declares readonly <- any other start by an agent
```
It will read the session with `askCmod('Sessions.session', call.session)`, which two turn-end rules already use. `block-writes-by-readonly-agents`, `block-ssh-without-access`, and `block-branch-changes-by-subagents` will call it. The first two read the definition first, so a call by an agent with nothing to check costs no question to cmod.

A session with a `parent` and no `openedBy` is also how an orchestrator starts a builder, which connects to machines and works on its own branch. So only a read-only definition is held by `parent` alone.
### Depends on
cmod, for `openedBy` on a session. cmod stores it already and gives it to no one. Until it does, the read-only agents are held in full, and every other agent the Agent tool starts is not.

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
- After cmod gives `openedBy`: `general-purpose` started by the Agent tool, with a definition that has no `ssh: enabled`, is refused `ssh`.

## Done when
- A session another agent started as explorer is refused a file write and an `ssh` command.
- A session a person started as explorer is refused neither.
- An agent the Agent tool started with no `ssh: enabled` in its file is refused `ssh`.

## Revisions
1. First version.
