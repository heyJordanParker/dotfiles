# Each project runs the newest version of what your other projects make

## Request

The 4-hour review found this. Jordan has not asked for it by name. It serves this order:

> You SHOULD be thinking about how ALL of our projects work together & how the ENTIRE BUSINESS benefits from shit and how it does LONG TERM.
> <cite>Jordan, 12-25, to Jarvis</cite>

"Work together" covers every pair in which one project runs what another makes. This design is about the pairs with versions: PHP# in Dent, and cmod's library in seven plugins.

## Related requests

> make sure "Dent" is not a precedent, reason, note, or anything in php#. [...] We build php# for ALL consumers & while bugs might originate in Dent, they should be triaged & planned as generic changes just the same
> <cite>Jordan, 12-16</cite>

PHP# learns nothing about who uses it. It gets a fault with an example that runs in any project.

> we're just MOVING to our format & letting our clients migrate their packages; it's not hard
> <cite>Jordan, 12-22</cite>

The project that uses a version moves its own code.

> why would an individual change/bugfix = release to prod? [...] Releases are in batches
> <cite>Jordan, 12-22</cite>

A new version goes to the development branch, and the project's own release ships it.

> we shouldn't need pull requests & we shouldn't have a merge queue
> <cite>Jordan, 12-17</cite>

A version that runs is pushed. What stops one becomes work on the Board.

## Problem

Jordan waits for results that take two of his projects, while each of them finishes work every hour. Dent runs PHP# 0.24.79, of 12-20. PHP# has published 54 versions since, and Dent can run none of them. Three things he asked for wait behind that: a check that answers a save in 350 ms, from 12-18, a Mac that Dent's stacks don't overload, from 12-19, and Dent without Laravel.

Plugins have it too. On 12-25 cmod fixed a slow start in its library, and its orchestrator then filed one task by hand in each of four plugins, because each runs a copy of its own. On 12-26 five of the seven are one to three major versions behind.

### Cause

1. Dent's trial of 12-23 met the changes of 79 versions at once: 549 test files and 46 other files that no longer build, a program gone from the image, an equality PHP# can't prove, and a fault of PHP#. Three more faults showed later, each once the one before it was gone.
2. Nobody had tried a version in between. Dent raised PHP# 156 times from 11-05 to 12-15, a median of 1.4 hours apart, and 4 times in the 11 days since, each time because other work needed it.
3. On 12-15 Dent's orchestrator deleted the program that told a builder of each new version, together with the scoreboard it was a part of. Dent's agent file went on saying that production runs the newest PHP#, and no raise came of it.

**Root cause:** taking what our other projects make is no project's work. In Dent it was a side effect of a program, so nobody missed it. `roles/orchestrator.md` says what to ask of another project, and not to take what it delivers.
**Also causes:** the plugin tasks of 12-25. Searched in every project's package and agent files, and on the Board. The one plugin whose release starts with a raise, totalrecall, is on the newest major version.
**Proof:** Dent's records with that work and without it, in [runs.md](runs.md). With it, Dent also crossed three breaking versions, from 0.13.455 to 0.16.54, in 30 hours.
**Decided by:** the Architect for how we work, and the project manager for how the thread moves on the Board.

copium waits for constructor's labels to be right. No version is involved, so that is a Problem of its own.

## Why

A change taken the day it comes out is one piece of work with one known reason, and its maker still has it in mind. What one project finishes helps Jordan only once the project he uses runs it.

## Goal

none

## Current state

A project raises a version when its own work can't go on without it. It then meets every change since its last raise together, and that work waits for all of them.

## Solution

Each project keeps one thread on the Board for each thing of ours it runs, and that thread never closes. The Board wakes its builder when a newer version is out than the one the project runs. The builder raises to it before its next thread. When it doesn't run, the thread waits for what stopped it, and the builder tries again once that ends.

## Ways

| | A thread that waits for the next version | A daily post | An instruction alone | The maker moves its users |
|---|---|---|---|---|
| All projects work together | yes | yes | no | yes |
| PHP# never names Dent | yes | yes | yes | no |
| Its users move their own code | yes | yes | yes | no |
| Releases stay in batches | yes | yes | yes | yes |
| No pull request, no queue | yes | yes | yes | yes |
| The thread shows what it waits for | yes | no | no | no |

- **A daily post** leaves the thread silent on what it waits for, and comes again each day while a version fails.
- **An instruction alone** stood in Dent's agent file from 12-13 on.
- **The maker moving its users** is Google's way. PHP# would have to know Dent.

## User's perspective

An orchestrator no longer learns that it is behind from the work that needs the version, and no maker files a task in each project that uses its work. Jordan has nothing new to read. What PHP# finishes runs in Dent a day after its release, or one named thread says what stops it.

## UX

PHP# publishes 0.24.80, which refuses PHPUnit.

1. The Board sees a newer version than Dent runs, and gives the builder of "Dent runs the newest PHP#" a turn.
2. The builder runs `dnt php-sharp bump 0.24.80`. The build refuses 549 test files, and the command puts 0.24.79 back.
3. The builder files that one change, blocks the thread on it, and takes its next one. This is 12-21, two days before Dent met it together with four others.
4. The change is done, the Board wakes the builder, and it raises Dent to the version that is newest then.

A version that runs takes that one command and a push. No UX.md changes.

## Architecture

```mermaid
flowchart TB
  thread["Dent's thread for PHP#, holds what it waits for"]
  thread -->|"once a day, is it newer than what Dent runs?"| release["PHP#'s releases, hold the newest version"]
  thread -->|"yes, so it wakes"| builder["The thread's builder"]
  builder -->|raises| pin["Dent's image and lock, hold the version in use"]
  builder -->|files a fault| maker["PHP#'s orchestrator"]
```

- **The fault today:** the newest version and the one in use each have a home, and nothing compares them.
- **The boundary:** the project that uses a version compares, because only it knows that it does.
- **Checks that will refuse an agent something:** no new one. Two of today's apply: a block needs the `due` off, and a thread at build needs a root cause or a `Part of:` line for this design.

1. It copies Renovate whole, with two deviations.
2. The Precedents of /board and /build hold.
3. The facts are the newest version and the one in use. Each has a home, and whether a project is behind follows from them.
4. The Board supports it today: `--by-check` runs a command, and wakes the assignee when it exits 0. cmod gets no change.
5. One call blocks the thread.

**It adds** one thread for each pair. **It deletes** the task a maker files in each project that uses its work, and a design for each raise.

Decision 0012 rejects a timer of an agent's own. It holds, because the Board runs the command, and no agent gets a turn while nothing changed.

## Shared instructions, `packages/agents`

### Capabilities

```diff
  - A person can write a role once for every agent that holds it.
  - An agent can hold several roles.
  - An agent can keep its instructions for a whole session.
  - An agent can know how the Architect thinks before it opens a Skill.
  - An agent that runs in Codex can read every term and principle.
  - An agent can estimate when its work is done.
  - A person can see what a Proposal gives them and what is theirs to decide.
  - An agent can see which step of the work comes next.
  - An agent can pick up a thread somebody left.
  - A person or an agent can settle an open question by trying it.
  - An agent can ask another project for work.
  - A person can open anything a Board post names.
  - A person can read on the Board what their agents chose to tell them.
  - An agent can answer a person.
  - A person or an agent can see who works on a thread now.
  - An orchestrator can see which thread comes next.
  - An orchestrator can hand one builder several small threads at once.
  - A person can hand work to another agent with `/handoff`, and that agent finds it on the Board with its author's name.
  - A person can try a prototype made for them as soon as it opens.
  - A builder can test and push several small threads in one run.
  - A person can judge one Problem at a time.
  - A person can judge a design from its file alone.
  - A person can go from a design to the work and the Capabilities it touches.
  - A person can see in a design which system makes each decision.
  - A person can keep what they typed or made in everything an agent designs.
  - A person can see which thread a commit belongs to.
  - A person can follow a thread by its main replies.
  - A person can read one answer to each post they write.
  - A person can ask an agent for work in a direct message, get the thread of that work as its answer, and find all the rest of the work there.
  - An agent can keep working while something else is not ready.
  - A person can see why a thread stopped, and who moves it on.
  - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
  - A person can keep working at their Mac while agents test.
  - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
  - A person can read in a thread why its Problem happened, and what else has the same cause.
  - A person can read in a task's thread what slowed its builder down.
  - A person can have a builder's complaint fixed by answering it.
  - An orchestrator can know that a design holds on real records before its review.
  - An orchestrator can know that a design works in the programs it relies on before its review.
  - An agent can have a broken check fixed.
  - A person can see how they will do a thing before a UX change is made.
  - An agent can tell a fix that changed nothing.
  - A person can approve every UX change before it is built.
  - A person can have replaced code deleted without being asked.
  - A person can read a Goal in their own words.
  - A person can read a whole report in one post.
  - A person can see in a report how a system fits together.
  - An agent can find which of its instructions caused a mistake.
  - An agent can follow a Prompt without knowing the correction behind it.
  - An agent can follow a step without opening the other Skills it names.
  - A person can read each topic of an answer in one place.
  - A person can understand a reply from the reply alone.
  - A person can review the whole API of a system before it is built.
  - A person can see every day what slows a project down, and decide what is done about it.
  - A person can read what they can do with a system.
  - An agent can ask a person a question.
  - A person can trust that every row in Activity needs their eyes.
  - A person can ask how something will be done, and get the change itself.
  - A person can tell work that is done, approved, and proposed apart by its verb.
  - A person can order work once and see it started.
  - A person can have what they asked for done before what an agent found, when both are equally important.
  - A person can see how important a task is before anyone starts it.
  - A person can change how important a task is, and the agents follow it.
  - A person can judge work on something slow or weak by how far off it is.
  - A person can work with an agent the way they work with a professional who does that job.
  - An agent can keep working without a call for news that needs nothing from it.
  - A person can ask for something once, and get that.
  - A person can refuse something, and have it taken out of every product that has it.
  - A person can ask a question or correct an agent, and get only the answer or the corrected reply.
  - A person can decide how a project is built once, and have every later design build within it.
  - An agent can work from only its project's part of a request.
  - An agent can read which stock AI phrases its draft holds before anyone else reads it.
  - An agent can read which facts its rewrite dropped.
  - A person can see their post close once the work it asked for is finished.
  - An agent can wait for another project's release, and is woken once that release holds the change.
+ - An orchestrator can run what our other projects release within a day. (not built)
```

### Precedent

Renovate, set to what it calls branch automerge: on the side of the project that uses a version, it tries the version on a branch, pushes it with no pull request when the tests pass, and asks a person when they fail.

- Deviation: a builder does the raise, because a version that fails mostly needs a change in our code.
- Deviation: what fails becomes a thread, because we have no pull requests.

### API

`roles/orchestrator.md`, after "Stay in your project":

```diff
+ ### Run the newest version of what our other projects make
+ Each thing of ours your project uses has one thread in your channel that never closes, assigned
+ to the builder whose lane uses it. The Board wakes that builder when a newer version is out than
+ the one you run. A day of changes is quick to take in, and a month of them is a project of its
+ own.
```

`skills/build/SKILL.md`, above step 1:

```diff
+ IF the thread keeps the project on the newest version of something we make:
+ ### Raise the project to it, push that, and keep the thread
+ Change what the version asks of our code here, with no design of its own. Then wait for the next
+ version as /board says, with `--every 24h --by-check 'test "$(<command that prints the newest
+ version>)" != "<the version you run>"'`.
```

```diff
+ IF that version doesn't run here:
+ ### Go back to the last one that does, and file everything that stopped it
+ A fault of the version goes to its project's orchestrator, with an example that runs without our
+ code, and it ends for you with the release that holds its fix. A change of ours too large for
+ this thread goes to yours. Block the thread on those alone, so you try again when they end.
```

`skills/create-orchestrator/SKILL.md`, at the end of step 2:

```diff
+ ### File one thread for each thing of ours the project uses, as the orchestrator's role says
```

### Depends on

cmod, for `tasks block --by-check`.

## Related work

Decisions: `0012-the-board-wakes-every-agent.md` and `0004-builders-push-to-the-development-branch.md` hold.
Designs: Dent's design `newest-php-sharp` brings Dent to today's newest PHP#, and goes on as it is. This one keeps Dent there.
Other projects: each orchestrator files its threads once the text is live, each with a `Part of:` line that names this work, Dent's for PHP#, and those of anyhost, cmod-claude-code, cmod-herdr-ui, cmod-web-ui, oneclaude, rulebook, and totalrecall for cmod's library. totalrecall's release step then goes. /kanban-meeting leaves out a thread that never closes when it looks for old work.

## Overlaps

/board's wait for another project's release is for one named change. This thread takes every version. Both stay.

## Verification

- The check on a real thread, in [runs.md](runs.md): it held the thread, then lifted the block and woke the assignee.
- /improve-instructions on three situations: a version that runs, one with a fault of its maker, and one that asks for a change in 549 files. The builder pushes, files, and blocks as the text says.

## Done when

- Each of the eight projects has its thread, as `cmod board tasks <channel>` shows.
- For seven days, `dnt php-sharp latest` shows Dent less than a day behind, or Dent's thread names what stops it.
- In those days no maker filed a raise in a project that uses its work.

## Revisions

- Revision 2, from the dotfiles orchestrator: a version that didn't run is tried again when what stopped it ends. In revision 1 the thread waited for yet another version first. The wording of the instructions is that orchestrator's.
- Revision 1.
