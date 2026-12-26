# Every program we host is published one way, on a server a rule picks

## Request
> I need a proposal on how do we manage our hosted stuff
> <cite>Jordan, 12-26</cite>

- **"our hosted stuff"**: each program with one running copy that others call: Dent, Constructor, the pool of Claude accounts, Hermes, and soon the dictionary.

> I like Kamal but we also need some sensible UNIFIED way of publishing stuff between our machines; right now every project does random shit & "XYZ goes on XYZ machine" makes my skin crawl because of how undefined & random it is
> <cite>Jordan, 12-26</cite>

- **"I like Kamal"**: Kamal 2, 37signals' tool. It builds an image, starts it on a server over ssh, moves visitors once it answers, and goes back with `kamal rollback`. Dent and Constructor use it.
- **"UNIFIED way of publishing"**: one tool, one set of files, and one place for secrets, in every project with a hosted program.
- **"between our machines"**: from any computer of ours, onto any machine of ours. A copy of a mod on each computer is published too, and `cmod publish` does that for all of them today.
- **"XYZ goes on XYZ machine"**: the machine follows from what the program is, so nobody picks one.

## Related requests
> hermes is not just for constructor; we want to use it more broadly; just haven't gotten to it
> <cite>Jordan, 12-26</cite>

> I need to know what kamal proxy is; I don't know the 3rd party referenced libarries you're mentioning by heart (on the diagram, there cna be a 2-line description of wtf that is)
> <cite>Jordan, 12-26</cite>

> Dent's production goes from Trellis to Kamal 2, on the same IP, and Caddy stays in front for TLS.
> <cite>Jordan's ruling of 12-01, as `kamal-deploy.md` in Dent records it</cite>

A machine that waits for a person after a restart is not acceptable (12-25). New software of ours is written in PHP# (12-26). Each new spend is his.

## Problem
An agent proposed the dictionary "on dev-nbg-1" and gave no reason for that machine. No text of ours has one. On the same server, Constructor came by Kamal in a Docker image, Hermes by its own installer and a script over ssh, and a development copy of Dent by hand in July.

### Cause
1. Each project's first agent chose its tool, its place for secrets, and its machine.
2. Kamal answers how a program gets onto a server, and leaves the server to whoever writes `hosts:`.
3. Kamal's proxy picks a program by the name in the request, never by who asks. So a program only we may reach had no safe place beside a public one, and each such program found another way in.

**Root cause:** hosting was decided inside each project, and no project owns the server that several of them share.
**Also causes:** Constructor can be published from one MacBook alone, because its secrets are in a file only that computer has.
**Proof:** `bin/kamal`, `bin/hermes-install`, and `.env.production` in Constructor, `bin/kamal` and the Ansible vault in Dent, and the list of what runs on the shared server, read on 12-26.
**Decided by:** the agents of each project.

## Why
A new program is online with one command, and Jordan never reads or judges a choice of machine again.

## Goal
none

## Current state
Two setups of Kamal, two places for secrets, one installer over ssh, and leftovers.

## Solution
There are two kinds of program, and each has one way to be published. A mod is installed into Claude Code, and `cmod publish` publishes it to every computer it runs on, a server included. Every other program is hosted: Kamal publishes it to a rented server. What we sell has its own server, and everything else shares one. A hosted program can be reached only from our own computers, until its name is on the server's list of public names.

## Ways
A publishes privately through a second front, as here. B gives each private program a token and leaves it on the public proxy. C lets Kamal's proxy listen on the private network too.

| What has to hold | A | B | C |
|---|---|---|---|
| "I like Kamal" | yes | yes | yes |
| "UNIFIED way of publishing" | yes | no | yes |
| The machine follows from a rule | yes | yes | yes |
| A program only we may reach is unreachable from outside | yes | no | no |
| Constructor's site stays public at its address | yes | yes | yes |
| No new spend | yes | yes | yes |

[ways.md](ways.md) says why B and C fail.

## User's perspective
Jordan gives an agent a program, and it is online the way the others are. Nothing of today changes its address, its data, or its login.

## UX
none

## Architecture
```mermaid
flowchart TD
  P["A project: Dockerfile, config/deploy.yml, its encrypted secrets"] -->|"bin/kamal deploy, from any computer of ours"| K["Kamal's proxy: listens only on the server itself"]
  I["The internet"] -->|"a listed name, HTTPS"| C["Caddy: keeps the public list and the certificates"]
  O["Our computers"] -->|"any name, private network"| T["Tailscale's forward"]
  C --> K
  T --> K
  K -->|"by name, once the new version answers"| R["The running program and its volume"]
```

**What changes on the shared server:** it gets the shape of Dent's. There Caddy receives the requests, and Kamal's proxy listens only on the server itself.

**Where a program runs**, the first that fits:
1. It is a mod: every computer that needs it, a server included.
2. People pay for it: its own rented server, with one more for its staging.
3. Anything else: the shared rented server.

Beyond mods, nothing new goes on our own computers, because they travel, sleep, and run out of memory under agents. A full server gets a bigger size, never a sibling, so the rule has no fourth line.

**Left as it is:** the voice server on the Mac Studio, which needs Apple's chip. [outside-kamal.md](outside-kamal.md) says more on it and on the pool.

**Names:** a program's name is a DNS record. A public one points at the server's public address, and a private one at its address in our private network.

**Which rule places each boundary:** a project owns its program, its settings, and its secrets. The shared server owns who may come in. So a project can't make itself public by accident. When a project's settings would start Kamal's proxy on the public address, the start fails, because Caddy holds it.

1. **One Precedent?** Yes, Kamal 2 with several applications on one server. Its own `forward_headers` setting covers a proxy in front of it. The machine rule is ours, because Kamal leaves it to its user.
2. **Do the Modules' Precedents hold?** Yes. Constructor copies Rails 8, which deploys by Kamal and keeps its secrets encrypted in the repository.
3. **First principles?** Four facts: what a program needs, which its project keeps. Who may reach it, which the server keeps. Its secrets, once, encrypted in its project. Its machine, which follows from what it is.
4. **Does today's Architecture support it?** For Dent, yes. For the shared server, it changes as drawn.
5. **One simple call for each action?** Yes: `bin/kamal deploy`, `bin/kamal rollback <version>`. Dent's `dnt deploy` runs Dent's checks and then that call.

**The pool of Claude accounts** is the mod oneclaude, so `cmod publish` publishes it, and no agent waits for a new version. Kamal would break off agents' replies.

**Hermes is a program of its own.** Constructor's repository holds its installer today, so no other project can give it a role. Hermes gets a folder in dotfiles, which owns the server. Each project keeps its own roles, and adds them with one call.

**Room:** the shared server has 7.6 GB of memory. The old development copy of Dent holds 0.5 GB of it, and the dictionary needs 0.07. So everything fits once that copy is stopped.

Decision it adds: "A mod is published with cmod, to every computer it runs on. Every other program is published with Kamal to a rented server. What people pay for has its own, and everything else shares one."

## The shared server, `packages/server`
### Capabilities
```diff
+- An agent publishes a hosted program of any project from any computer of ours.
+- An agent opens a program to the internet by adding its name to one list.
+- Each of our computers reaches every program on the server by its name.
```
### Precedent
Kamal 2's proxy behind another proxy, as Dent runs it.
### API
```diff
+Caddyfile: one line for each public name
+setup: puts Caddy and Tailscale's forward on the server, and starts both after a restart
```
### Depends on
Caddy, Tailscale, Docker.

## Constructor, `constructor`
### Capabilities
- A person or an agent can save a web page, an ad, a video, an email or a file as a swipe.
- A person or an agent can save a page with all of its copy.
- A person can read a swipe as sections, each with its type and tags.
- An agent can read any page as blocks inside blocks. (not built)
- A person or an agent can search swipes.
- An agent can find sections of one type across the library.
- An agent can find any element across the library, such as a main headline, a banner, a popup, a hero image or a VSL, with the page it is on. (not built)
- An agent can find a VSL or an ad by what its video says. (not built)
- An agent can see which offers run and what they cost.
- An agent can see what each offer includes. (not built)
- An agent can get the best-matching sections as models for new copy.
- An agent can record which blocks a new piece of copy came from.
- An agent can export every swipe for training.
- A person or an agent can rate a swipe or a block.
- A person or an agent can leave a note on a swipe or a block.
- A person or an agent can correct a tag.
- An agent can leave parts of a page, such as its banners and popups, out of what it reads. (not built)
- A person or an agent can restore an earlier version of a swipe.
- An agent can change the lists of block types and tags.
- A person can trust a page's labels without checking them. (not built)

No line changes. Its site, its data, its backups, and its rollback stay.
### Precedent
Rails 8, as today.
### API
`bin/kamal` stays the call. It runs the pinned gem, as Dent's does, and no longer a Docker image. Secrets move from `.env.production` into an encrypted file in the repository. It reads a visitor's address behind one more proxy, Caddy, because sign-in limits count by address. Its three roles stay in its repository, and its `post-deploy` hook adds them to Hermes with `hermes-install`. `bin/hermes-install` goes. Two role scripts take Chromium's path from the image, which names it in `/etc/hermes/chromium-executable-path`.
### Depends on
The shared server, Hermes.

## Hermes, `packages/hermes`
### Capabilities
```diff
+- An agent of any project adds a role to Hermes from that role's folder.
+- A program or an agent starts a role on a task.
+- A program or an agent reads a role's answer.
```
### Precedent
Hermes's own profile distributions: a role is a folder that `hermes profile install` installs, and its data stays on an update.
### API
```diff
+hermes-install <folder of roles>: adds or updates each role, with its key from the caller's secrets
+POST /p/<role>/v1/runs, GET /p/<role>/v1/runs/<id>: at the address of today
```
Its `Dockerfile` names one version of the makers' image. Two copies can't share one data folder, so a `pre-app-boot` hook stops the old one before Kamal starts the new one. All roles share one login for the models, and one memory limit replaces the four on the server. [trials.md](trials.md) holds what was tried.
### Depends on
The shared server, Docker.

## Related work
Decisions: [New software is written in PHP#](../../architecture/decisions/0022-new-software-is-written-in-php-sharp.md).
Designs: [one-dictionary](../one-dictionary/design.md) is the first new program published this way. Dent's `kamal-deploy.md` and `kamal-pinned.md` are the shape it copies.
Other projects: Dent stops its old development copy on the shared server and keeps its data.

## Overlaps
Constructor's `deploy.yml` sets up the shared server's proxy today. The shared server owns that from now on.

## Verification
- From outside our network, ask the shared server for a private name by HTTP and HTTPS: no program answers.
- From each of our computers, ask for the same name: the program answers.
- Restart the server: every program answers with nobody signed in.
- Publish Constructor from boxy, and take it back with `bin/kamal rollback`.

## Done when
- The dictionary is online by `bin/kamal deploy`, and only our computers reach it.
- Constructor answers at its address, and was published from two computers.
- A role from a second project answers in Hermes beside Constructor's three.
- Nothing runs on the shared server that no project owns.

## Revisions
- 1: the first.
- 2: a mod and a hosted program are the two kinds, so the pool has one way too. Hermes was tried from its image.
- 4: Hermes is a program of its own that every project gives roles to, and no part of Constructor. The drawing says what each outside program is.
- 3: the voice server on the Mac Studio stays outside the rule, and a private name says where it points.
