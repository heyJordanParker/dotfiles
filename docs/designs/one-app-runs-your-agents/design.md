# Jordan runs every agent through one app that owns every Capability he has today, on any harness

## Request

> one harness app? or client? whatever; one app that does everything & has a server & client code
> separately, several plugins to integrate it in various places
> separately, simplified cmod, claude mods, plus a mod that integrates our app with claude code
> many of those looks particularly useful without the rest & might work better as modules in a bigger system
> (Jordan, 12-25)

infinity is the one app, and cmod stays outside. Each former project becomes a module that a person can turn off, and `rules` also builds alone as `rulebook`.

> the cmod-claude-code mod draws widgest, status bar, replies, and a bunch more. This drops all that.
> (also why are you not getting our various projects to self-report their capabilities instead of cnetralizing this)
> and f*cking rethink your fuckin architecture aroudn ONE f*cking app owning it. Run through the f*cking design process & shaping process again.
> (Jordan, 12-25)

The owners wrote their own files. infinity owns every record, rule, and screen.

> it should be encapsulated in the claude code system & not reach me
> the only "permissions" we'll build are rules to control agents (& those won't be called "permissions")
> once we get the main shape of the rearchitecture done, we will work together system by system to design it
> if something flags a model & we get downgraded, we should finish the turn & try to move back to the original model.
> Call it "infinity"
> (Jordan, 12-25)

This design is the main shape only.

> we will start with sessions + session lifecycle management + the architecture around networking for sessions - both the centralized backend part and the per-machine workers (...)
> (Jordan, 12-25)

> why do 2 of our clients talk to the worker & 1 to the server? There's no clear ownership.
> Also you seem to be conflating an infinity CLI with the infinity worker. There's no proper encapsulation here.
> One server. Many clients.
> We use peer to peer for direct fast local searches, indexing, etc through our builders.
> (cli → server → builder)
> We use R2 for backup.
> (Jordan, 12-26)

The `infinity` command is a client, and infinity builder a program of its own. He picked the Board on infinity server, with an unsent post waiting on the screen.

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

Eight projects with a release each, which homes.md lists.

## Solution

infinity copies GitLab whole: one server with modules and one database, clients that call only its API, and GitLab Runner on each machine for the work that runs there.

## User's perspective

He installs infinity server once, infinity builder on each device, his places' plugins, cmod, and mods.

## UX

none. Every screen stays, and each part's design decides its own.

## Architecture

```text
infinity                 one repository, one PHP# program, one release
├── infinity server      every module, one database, the Board, the web app
├── model-gateway        its own process, so a release cuts no reply
└── infinity builder     on each device: runs its sessions, files, terminals, `rules`
clients                  call infinity server only, own no Capability
├── infinity CLI         the `infinity` command, as GitLab's `glab`
├── the web app          in the browser and on the phone
├── infinity-claude-code, infinity-opencode, infinity-t3code
└── infinity-herdr       its own repository
outside: cmod, Claude mods, R2
```

**Calls**: client → infinity server → infinity builder. Each builder holds one open connection to the server, as a runner does. Builders reach each other peer to peer for local search, indexing, and copying files. The harness a builder runs sends its model requests to model-gateway. The server and each builder write their backup to R2.

A module calls only modules above it, and a build check refuses any other call. Each is one folder: its four files, one public file, and `server/`, `builder/`, `client/`, `tests/` as needed.

1. network: devices, connections, files, git, worktrees.
2. backup: a copy of what each module hands it, in R2, as restic does.
3. model-gateway (oneclaude): accounts, routing, usage, filters. Knows a session only as an id.
4. agents: people, sign-in, test users, agents, roles, Skills.
5. sessions: every conversation, an agent's main one, its state, starter, messages and who wrote each (a person, an agent, or a program), list place, forks, moves, open question. Defines the Harness interface.
6. board: channels, threads, tasks, inbox, schedules, artifacts.
7. recall (totalrecall): histories and branches, as a model-gateway filter.
8. rules (rulebook): what an agent may not do, and each refusal.
9. agent-inspector: cost by task, commit, agent, model, day, and what a prompt change did.
10. workspace: layout, project order, drafts, paused notifications.
11. ui: places, layout, commands, notifications, and the message reader.

Each module draws its views in `client/`, and adds to another's view unknown to it, as `board` adds a session's claimed task.

**States**, each drawn as a UML state machine in the Proposal:
- infinity server: up, down.
- infinity builder: unregistered, online, offline, updating.
- A session: the states of the sessions part's design.
- A post: written, waiting on its screen, sent.

**Messages**: Markdown. The reader in `ui`, inside each client, turns it into typed parts, and each place paints each part, as Slack's Block Kit.

**Rule checks**: the harness's `http` hook asks `rules` on its own device, which infinity builder keeps running, with `onFailure: "block"`.

**Permissions**: none in the Harness interface. infinity-claude-code runs Claude Code with them off.

**Safety flag**: infinity-claude-code finishes the turn, then moves the session back to its model, waiting 2, 4, 8, at most 16 turns after each new flag.

**The server down**: sessions run on in each builder and in model-gateway, and a person types into a session's harness on its device. A post waits on its screen and sends once the server is back. A thread never opened on that screen can't be read until then.

**Ticketing**: `board` copies GitLab's issues, boards, and To-Do List.

Five questions: (1) GitLab whole. (2) Each module's Precedent sits inside GitLab's shape. (3) Each fact once, by its writer. (4) Today's projects store it several times. (5) Each part's design.

Deviations from GitLab: builders talk peer to peer, for fast local search and indexing; a session stays open and a person types into it; a builder runs its sessions on while the server is down; model-gateway spreads requests over subscriptions; recall has no part in GitLab; ui also draws in a terminal.

Decision, written into infinity's repository on approval: "Our agent suite is one app, infinity, copied from GitLab: one server, many clients, and a builder on each device. Plugins connect places and own no Capability. cmod stays outside. It rejects one project per system, because each fact stood in several."

**Homes**: every line of today's projects has one module, in [homes.md](homes.md).

## infinity, `infinity/`

### Capabilities
Homes places every line of the owners' files, unchanged, in its module's own file. infinity's own lines stay, unchanged:
- A person can confirm every move of a session before it starts. (not built)
- A person can force quit the app, and find every session still running. (not built)
- A person can go on with a session whose program crashed. (not built)
- A person can work in a session while the app is stopped. (not built)
- A person can wipe a device, and get its sessions back. (not built)
- A person can let an agent outside their devices, such as Grok, sign in and talk to a session. (not built)
- A person can keep a session from settling by having it on screen. (not built)

### Precedent
GitLab: https://docs.gitlab.com/development/architecture/, and GitLab Runner: https://docs.gitlab.com/runner/.

### API
none here. Each part's design gives its own.

### Depends on
PHP#, CLIProxyAPI, Bun for `rules`, Cloudflare R2.

## Related work

Decisions: none in infinity yet. rulebook's 0021 and 0022 hold inside `rules`.
Designs: the project files format; infinity's sessions part, which this revision changes to client → server → builder.

## Overlaps

- A session's state: cmod and anyhost. Owner: sessions.
- A session's cost: cmod and oneclaude. Owner: agent-inspector.
- A session's row: cmod-web-ui, cmod-herdr-ui, anyhost. Owner: sessions.

## Plan

Each part is one design made with Jordan, then one build.

1. Sessions: `sessions`, `network`, `backup`, the call of `agents` that reads roles, infinity builder, and the part of infinity-claude-code that runs a session.
2. The Board and the web app: `agents`, `board`, `ui`, infinity CLI.
3. The model gateway: `model-gateway` and `recall`.
4. The rest: `rules`, `agent-inspector`, `workspace`, and the other plugins.
5. cmod keeps only the mods.

Each part deletes the old project's part once infinity does all of its work.

## Verification

- The homes script passes on the owners' files.
- The build check refuses a call against the module order, a client's call to a builder, and a part a place cannot paint.

## Done when

Jordan approved the architecture.

## Revisions

- 9: client → server → builder, peer-to-peer builders, the CLI as a client, the Board on the server, GitLab Runner for Orleans.
- 5-8: one app owns every record, rule, and screen; the build in parts; the name infinity; cmod's names.
