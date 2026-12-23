# Only a session Jordan opens runs as his agent

## Problem
Jordan wants a different rule for each kind of agent. A rule can read only the roles of a session's agent, so a session has to run as the right agent first.

Most sessions agents start do not. They run as `cto`, the agent of Jordan's own sessions. In the 30 days before #time:2026-12-23T03:01Z that was 1,980 of 3,069 sessions, 351 of them headless.

**Why this can happen:** `packages/claude/settings.json` holds `"agent": "cto"`. Claude Code gives that agent to every session on the machine that names none. A builder, a test started from a script, `claude -p`, and anyhost's `start_agent` tool all get it. The line was meant for the sessions Jordan opens, and it reaches everything else because nobody else has to say anything.

Tried on #time:2026-12-23T03:03Z in one folder:

| Start | Ran as |
| --- | --- |
| `claude -p`, naming no agent | `cto` |
| the same, with the setting emptied through `--settings '{"agent":""}'` | no agent |

Source: #th_ys6znqhp2d73.

## packages/claude
### Capabilities
```diff
+ A session that names no agent runs as none, so it never passes for one of Jordan's.
```
### Precedent
Claude Code as it ships: no default agent, and `--agent` names one.
### API changes
```diff title="settings.json"
- "agent": "cto",
```
### Depends on
All of these ship first, so no session Jordan opens loses its agent:
- **anyhost, a new Claude pane in Herdr**: its install writes `cmod sessions start --attach` into Herdr's `programs.json`. It will keep what follows that command, where today it writes over it. I then add `--agent-type cto` there on each Mac.
- **anyhost, `anyhost new`**: it takes the agent to run. That is #th_zfv6p3m2bees.
- **cmod-herdr-ui**: New session in the Herdr sidebar names `cto`. It runs `anyhost new`, so it needs the line above first.
- **cmod-web-ui**: a new session in the web app starts as `cto`. Its menu shows the default agent today and names none when Jordan picks nothing.

Each project's orchestrator decides how. cmod-herdr-ui, cmod-web-ui, and anyhost's install each get a task once this design is accepted.

## packages/zsh
### Capabilities
None change.
### Precedent
`bun()` in the same `.zshrc`, a function that adds to a command by its arguments and passes the rest on.
### API changes
```diff title=".zshrc"
- alias cld="claude"
+ # a resumed session keeps the agent it has, and naming one here would replace it
+ cld() {
+   if (( ${@[(I)(--resume|--resume=*|-r|--continue|-c|--agent|--agent=*)]} )); then claude "$@"
+   else claude "$@" --agent cto; fi
+ }
```
### Depends on
nothing new

## packages/agents
### Capabilities
None change here. #th_ma4wwm3t6qgu holds the change to roles.
### Precedent
`skills/create-orchestrator/SKILL.md`, whose start line already names its agent.
### API changes
```diff
  roles/orchestrator.md    <- its line on starting a builder names --agent-type
  skills/board/SKILL.md    <- its line on starting a session names --agent-type engineer
```
### Depends on
nothing new

## Overlaps
- **#th_ma4wwm3t6qgu** decides which roles exist and which agents list them. This design adds no role and needs no answer from there.
- **#th_lfnxpnuxglkf** decides how long each role's sessions are kept. A session with no role is always kept, so a start that names no agent costs storage and never loses a session.
- **#th_zfv6p3m2bees** lets anyhost's `start_agent` and `anyhost new` name an agent. This design waits for it.

## UX changes
None for the sessions Jordan opens in a Herdr pane, in the Herdr sidebar, in the web app, or with `cld`. They keep the name `cto`, its color, and its crown.

`cld --resume`, `cld -r`, and `cld --continue` open the session with the agent it already has, as today.

A session he opens by typing plain `claude` runs with no agent name, color, or crown. `cto.md` has no instructions of its own, so what the session knows stays the same.

## Architecture
1. The one who opens a session says which agent it runs. No default speaks for everyone.
2. A forgotten name fails safe. The session has no agent, no role, and is kept.
3. Nothing derives an agent or a role from who started a session, which Jordan turned down.
4. `cto` means Jordan's own session only from this change on. Past `cto` sessions are a mix, and nothing in them is rewritten.
5. No role is not a sign of Jordan. `tester`, plugin agents, and unnamed sessions hold none either. The agent `cto` is the sign.

Rejected:
- A rulebook rule that refuses `cmod sessions start` with no agent, which was revision 2. It sees only commands an agent types, and misses scripts, tests, `claude -p`, and tools.
- The same refusal inside cmod. It misses `claude -p`, and it would refuse every other user of cmod for our own setting.
- Making `engineer` the default. A session of Jordan's that named no agent would pass for a builder's, and a rule for builders could delete it.
- `alias cld="claude --agent cto"`, which was revision 4. Jordan resumes with `cld --resume`, and the alias would turn any session he resumes into `cto`.
- An alias that adds the agent to `claude` itself. It would add the flag to `claude mcp` and `claude plugin` too.

## Verification
Each on the pushed setting, reading the agent from `cmod sessions list --json`:

| Start | Runs as |
| --- | --- |
| `cmod sessions start` from a script, no agent named | no agent |
| `claude -p`, no agent named | no agent |
| `cmod sessions start --agent-type engineer` | `engineer` |
| `cld` in a terminal | `cto` |
| `cld "<a prompt>"` | `cto` |
| a session dispatched from `cld agents` | `cto` |
| `cld --resume <id>` of an `engineer` session | `engineer` |
| `cld --resume` of a session with no agent | no agent |
| a new Claude pane in Herdr | `cto` |
| New session in the Herdr sidebar | `cto` |
| a new session in the web app, nothing picked | `cto` |
| a `cto` session from before the change, resumed | `cto` |

A fresh orchestrator session is told to start a builder, and the builder runs as `engineer`.

## Done when
- A start that names no agent, typed, scripted, or headless, does not run as `cto`.
- A new session gives Jordan `cto` from `cld`, a Herdr pane, the Herdr sidebar, and the web app. Plain `claude` gives him no agent.
- A session he resumes keeps the agent it had.
- A builder an orchestrator starts runs as a builder's agent.

## Revisions
1. The first design, with four roles of its own.
2. The roles are out, because #th_ma4wwm3t6qgu already asks Jordan for them under other names. What stayed was a check on typed commands.
3. The check is out. It missed scripts, tools, and `claude -p`. This removes the cause instead: the machine-wide default agent.
4. anyhost's gap: New session in the Herdr sidebar starts through `anyhost new`, so cmod-herdr-ui and #th_zfv6p3m2bees come first too.
5. `cld` names `cto` only for a new session. Jarvis found that revision 4 would replace the agent of a session Jordan resumes. Tried on #time:2026-12-23T03:17Z: a `debugger` session resumed with no agent named, and the default emptied, still ran as `debugger`.
