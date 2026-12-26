# Every program we host is published one way, on a server a rule picks

## Request
> I need a proposal on how do we manage our hosted stuff
> <cite>Jordan, 12-26</cite>

- **"our hosted stuff"**: each program with one running copy that others call. Today that is Dent, Constructor, the pool of Claude accounts, and Hermes. The dictionary is next.

> I like Kamal but we also need some sensible UNIFIED way of publishing stuff between our machines; right now every project does random shit & "XYZ goes on XYZ machine" makes my skin crawl because of how undefined & random it is
> <cite>Jordan, 12-26</cite>

- **"I like Kamal"**: Kamal 2, 37signals' tool. It builds an image, starts it on a server over ssh, moves visitors once it answers, and goes back with `kamal rollback`. Dent and Constructor use it.
- **"UNIFIED way of publishing"**: one tool, one set of files, and one place for secrets, in every project with a hosted program.
- **"between our machines"**: from any computer of ours, onto any machine of ours. A copy of a mod on each computer is published too, and `cmod publish` does that for all of them today.
- **"XYZ goes on XYZ machine"**: the machine follows from what the program is, so nobody picks one.

## Related requests
> Dent's production goes from Trellis to Kamal 2, on the same IP, and Caddy stays in front for TLS.
> <cite>Jordan's ruling of 12-01, as `kamal-deploy.md` in Dent records it</cite>

A machine that waits for a person after a restart is not acceptable (12-25). New software of ours is written in PHP# (12-26). Each new spend is his.

## Problem
An agent proposed the dictionary "on dev-nbg-1" and gave no reason for that machine. No text of ours has one. On the same server, Constructor came by Kamal in a Docker image, Hermes by its own installer and a script over ssh, and a development copy of Dent by hand in July. That copy still runs, and its only visitor in two weeks was its own traffic robot.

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
Two setups of Kamal, two places for secrets, one installer over ssh, and leftovers. The machine of a new program is an agent's guess.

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

- **B:** every private program answers the whole internet and needs a login of its own. One that isn't ours, such as Hermes, has another.
- **C:** the proxy still picks by name on the public address too. A request from outside with the name `dictionary` would be answered.
- **Tried, A:** Caddy with one listed name before Kamal's proxy, version 0.10.5, with one public and one private program. From the public side the public program answered. The private one never did, by HTTPS, by HTTP, or with its name sent over the public program's connection. From another computer in our private network, through Tailscale's forward, it answered.

## User's perspective
Jordan gives an agent a program, and it is online the way the others are. Nothing of today changes its address, its data, or its login. He gives up nothing.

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

**The fault today:** Kamal's proxy receives every request from the internet and also picks the program by name. It can't refuse a name because of who asks. Dent has the two apart: Caddy receives the requests, and Kamal's proxy listens only on the server itself. The shared server gets the same shape.

**Where a program runs**, the first that fits:
1. It is a mod: every computer that needs it, a server included.
2. People pay for it: its own rented server, with one more for its staging.
3. Anything else: the shared rented server.

Our own computers host nothing, because they travel, sleep, and run out of memory under agents. A full server gets a bigger size, never a sibling, so the rule has no fourth line.

**Which rule places each boundary:** a project owns its program, its settings, and its secrets. The shared server owns who may come in. So a project can't make itself public by accident. When a project's settings would start Kamal's proxy on the public address, the start fails, because Caddy holds it.

1. **One Precedent?** Yes, Kamal 2 with several applications on one server. Caddy in front and Tailscale's forward are Kamal's own case of a proxy behind another one, `forward_headers`. The machine rule is ours, because Kamal leaves it to its user.
2. **Do the Modules' Precedents hold?** Yes. Constructor copies Rails 8, which deploys by Kamal and keeps its secrets encrypted in the repository.
3. **First principles?** Four facts: what a program needs, which its project keeps. Who may reach it, which the server keeps. Its secrets, once, encrypted in its project. Its machine, which follows from what it is.
4. **Does today's Architecture support it?** For Dent, yes. For the shared server, it changes as drawn.
5. **One simple call for each action?** Yes: `bin/kamal deploy`, `bin/kamal rollback <version>`. Dent's `dnt deploy` runs Dent's checks and then that call.

**The pool of Claude accounts is the mod oneclaude, installed on the shared server.** It gets there the way it gets onto anyone's computer, by `cmod publish` and oneclaude's own install step, which sets up the pool. An image for Kamal would be a second way to install oneclaude, for us alone, and a worse one:
- The pool that runs now started on 12-26 at 04:57, and took in six new versions that day without a restart. No agent waits for one.
- Kamal replaces the whole container. As an accessory, the old pool stops first, and every agent's reply breaks off. Behind the proxy, the old and the new pool run together with the same logins, and Anthropic takes each refresh token once, so an account can be signed out.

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
`bin/kamal` stays the call. It runs the pinned gem, as Dent's does, and no longer a Docker image. Secrets move from `.env.production` into an encrypted file in the repository. It reads a visitor's address one step further back, because requests now pass Caddy first, and sign-in limits count by address. Hermes becomes an accessory in `config/deploy.yml`, from its makers' image, with the same address, data, and three roles. Kamal mounts the roles as files, so `bin/hermes-install` goes. One memory limit on the container replaces the four on the server. Two role scripts take Chromium's path from the image, which names it in `/etc/hermes/chromium-executable-path`.

**Tried, on the MacBook:** that image ran with the three roles, each at its address of today, with its own key, and refused a wrong key. The roles also answered when they were only mounted files. With Chromium's path changed, the site researcher returned Huel's advertiser ids at Google and TikTok in 84 seconds, within 3 GB of memory. The copywriter answered too. The page finder's search was not run, and its script needs the same path.
### Depends on
The shared server.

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
- Nothing runs on the shared server that no project owns.

## Revisions
- 1: the first.
- 2: a mod and a hosted program are the two kinds, so the pool has one way too. Hermes was tried from its image.
