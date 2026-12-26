# Each project runs the newest version of what your other projects make

## Request

The 4-hour review found this, and Jordan has not asked for it by name. It serves:

> You SHOULD be thinking about how ALL of our projects work together & how the ENTIRE BUSINESS benefits from shit and how it does LONG TERM.
> <cite>Jordan, 12-25, to Jarvis</cite>

"Work together" covers every pair in which one project runs what another makes. Ten such pairs have versions today: Dent runs PHP#, rulebook, and cmod's library, and seven plugins run cmod's library. infinity is written in PHP#, and is the next one.

## Related requests

> make sure "Dent" is not a precedent, reason, note, or anything in php#. [...] We build php# for ALL consumers & while bugs might originate in Dent, they should be triaged & planned as generic changes just the same
> <cite>Jordan, 12-16</cite>

PHP# learns nothing about who uses it. It gets a fault with an example that runs in any project.

> we're just MOVING to our format & letting our clients migrate their packages; it's not hard
> <cite>Jordan, 12-22</cite>

The project that uses it moves its own code.

> why would an individual change/bugfix = release to prod? [...] Releases are in batches
> <cite>Jordan, 12-22</cite>

A new version goes to the development branch, and the project's own release ships it.

> we shouldn't need pull requests & we shouldn't have a merge queue
> <cite>Jordan, 12-17</cite>

A version that runs is pushed.

## Problem

Jordan waits for results that take two of his projects, while each of them finishes work every hour. Dent runs PHP# 0.24.79, of 12-20. PHP# has published 54 versions since, and Dent can run none of them. Three things he asked for wait behind that: a check that answers a save in 350 ms, from 12-18, a Mac that Dent's stacks don't overload, from 12-19, and Dent without Laravel.

Plugins have it too. On 12-26 five of the seven are one to three major versions behind, a day after cmod's orchestrator filed a raise by hand in four of them. That morning every commit in Dent was refused, because Dent ran rulebook 0.19.7 and a check of dotfiles needed 0.21.0.

### Cause

1. Dent's trial of 12-23 met the changes of 79 versions at once: four that PHP# made on purpose, 549 test files among them, and one fault. Three more faults showed later, each once the one before it was gone.
2. Nobody had tried a version in between. Dent raised PHP# 156 times from 11-05 to 12-15, a median of 1.4 hours apart, and 4 times in the 11 days since, each time because other work needed it.
3. On 12-15 Dent's orchestrator deleted the program that told a builder of each new version, together with the scoreboard it was a part of. Dent's agent file went on saying that production runs the newest PHP#, and no raise came of it.

**Root cause:** taking what our other projects make is no project's work. In Dent it was a side effect of a program, so nobody missed it. `roles/orchestrator.md` says what to ask of another project, and not to take what it delivers.
**Also causes:** the plugin tasks of 12-25, and Dent's refused commits of 12-26. Searched in every project's package and agent files, and on the Board.
**Proof:** Dent's records with that work and without it, in [runs.md](runs.md). With it, Dent also crossed three breaking versions, from 0.13.455 to 0.16.54, in 30 hours.
**Decided by:** the Architect, and the project manager for how the thread moves.

## Why

A change taken the day it comes out is one piece of work with one known reason, and its maker still has it in mind.

## Goal

none

## Current state

A project raises a version when its own work can't go on without it, and then meets every change since its last raise at once.

## Solution

Each project has one command for each thing of ours it runs. In a fresh copy of the development branch it raises the project to the newest version, tests that, and pushes it, or fails. The Board runs the command each day, as what an open thread waits for. A version that runs takes no agent. One that doesn't wakes the thread's builder, who makes it run, files the thread for the next such version, and closes this one.

## Ways

| | The Board raises, and wakes a builder on a failure | A builder raises each version | An instruction alone |
|---|---|---|---|
| All projects work together | yes | yes | no |
| PHP# never names Dent | yes | yes | yes |
| Its users move their own code | yes | yes | yes |
| Releases stay in batches | yes | yes | yes |
| No pull request, no queue | yes | yes | yes |
| No work for a version that runs | yes | no | yes |

- **A builder for each version** works for nothing on most: 138 of Dent's 156 raises changed only the version.
- **An instruction alone** stood in Dent's agent file since 12-13.
- **Google's way**, where the maker moves its users, needs PHP# to know Dent.

## User's perspective

Jordan has nothing new to read. What PHP# finishes runs in Dent a day after its release, or one thread says what stops it.

## UX

Most versions of PHP# run in Dent. The Board runs Dent's raise command, which pushes the version, and nobody gets a turn. Then PHP# publishes 0.24.80, which refuses PHPUnit.

1. The command fails, pushes nothing, and the Board gives the builder of Dent's PHP# thread a turn.
2. The builder files the change of 549 test files, blocks the thread on it, and takes its next one. This is 12-21, two days before Dent met it together with four others.
3. The change is done, and the Board wakes the builder. It raises Dent to the version that is newest then, in one commit with what that asks of Dent's code, files the next thread, and closes this one.

No UX.md changes.

## Architecture

```mermaid
flowchart TB
  thread["Dent's thread for PHP#, holds what it waits for"]
  thread -->|"once a day"| command["Dent's raise command"]
  command -->|asks for the newest version| release["PHP#'s releases"]
  command -->|"it runs: pushes it"| pin["Dent's image and lock, hold the version in use"]
  command -->|"it doesn't: wakes"| builder["The thread's builder"]
  builder -->|files a fault| maker["PHP#'s orchestrator"]
```

- **The fault today:** nothing compares the newest version with the one in use.
- **How the thread moves**, as the project manager decided: it waits at `todo` with no `due` and no claim, moves to `build` when a version doesn't run, and waits there for what stops it. The next one is filed before it closes, and the orchestrator answers for there being one.
- **The boundary:** the project that uses a version raises itself, because only it knows that it uses it, and what proves that it still works.
- **The move to infinity:** infinity takes the Board, and keeps every Capability of it, a wait for a check included. The threads move with it. cmod's library gets only critical fixes until it is written anew, and those have to reach the plugins. When a pair ends, so does its thread.
- **Checks that will refuse an agent something:** no new one.

1. It copies Renovate whole, with one deviation.
2. The Precedents of /board and /build hold.
3. The facts are the newest version and the one in use. Each has a home, and whether a project is behind follows from them.
4. The Board supports it today: `--by-check '! <command>'` runs the command each day, and wakes the assignee when it fails. cmod gets no change.
5. One call blocks the thread.

**It adds** one open thread and one command for each pair. Dent's `dnt php-sharp bump` raises the running stack today, so Dent's command is new. **It deletes** the task a maker files in each project that uses its work, and a design for each raise.

Decision 0012, against a timer of an agent's own, holds: the Board runs the command.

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
  - An orchestrator can close a finished build after reading its proof and using the work once.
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

- Deviation: a failure wakes a builder on the Board, where Renovate opens a pull request, because we have none.

### API

```diff
  roles/orchestrator.md
+   Run the newest version of what our other projects make
  skills/build
+   IF the thread is for the next version that doesn't run: make it run, file the next, close
+   IF something else has to change first: file it, and wait for that alone
  skills/create-orchestrator
+   File the thread for each thing of ours the project uses
```

The text stands in [instructions.md](instructions.md). Every other role and skill stays.

### Depends on

cmod, for `tasks block --by-check`.

## Related work

Decisions: `0012-the-board-wakes-every-agent.md` and `0004-builders-push-to-the-development-branch.md` hold.
Designs: Dent's design `newest-php-sharp` brings Dent to today's newest PHP#, and goes on as it is. This one keeps Dent there.
Other projects: each orchestrator makes its commands and files its first threads once the text is live, each with a `Part of:` line that names this work. Dent has three, and the seven plugins in [runs.md](runs.md) one each. infinity files its own with its first PHP# code. totalrecall's release step then goes.

## Overlaps

/board's wait for another project's release is for one named change. Both stay.

## Verification

- In [runs.md](runs.md): a check on a real thread woke its assignee. A raise over two major versions passed in oneclaude with no change to its code, and one in cmod-herdr-ui failed.
- The new lines, on the first real version that fails: its builder files and blocks as they say. Jordan stopped every test of instructions.

## Done when

- Each of the ten pairs has its open thread, as `cmod board tasks <channel>` shows.
- For seven days, each project is less than a day behind in each pair, or its open thread names what stops it.
- In those days no maker filed a raise in a project that uses its work.

## Revisions

- Revision 6, from Jarvis: no instruction test.
- Revision 5, from the dotfiles orchestrator: the command works in a fresh copy, never in a builder's worktree, and a change of ours goes in one commit with its version.
- Revision 4, from Jarvis: Dent's two other pairs are in, infinity has its place, and a version that runs wakes nobody.
- Revision 3, from the project manager: a thread closes, and the next one is filed first.
- Revision 2, from the dotfiles orchestrator: a failed version is tried again when what stopped it ends.
- Revision 1.
