# Jordan runs every agent through one app that owns every Capability he has today, on any harness

## Request

> one harness app? or client? whatever; one app that does everything & has a server & client code
> separately, several plugins to integrate it in various places
> separately, simplified cmod, claude mods, plus a mod that integrates our app with claude code
> many of those looks particularly useful without the rest & might work better as modules in a bigger system
> (Jordan, 12-25)

infinity is the one app, and cmod stays outside. A person can turn each module off, and `rules` also builds alone as `rulebook`.

> the cmod-claude-code mod draws widgest, status bar, replies, and a bunch more. This drops all that.
> (also why are you not getting our various projects to self-report their capabilities instead of cnetralizing this)
> and f*cking rethink your fuckin architecture aroudn ONE f*cking app owning it. Run through the f*cking design process & shaping process again.
> (Jordan, 12-25)

> it should be encapsulated in the claude code system & not reach me
> the only "permissions" we'll build are rules to control agents (& those won't be called "permissions")
> once we get the main shape of the rearchitecture done, we will work together system by system to design it
> if something flags a model & we get downgraded, we should finish the turn & try to move back to the original model.
> Call it "infinity"
> (Jordan, 12-25)

> we will start with sessions + session lifecycle management + the architecture around networking for sessions - both the centralized backend part and the per-machine workers (...)
> (Jordan, 12-25)

> One server. Many clients.
> We use peer to peer for direct fast local searches, indexing, etc through our builders.
> (cli → server → builder)
> We use R2 for backup.
> (Jordan, 12-26)

> 1. agent inspector is a dumb name for a module; we should just use telemetry & KISS and obvious
> 2. trace how model-gateway will work & where; there is per builder work to be done there & we do depend on 3r party code – the CLI proxy; we need to keep that in mind & how infinity & CLI Proxy interface (we'd probably still use our plugin & whatnot & auto-install it on our server)
> 3. workspace should e able to manage a modern Rex-like (Superlogical's Rex; kind of like ultramodern tmux) experience with even richer customization (we can have rich widgets & whatnot); also make sure that ui & workspace have a clean capability split
> 4. backup & network as separate modules is odd (semantically; architecturally both versions are fine)
> (Jordan, 12-26)

## Related requests

> total recall shouldn't know claude AND be extremely fast
> I defined the fucking domain terms painstakingly in fucking cmod & we are keeping them.
> (Jordan)

## Problem

One fact stands in several projects, as Overlaps lists, and all of them know Claude Code. So one Capability is a change in several projects.

## Why

One record per fact, and one program per call, makes each Capability one change, on any harness.

## Goal

> One server. Many clients.

## Current state

Eight projects, one release each, in homes.md.

## Solution

infinity copies GitLab whole: one server with modules and one database, and clients that call only its API. infinity builder copies Kubernetes's kubelet.

## User's perspective

He installs infinity server, a builder per device, and plugins.

## UX

none. Every screen stays, and each part's design decides its own.

## Architecture

```text
infinity                 one repository, one PHP# program, one release
├── infinity server      every module, one database, the Board, the web app
├── model-gateway        CLIProxyAPI with our routing plugin, on the server's device
└── infinity builder     on each device: its sessions, files, terminals, `rules`
clients                  call infinity server only, own no Capability
├── infinity CLI         the `infinity` command, as GitLab's `glab`
├── the web app          in the browser and on the phone
├── infinity-claude-code, infinity-opencode, infinity-t3code
└── infinity-herdr       its own repository
outside: cmod, Claude mods, R2
```

**Calls**: client → infinity server → infinity builder. Each builder holds one open connection to the server. A search goes from the server to each builder, which searches and indexes its own device and returns only matches, as `kubectl logs` reaches a kubelet. No builder calls another. The server and each builder write their copy to R2.

A module calls only modules above it, as a build check enforces. Each is one folder: its four files, one public file, and `server/`, `builder/`, `client/`, `tests/`.

1. ui: how each part paints in each place: the message reader, the parts kit, the theme, notifications and their pause.
2. workspace: what a person arranges, the same on every client and device: windows, tabs, splits, the session, terminal, thread, or widget in each pane, saved layouts, project order, drafts, keys, commands, and the config a person writes, as Rex does.
3. devices: each device, its connections, files, git, worktrees, and their copy in R2, as restic does.
4. model-gateway (oneclaude): accounts, routing, usage, filters. Knows a session only as an id.
5. agents: people, sign-in, test users, agents, roles, Skills.
6. sessions: every conversation, an agent's main one, its state, starter, messages and who wrote each, list place, forks, moves, open question. Defines the Harness interface.
7. board: channels, threads, tasks, inbox, schedules, artifacts.
8. recall (totalrecall): histories and branches, as a model-gateway filter.
9. rules (rulebook): what an agent may not do, and each refusal.
10. telemetry: cost by task, commit, agent, model, day, and what a prompt change did.

workspace decides where a thing is and what a key does. ui decides how it looks. A module adds a widget, such as `board`'s claimed task, through workspace's widget call, and draws it with ui's parts.

**model-gateway**: CLIProxyAPI runs unchanged with our routing plugin, beside infinity server, and infinity builder points each harness at it. [model-gateway.md](model-gateway.md) traces every call.

**States**, each drawn as a UML state machine in the Proposal:
- infinity server: up, down.
- infinity builder: unregistered, online, offline, updating.
- A session: the states of the sessions part's design.
- A post: written, waiting on its screen, sent.

**Messages**: Markdown. ui's reader turns it into typed parts, and each place paints each part, as Slack's Block Kit.

**Rule checks**: the harness's `http` hook asks `rules` on its device, `onFailure: "block"`.

**Permissions**: none. infinity-claude-code runs Claude Code with them off.

**Safety flag**: infinity-claude-code finishes the turn, then moves the session back to its model, waiting 2, 4, 8, at most 16 turns after each new flag.

**The server down**: sessions run on, and a person types into a session on its device. A post waits on its screen until the server is back.

**Ticketing**: `board` copies GitLab's issues and To-Do List.

Deviations: builders search their own devices, run on while the server is down, and keep sessions open to type into, which GitLab's runners don't. A Rex pane can't hold a module's widget.

Decision, written into infinity's repository on approval: "Our agent suite is one app, infinity, copied from GitLab: one server, many clients, and a builder on each device. Plugins connect places and own no Capability. cmod stays outside. It rejects one project per system, because each fact stood in several."

**Homes**: [homes.md](homes.md) gives each line of today's projects one module.

## infinity, `infinity/`

### Capabilities
Homes places every owner's line in its module. infinity's own lines:
- A person can confirm every move of a session before it starts. (not built)
- A person can force quit the app, and find every session still running. (not built)
- A person can go on with a session whose program crashed. (not built)
- A person can work in a session while the app is stopped. (not built)
- A person can wipe a device, and get its sessions back. (not built)
- A person can let an agent outside their devices, such as Grok, sign in and talk to a session. (not built)
- A person can keep a session from settling by having it on screen. (not built)

### Precedent
GitLab: https://docs.gitlab.com/development/architecture/. The builder: Kubernetes's kubelet. workspace: Superlogical's Rex.

### API
none here. Each part's design gives its own.

### Depends on
PHP#, CLIProxyAPI, Bun for `rules`, Cloudflare R2.

## Related work

rulebook's decisions 0021 and 0022 hold inside `rules`. oneclaude's decisions 0005 and 0006 hold inside `model-gateway`.

## Overlaps

- A session's state: cmod and anyhost. Owner: sessions.
- A session's cost: cmod and oneclaude. Owner: telemetry.
- A session's row: cmod-web-ui, cmod-herdr-ui, anyhost. Owner: sessions.
- Panes, tabs, and keys: cmod and cmod-herdr-ui. Owner: workspace.

## Plan

Each part is one design made with Jordan, then one build.

1. Sessions: `sessions`, `devices`, the call of `agents` that reads roles, infinity builder, and the part of infinity-claude-code that runs a session.
2. The Board and the web app: `agents`, `board`, `ui`, infinity CLI.
3. The model gateway: `model-gateway` and `recall`.
4. The rest: `rules`, `telemetry`, `workspace`, and the other plugins.
5. cmod keeps only the mods.

Each part deletes the old project's part once infinity does its work.

## Verification

- The homes script passes on the owners' files.
- The build check refuses a call against the module order, a client's call to a builder, and a part a place cannot paint.

## Done when

Jordan approved the architecture.

## Revisions

- 10: telemetry; model-gateway traced; workspace as Rex; devices; searches via the server.
- 9: client → server → builder; the CLI a client; the Board on the server.
- 5-8: one app; the build in parts; the name infinity.
