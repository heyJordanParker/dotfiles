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

Permissions and the safety flag stay in infinity-claude-code. This design is the main shape only.

> we will start with sessions + session lifecycle management + the architecture around networking for sessions - both the centralized backend part and the per-machine workers; we will work on this design in parallel to & aligne to the big picture design, then start planning the next as we build it that part, and repeat until the full big picture design is done
> (Jordan, 12-25)

The Plan follows these words.

## Related requests

> we want our new board central tool/board design to be able to cover the needs of a typical ticketing system (...) not bespoke ticketing logic
> total recall shouldn't know claude AND be extremely fast
> (Jordan)

> I defined the fucking domain terms painstakingly in fucking cmod & we are keeping them.
> (Jordan, 12-25)

cmod's word names each thing here: "The word is Device, everywhere", in the systems he approved on 12-20.

## Problem

One fact stands in several projects, as Overlaps lists, and all of them know Claude Code. So one Capability is a change in several projects.

## Why

One record per fact makes each Capability one change, on any harness.

## Goal

> one app that does everything & has a server & client code

## Current state

Eight projects with a release each, which homes.md lists.

## Solution

infinity copies GitLab: one application with modules, and plugins that only connect a place.

## User's perspective

He installs infinity, the plugins of his places, cmod, and his mods.

## UX

none. Every screen stays, and each part's design decides its own.

## Architecture

```text
infinity                 one repository, one PHP# program, one release
├── infinity server      every module, one database, the web app
├── model-gateway        its own process, so a release cuts no reply
├── infinity worker      on each device: its sessions, files, terminals
└── rules                a Bun program infinity worker keeps running
plugins                  connect a place, own no Capability
├── infinity-claude-code, infinity-opencode, infinity-t3code
└── infinity-herdr       its own repository
outside: cmod, Claude mods
```

A module calls only modules above it, and a build check refuses any other call. Each is one folder: its four files, one public file, and `server/`, `device/`, `client/`, `tests/` as needed.

1. network (anyhost): devices, connections, files, git, worktrees.
2. backup (anyhost): a copy of what each module hands it, in R2, as restic does.
3. model-gateway (oneclaude): accounts, routing, usage, filters. Knows a session only as an id.
4. agents: people, sign-in, test users, agents, roles, Skills.
5. sessions: every conversation, an agent's main one, its state, starter, messages and who wrote each (a person, an agent, or a program), list place, forks, moves, open question. Defines the Harness interface.
6. board: channels, threads, tasks, inbox, schedules, artifacts.
7. recall (totalrecall): histories and branches, as a model-gateway filter.
8. rules (rulebook): what an agent may not do, and each refusal.
9. agent-inspector: cost by task, commit, agent, model, day, and what a prompt change did.
10. workspace: layout, project order, drafts, paused notifications.
11. ui: places, layout, commands, notifications, and the message reader.

Each module draws its views in `client/`, and adds to another's view unknown to it, as `board` adds the claimed task to a session's row.

**Messages**: a message stays Markdown. The reader in `ui` turns it into typed parts, and each place has one painter per part: Box and Text in Claude Code, HTML in the browser, Herdr's controls. A build check refuses a part a place cannot paint. The reader is JavaScript inside each plugin, so replies draw while the server is down. 10 ms per 1,700-character reply at a load of 190. Precedent: Slack's Block Kit.

**Rule checks**: a Claude Code `http` hook asks `rules` directly, with `onFailure: "block"` and HOME and PATH as headers. 8 ms median per hook, against 50 ms for a started `rulebook hook`. `/rulebook` and the Board-post check stay in infinity-claude-code.

**Permissions**: the Harness interface has none. infinity-claude-code runs Claude Code with permissions off and answers any question it still asks. An agent's own question goes to whoever started the session.

**Safety flag**: infinity-claude-code returns a session to its model when the turn ends, waits 2, 4, 8, at most 16 turns after each new flag, and restores the default model.

**The server down**: sessions run on in the worker and model-gateway. A post waits on its worker or screen. Where the Board lives is Jordan's choice: (1) on the server, an unsent post waiting on the screen; (2) on the server with a readable copy per device; (3) a whole Board per device, as today.

**Ticketing**: `board` copies GitLab's issues, issue boards, and To-Do List. Each gap is a general change in board's own design.

Five questions: (1) GitLab whole, deviations below. (2) Each module keeps its Precedent, and GitLab decides between them. (3) Each fact is stored once, by its writer. (4) Today's projects store it several times. (5) Each part's design gives its modules' API.

Deviations from GitLab: `sessions` and `network` copy Microsoft Orleans, because GitLab can't move a repository from a device that is off; a session stays open and a person types into it; the worker runs on while the server is down; model-gateway spreads requests over subscriptions; recall has no part in GitLab; ui also draws in a terminal.

Decision, written into infinity's repository on approval: "Our agent suite is one app, infinity, copied from GitLab. Plugins connect places and own no Capability. cmod stays outside and manages Claude Code mods. It rejects one project per system, because each fact stood in several."

**Homes**: every line of today's projects has one module, in [homes.md](homes.md).

## infinity, `infinity/`

### Capabilities
Homes places every line of the owners' files, unchanged, in its module's own file.

### Precedent
GitLab: https://docs.gitlab.com/development/architecture/.

### API
none here. Each part's design gives its own.

### Depends on
PHP#, CLIProxyAPI, Bun for `rules`. The design of part 1 says how devices reach each other, with no relay.

## Related work

Decisions: none in infinity yet. rulebook's 0021 and 0022 hold inside `rules`.
Designs: the project files format, its own design.

## Overlaps

- A session's state: cmod and anyhost. Owner: sessions.
- A session's cost: cmod and oneclaude. Owner: agent-inspector, from model-gateway's usage.
- A session's row: cmod-web-ui, cmod-herdr-ui, anyhost. Owner: sessions.

## Plan

Each part is one design made with Jordan, then one build, and the next design starts meanwhile. This design changes when a part shows it wrong.

1. Sessions: `sessions` with each agent's main session, `network`, `backup`, the one call of `agents` that reads what an agent and its roles set, and the part of infinity-claude-code that runs a session.
2. The Board and the web app: `agents`, `board`, `ui`.
3. The model gateway: `model-gateway` and `recall`.
4. The rest: `rules`, `agent-inspector`, `workspace`, infinity-herdr, infinity-opencode, and infinity-t3code.
5. cmod keeps only the mods.

Part 1 needs PHP# to hold many live connections, and part 3 needs it to pass on a model's reply while it arrives.
Each part deletes the old project's part once infinity does all of its work. Until its part comes, every other system runs as today.

## Verification

- The homes script passes on the owners' files.
- The build check refuses a call against the module order, and a message part a place cannot paint.

## Done when

Jordan approved the architecture.

## Revisions

- 8: cmod's names. Jordan refused `computers`, so it is `network` and Device. `screens` is `ui`, infinity node is infinity worker, and the backup is its own module.
- 7: the name infinity, Orleans for sessions and computers, one call of `agents` in part 1, and who wrote each message.
- 6: the build in parts, sessions first.
- 5: one app owns every record, rule, and screen; plugins own nothing; rulebook inside as rules; GitLab replaces Coder. Revision 4 kept replies, the status line, and widgets outside, and Jordan refused it.
