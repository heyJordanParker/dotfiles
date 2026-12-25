# Jordan runs every agent through one app that owns every Capability he has today, on any harness

## Request

> one harness app? or client? whatever; one app that does everything & has a server & client code
> separately, several plugins to integrate it in various places
> separately, simplified cmod, claude mods, plus a mod that integrates our app with claude code
> many of those looks particularly useful without the rest & might work better as modules in a bigger system
> (Jordan, 12-25)

crew is the one app. Plugins connect each place. cmod stays outside and only manages Claude Code mods. Each former project becomes a module that a person can turn off, and `rules` also builds alone as `rulebook`.

> the cmod-claude-code mod draws widgest, status bar, replies, and a bunch more. This drops all that.
> (also why are you not getting our various projects to self-report their capabilities instead of cnetralizing this)
> and f*cking rethink your fuckin architecture aroudn ONE f*cking app owning it. Run through the f*cking design process & shaping process again.
> (Jordan, 12-25)

The owners wrote their own files, and every line has one home. Three shapes were written alone and compared. crew owns every record, rule, and screen, and each module owns its own screens.

> it should be encapsulated in the claude code system & not reach me
> the only "permissions" we'll build are rules to control agents (& those won't be called "permissions")
> once we get the main shape of the rearchitecture done, we will work together system by system to design it
> if something flags a model & we get downgraded, we should finish the turn & try to move back to the original model.
> propose /namingtoo for everything new
> (Jordan, 12-25)

Permissions and the safety flag stay in crew-claude-code. This design is the main shape only. Names are under Architecture.

## Related requests

> we want our new board central tool/board design to be able to cover the needs of a typical ticketing system (...) not bespoke ticketing logic
> total recall shouldn't know claude AND be extremely fast
> (Jordan)

## Problem

Eight projects run Jordan's agents: cmod, cmod-web-ui, cmod-herdr-ui, cmod-claude-code, anyhost, oneclaude, totalrecall, rulebook. A session's state stands in cmod and anyhost, its cost in cmod and oneclaude, and its row is drawn by three projects from three lists. All of it knows Claude Code, so one Capability is a change in several projects.

## Why

One record per fact, in one module, makes each Capability one change, on any harness.

## Goal

> one app that does everything & has a server & client code

## Current state

Eight projects, eight releases, three session lists, every Capability tied to Claude Code.

## Solution

crew copies GitLab: one application with modules, a part on each computer, its model gateway as its own process, and plugins that only connect a place.

## User's perspective

Jordan keeps every Capability and screen he has. He installs crew, the plugins of his places, cmod, and his mods.

## UX

none. Every screen stays. Each module's design with Jordan decides its screens.

## Architecture

```text
crew                         one repository, one PHP# program, one release
├── crew server              every module, one database, the web app
├── model-gateway            its own process, so a release cuts no reply
├── crew node, per computer  its sessions, files, terminals
└── rules                    a Bun program crew node keeps running
plugins                      connect a place, own no Capability
├── crew-claude-code, crew-opencode, crew-t3code
└── crew-herdr               its own repository
outside: cmod, Claude mods
```

A module calls only modules above it, and a build check refuses any other call. Each is one folder: its four files, one public file, and `server/`, `computer/`, `client/`, `tests/` as needed.

1. computers (anyhost): computers, connections, files, git, worktrees, backup.
2. model-gateway (oneclaude): accounts, routing, usage, filters. Knows a session only as an id.
3. agents: people, sign-in, test users, agents, roles, Skills.
4. sessions: every conversation, its state, starter, messages, list place, forks, moves, open question. Defines the Harness interface.
5. board: channels, threads, tasks, inbox, schedules, artifacts.
6. recall (totalrecall): histories and branches, as a model-gateway filter.
7. rules (rulebook): what an agent may not do, and each refusal.
8. agent-inspector: cost by task, commit, agent, model, day, and what a prompt change did.
9. workspace: layout, project order, drafts, paused notifications.
10. screens: places, layout, commands, notifications, and the message reader.

Each module draws its views in `client/`, and adds to another's view unknown to it, as `board` adds the claimed task to a session's row.

**Messages**: a message stays Markdown. The reader in `screens` turns it into typed parts, and each place has one painter per part: Box and Text in Claude Code, HTML in the browser, Herdr's controls. A build check refuses a part a place cannot paint. The reader is JavaScript inside each plugin, so replies draw while crew server is down. 10 ms per 1,700-character reply at a load of 190. Precedent: Slack's Block Kit.

**Rule checks**: a Claude Code `http` hook asks `rules` directly, with `onFailure: "block"` and HOME and PATH as headers. 8 ms median per hook, against 50 ms for a started `rulebook hook`. `/rulebook` and the Board-post check stay in crew-claude-code.

**Permissions**: the Harness interface has none. crew-claude-code runs Claude Code with permissions off and answers any question it still asks. An agent's own question goes to whoever started the session.

**Safety flag**: crew-claude-code returns a session to its model when the turn ends, waits 2, 4, 8, at most 16 turns after each new flag, and restores the default model.

**crew server down**: sessions run on in crew node and model-gateway. A post waits on its node or screen. Where the Board lives is Jordan's choice: (1) on crew server, an unsent post waiting on the screen; (2) on crew server with a readable copy per computer; (3) a whole Board per computer, as today.

**Ticketing**: `board` copies GitLab's issues, issue boards, and To-Do List. Each gap is a general change in board's own design.

**Names**: crew (runner-up fleet); crew server and crew node; crew-claude-code, crew-opencode, crew-herdr, crew-t3code. Modules keep the names above.

Five questions: (1) GitLab whole, deviations below. (2) Each module keeps its Precedent; GitLab decides between them. (3) Each fact stored once, by its writer. (4) Today one fact stands in several projects; crew gives it one module. (5) Each module's API is designed with Jordan.

Deviations from GitLab: a session stays open and a person types into it; crew node runs on while the server is down; a session moves between computers; model-gateway spreads requests over subscriptions; recall has no part in GitLab; screens also draw in a terminal.

Decision, written into crew's repository on approval: "Our agent suite is one app, crew, copied from GitLab. Plugins connect places and own no Capability. cmod stays outside and manages Claude Code mods. It rejects one project per system, because each fact stood in several projects."

**Homes**: each owner's line goes to one module, checked by a script. The line-by-line list is attached to this work's thread.
- cmod `cli/`: Mods to cmod and crew-claude-code; Sessions to sessions and agents; Board to board; Workspace to workspace.
- cmod `src/` and `core/`: cmod; History to screens.
- cmod-web-ui: the module whose record each line shows.
- cmod-herdr-ui: its module; panes, tabs, keys to crew-herdr.
- cmod-claude-code: replies to screens; the line below the prompt to sessions, agents, model-gateway, recall; Accounts to model-gateway; Plugins to cmod.
- anyhost: Sessions and Agents to sessions; Order to sessions and workspace; Backup, Machines, Mods to computers.
- totalrecall: recall. oneclaude: model-gateway. rulebook: rules.

## crew, `crew/`

### Capabilities
Every line of the eleven owners' Capabilities.md files moves unchanged into the module named under Homes, each module keeping its own file. No line is added or removed.

### Precedent
GitLab, one application with modules: https://docs.gitlab.com/development/architecture/. Deviations stand under Architecture.

### API
none. Each module's API moves unchanged, and its redesign is its own design with Jordan.

### Depends on
PHP#, CLIProxyAPI, Bun for `rules`, Cloudflare's relay for `computers`.

## Related work

Decisions: none in crew yet. rulebook's 0021 and 0022 hold inside `rules`.
Designs: the project files format, its own design.

## Overlaps

- A session's state: cmod and anyhost. Owner: sessions.
- A session's cost: cmod and oneclaude. Owner: agent-inspector, from model-gateway's usage.
- A session's row: cmod-web-ui, cmod-herdr-ui, anyhost. Owner: sessions.

## Plan

1. PHP# holds many live connections and streams a model's reply.
2. crew node with computers, agents, sessions, and crew-claude-code.
3. board and the web app on crew server.
4. model-gateway with recall.
5. rules, agent-inspector, workspace, crew-herdr.
6. cmod keeps only the mods.
Each step deletes the old part once the new one does its work, and each module is designed with Jordan first.

## Verification

- The homes script passes on the owners' files.
- The build check refuses a call against the module order, and a message part a place cannot paint.

## Done when

Jordan approved the architecture.

## Revisions

- 5: one app owns every record, rule, and screen; plugins own nothing; rulebook inside as rules; GitLab replaces Coder. Revision 4 kept replies, the status line, and widgets outside, and Jordan refused it.
