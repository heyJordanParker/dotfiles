# Every session an agent starts says which agent runs

## Problem
Jordan wants a different rule for each kind of agent, first for how long its sessions are kept. A rule can read only the role a session holds, and a session gets its roles from its agent's file.

#th_ma4wwm3t6qgu asks Jordan which roles exist: `builder`, `analyst`, and `manager` beside today's `orchestrator` and `architect`. Those roles reach a session only when it runs as an agent that lists one, and most do not. **A session an agent starts without naming its agent runs as `cto`**, the agent Jordan's own terminal runs as. In the last 30 days 1,952 of 3,041 sessions were such sessions. With every role in place, those would still look like Jordan's own.

Source: #th_ys6znqhp2d73.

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
It refuses `cmod sessions start` with no `--agent-type`. A fork passes, because it keeps the agent of its source. The refusal will read: "A session with no agent type runs as cto, the agent of Jordan's own sessions. Name the agent: `--agent-type engineer` to build or to test a prompt, explorer, researcher, or debugger to answer a question, and cto only for a session Jordan will work in himself."
### Depends on
nothing new

## packages/agents
### Capabilities
None change here. #th_ma4wwm3t6qgu holds the change to roles.
### Precedent
Ansible roles, which cmod's roles copy.
### API changes
```diff
  roles/orchestrator.md    <- its line on starting a builder names --agent-type
  skills/board/SKILL.md    <- its line on starting a session names --agent-type engineer
```
### Depends on
nothing new

## Overlaps
- **#th_ma4wwm3t6qgu** decides which roles exist and which agents list them. This design adds no role. Its check needs no answer from there, because it names agents, and those exist today.
- **#th_lfnxpnuxglkf** decides how long each role's sessions are kept. It reads the roles Jordan picks in #th_ma4wwm3t6qgu.
- **#th_orpjtoj6bqbh** refuses a force push from a builder. It needs the `builder` role of #th_ma4wwm3t6qgu, and nothing here.

## UX changes
None. Jordan starts sessions in his terminal, which this check never sees.

## Architecture
1. An agent's file states its roles. Nothing derives a role from who started a session, which Jordan turned down.
2. The check stands where the mistake is made, at the start of a session. Without it, one forgotten flag makes a test look like Jordan's own session.
3. Jordan's own sessions are the ones with no role, once #th_ma4wwm3t6qgu is built. It gives `cto` none, and a session with no role is never deleted by a rule.
4. Past sessions keep the agent they ran as. A `cto` session an agent started stays among Jordan's and is kept, which costs almost nothing: the whole backup is about 0.05 USD a month.

Rejected:
- Marking sessions by their parent. Jordan turned it down.
- A second list of roles in this design. Revision 1 had one, with other names than the proposal Jordan is reading.
- Changing the agent of past sessions. Nothing in them says reliably whether Jordan or an agent wrote the first prompt.

## Verification
- `packages/rulebook/tests/session-starts.sh`: a start with no agent type is refused, one with `engineer` or `cto` passes, a fork passes, and `cmod sessions list` passes.
- A fresh orchestrator session is told to start a builder. It names the agent, and `cmod sessions list` shows the new session as that agent.

## Done when
- A session start that names no agent is refused in every project.
- A session an agent starts shows the agent it was started as, and `cto` only when that was asked for.

## Revisions
1. The first design, with four roles of its own.
2. The roles are out, because #th_ma4wwm3t6qgu already asks Jordan for them under other names. What stays is the check.
