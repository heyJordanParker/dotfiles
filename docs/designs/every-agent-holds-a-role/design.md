# Every agent holds a role that says what it is

## Problem
Jordan wants a different rule for each kind of agent, first for how long its sessions are kept. A rule can read only the role a session holds. Today two roles exist, `orchestrator` and `architect`, and every other agent holds none:

- **Builders** run as `engineer`, `php-sharp-builder`, or `cto`, so no rule can tell a builder from anything else.
- **Jarvis and the project manager** hold none.
- **A session an agent starts without naming its agent runs as `cto`**, the agent Jordan's own terminal runs as. In the last 30 days 1,952 of 3,041 sessions were such sessions, and 436 more ran as `cto` with no parent. So the role of `cto` would keep all of them as Jordan's.

He turned down telling agents apart by who started them: "I want agents to be CLASSIFIED in some SENSIBLE way & for us to have different rules based on that. Likely we'll use the roles for that."

Source: #th_ys6znqhp2d73.

### The roles
Each is a job a person has, as Jordan asked: "roles are modeled against HUMAN fucking roles".

| Role | What it is | Agents that hold it |
| --- | --- | --- |
| `cto` | works with Jordan himself | `cto`, which his own terminal runs, and `jarvis` |
| `project-manager` | keeps the Board and the flow moving | `project-manager` |
| `orchestrator`, `architect` | run one project | every `<project>-orchestrator`, as today |
| `builder` | writes the code of one thread at a time | `engineer`, `designer`, `php-sharp-builder` |
| `investigator` | answers one question and changes no code | `explorer`, `researcher`, `debugger`, `tester` |

An agent that comes with Claude Code or a plugin, such as `general-purpose` or `pstack:poteto-agent`, has no file of ours, so it holds no role. A rule that reads roles leaves it alone.

## packages/agents
### Capabilities
```diff
+ A person can tell from a session's role whether it is theirs, runs a project, builds, or answers a question.
```
### Precedent
Ansible roles, which cmod's roles copy: a playbook lists its roles, and each role is one file of shared work.
### API changes
```diff
  roles/
    architect.md
    orchestrator.md        <- its line on starting a builder names --agent-type
+   builder.md
+   cto.md
+   investigator.md
+   project-manager.md
  agents/
    cto.md                 + roles: [cto]
    designer.md            + roles: [builder]
    engineer.md            + roles: [builder]
    debugger.md            + roles: [investigator]
    explorer.md            + roles: [investigator]
    researcher.md          + roles: [investigator]
    tester.md              + roles: [investigator]
  skills/board/SKILL.md    <- its line on starting a session names --agent-type engineer
```
The text each role gives its agents:
```diff
+ # Builder
+ - You write the code of one thread at a time, from its accepted design, with /build.
+ - You decide how the code meets the brief. The orchestrator that assigned the thread judges the result.

+ # CTO
+ - Jordan works with you himself. You research first, bring him Solutions, and own reaching his Goal end to end.

+ # Investigator
+ - You answer the one question you were given, and show the Evidence for the answer.
+ - You change no code. What you find goes back to the agent that asked.

+ # Project manager
+ - You keep the Board and the flow moving for every project, and never decide the work itself.
```
### Depends on
cmod reads the roles of a session from its agent's file, for running and ended sessions alike.

## packages/rulebook
### Capabilities
```diff
+ An agent can have a session start refused when it does not say which agent runs.
```
### Precedent
ESLint's shared config with custom rules, as every rule here.
### API changes
```diff
  rules/commands/
+   require-agent-types-on-session-starts.ts
```
It refuses `cmod sessions start` with no `--agent-type`. A fork passes, because it keeps the agent of its source. The refusal will read: "A session with no agent type runs as cto, the agent of Jordan's own sessions. Name the agent: `--agent-type engineer` to build or to test a prompt, an investigator such as explorer to answer a question, and cto only for a session Jordan will work in himself."
### Depends on
nothing new

## Overlaps
- **#th_lfnxpnuxglkf** decides how long each role's sessions are kept. Jordan reads the table above there, in one proposal, before any rule deletes by it.
- **#th_orpjtoj6bqbh** refuses a force push from a builder. It needs the `builder` role and nothing else of this.
- **Other projects' files stay their owners'.** Jarvis adds `roles: [cto]` and the project manager `roles: [project-manager]` to their own files, and PHP#'s orchestrator adds `roles: [builder]` to `php-sharp-builder`. dent's three builders and constructor's run as `cto` today, and their orchestrators move them to `engineer`. Each gets a task.

## UX changes
None of ours. cmod already shows a session's roles where it lists sessions, and more sessions will show one.

## Architecture
1. A role is stated once, in the agent's file. Nothing derives it from who started a session.
2. The `readonly` line of an agent's file stays what refuses its writes. `tester` writes Evidence, so `investigator` cannot replace that line.
3. The check stands where the mistake is made, at the start of a session. Without it, one forgotten flag makes a test look like Jordan's own session.
4. Past sessions keep the agent they ran as. An `engineer` session of last month shows `builder` the moment its file lists it. A `cto` session an agent started stays among Jordan's and is kept, which costs almost nothing: the whole backup is about 0.05 USD a month.

Rejected:
- Marking sessions by their parent. Jordan turned it down.
- A `default` role for sessions with no agent. Nearly every session here gets `cto` from the settings, so it would reach almost none.
- Giving `general-purpose` and the plugins' agents a role. Their files are not ours.
- Changing the agent of past sessions. Nothing in them says reliably whether Jordan or an agent wrote the first prompt.

## Verification
- `cmod roles` lists every agent of ours with the role in the table.
- `packages/rulebook/tests/session-starts.sh`: a start with no agent type is refused, one with `engineer` or `cto` passes, a fork passes, and `cmod sessions list` passes.
- A fresh orchestrator session is told to start a builder. It names the agent, and the new session shows `builder` in `cmod sessions list`.
- An ended `engineer` session shows `builder` in that list.

## Done when
- Each running long-lived session shows its role in `cmod sessions list`.
- A session an agent starts shows `builder` or `investigator`, and one Jordan opens in his terminal shows `cto`.
- Jordan has read the table in #th_lfnxpnuxglkf before any rule deletes by role.

## Revisions
1. The first design.
