# Jordan sees every change our instructions need on one board, and decides which comes next

## Request

Jordan, 26 December 2026:

> I need you to desing a process & a board where we can track our instructions; we need to be able to triage, prioritize & organzie this work, not do it randomly & ad hoc

- **"our instructions":** what the repository `instructions` will hold, whatever that is in the end. dotfiles and parkerlabs hold it today. What stays in a project stays with its orchestrator.
- **"a board":** the columns of a project's Board page in the browser app, one for each stage. Our instructions have none.
- **"triage":** what comes in gets its level, and joins the same fault when that is known.
- **"prioritize":** Jordan can change each level, and Todo holds what comes next.
- **"organize":** one thread for each fault, with all its cases.
- **"not randomly & ad hoc":** no instruction changes without its thread there.

## Related requests

> And let the context engineer own the f*cking prompts.

> we will do a separate repo.

> we have ONE OTHER repository with JUST the isntructions & specific configuration

So the Context engineer triages the board, and it is the board of that repository. It takes the work on all the repository holds. The machinery that runs the instructions has a board of its own.

## Problem

Jordan wants to see what is wrong with our instructions, and decide what gets fixed first. No place shows it.

On 26 December, 38 open tasks change our instructions. 24 stand in `how-we-work`, 8 in `parkerlabs`, and 6 in `dotfiles`. One case: Jordan gets Proposals that can't be judged. That one fault stands in four tasks, at three stages and in two channels, and each was planned without the others.

### Cause

1. No list shows the 38 tasks together, because /triage files a thread in the channel of its project, and our instructions are no project.
2. Four agents each changed their own part, so nobody needed the whole list.

**Root cause:** we treated our instructions as a part of how we work, and never as a project with its own channel and orchestrator.
**Also causes:** four tasks on the one fault above, and no other.
**Proof:** the count above, from all 82 open tasks in `how-we-work`, `dotfiles`, `parkerlabs`, and `rulebook`, read one by one on 26 December.
**Decided by:** the project manager, who owns /board. Jordan approves the new channel.

## Why

Jordan corrects a fault once, sees where it stands, and says what is next. The Context engineer sees all its cases before trying a fix.

## Goal

none

## Current state

An agent that hits a fault files it in one of three channels. Jordan finds it only when its thread asks him for something.

## Solution

Our instructions become a project: the channel `instructions`, its board, and the Context engineer as its orchestrator. Each fault is one thread there. Jordan opens the board on that project's page, as for every project today.

## Ways

| What he wants | A. A project of its own | B. The `dotfiles` channel | C. A saved filter over three channels |
|---|---|---|---|
| All this work in one place | yes | yes | no |
| Only this work there | yes | no | yes |
| A column for each stage | yes | yes | no |
| Triage by one owner | yes | no | no |
| Every case of a fault stands together | yes | yes | no |

- **B:** 4 of the 10 open tasks in `dotfiles` are not about our instructions, and it has another orchestrator. The `parkerlabs` channel fails the same way.
- **C:** a filter reads channels and labels. A new label for our instructions hides each task where somebody forgets it.

## User's perspective

Jordan sees each fault, its level, and where it stands. A thread that moves keeps its id, its replies, and its links.

## UX

Jordan refuses a Proposal, because it shows no real case.

1. The agent files the fault with /triage, for the Context engineer, and quotes Jordan. The Context engineer moves it to `instructions`, where it stands in **Triage**.
2. The fault is known, so Jordan's words go into its thread as a new case, and the new thread closes with a link to it. A new fault goes to **Backlog**.
3. Jordan had to say it again, so /triage makes it `urgent`.
4. The first fault in /triage's order stands in **Todo**, alone. So Jordan sees at one look what is fixed next. He can pick another level on any card, and when that makes another fault the first, the two change places.
5. At **Design**, the thread gets the cause, the ideas to try, and the number of sessions. Jordan unblocks the round.
6. At **Build**, the round runs, and Jordan picks blind.
7. At **Verify**, the changed text is live, and its tests passed. The thread stands in **Done** for a day.

A correction that says exactly how something has to be needs no round, and goes from Triage to Build.

**New to see:** the channel `instructions` and its board, which Jordan asked for.

The browser app draws it as it draws every project's Board, so nothing in it changes.

## Architecture

```text
any agent          files a fault for the Context engineer
Context engineer   moves, joins, levels it   -> instructions
Context engineer   takes what is in Todo     -> /improve-instructions
Jordan             changes a level, unblocks, picks
```

**Where a thread stands is decided by its result.** A changed instruction stands in `instructions`, whoever decides it. A program stands in its own project. A decision on builders, machines, or a single piece of work stands in `how-we-work`.

**A change to how work moves on the Board** is assigned to the project manager until it is decided. The Context engineer writes it.

**One fault is one thread.** Its first post names what agents do wrong, never the text that would fix it. Its `Source:` line quotes every case, and the test file takes its situations from there.

**What comes next is /triage's order, unchanged,** equals included. A fault Jordan has to name again is `urgent` there, so what keeps coming back rises.

**No check is added or changed.** Everyone files where they may today, and an agent may label a task assigned to it in any channel.

1. One Precedent, Linear: a team for an area of work, whose Triage takes issues from others.
2. Every changed Module keeps its Precedent.
3. A fault, its level, and its stage stand in its thread, and what each test showed in its test file.
4. The Board supports it: the channel of a repository gets its board in the browser app, on the phone too.
5. Filing, moving, and closing have the calls they have today.

**Data.** The channel `instructions` is made with the repository. Then the 38 threads move with `cmod board move`. The Context engineer triages them once, and joins those that are one fault. Who holds a built change finishes it.

Two threads are `urgent` from the start. The six orders of Jordan's that a rewrite lost go straight to Build as one thread. The four tasks on Proposals he can't judge become one fault, which the first round takes.

Decision, for `docs/architecture/decisions/`, "Our instructions are worked on as a project": "They get a channel and an orchestrator, as each project has, because nobody could order work in three channels. Rejected: a channel that holds other work, and a label, which somebody forgets."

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
  - A person can play each thing that happens in a drawing.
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
+ - A person can see every change our instructions need in one place, in the order it will be made.
+ - A person can change which fault in our instructions is fixed next.
```

### Precedent

Linear, for /board and /triage, as today. `instructions` is a Linear team for an area of work.

### API

The Context engineer words each change, and this is what it says:

```diff
- /board        how we work has `how-we-work`
+ /board        a thread whose result is a changed instruction stands in `instructions`
- /remember     leaves a correction on how agents think where it is
+ /remember     files it for the Context engineer, or adds it to the fault that is there
- /improve-instructions   starts from a refused post
+ /improve-instructions   starts from the thread in Todo, and closes it once the change is live
```

The Context engineer's agent file names the channel, and /kanban-meeting walks it as a project.

### Depends on

The Board, for the channel, its tasks, and the move of a thread.

## Related work

Decisions: [0017](../../architecture/decisions/0017-each-task-has-a-priority.md) gives each task its level, which orders this board.
Designs: [every-instruction-has-its-test](../every-instruction-has-its-test/design.md) says how one instruction is changed, and where all of them live. This one says which is next.
Other projects: none.

## Overlaps

None. `ideas.md` of the test design lists wordings, and this board lists faults.

## Verification

- A php-sharp agent files a fault for the Context engineer. After the Context engineer's next turn, the board shows it with its level.
- After a changed level, Todo holds the fault that is first by the new levels.
- `cmod board tasks` of the three other channels lists no task whose result is a changed instruction.

## Done when

- Jordan opens the board of `instructions`, and sees every open fault in its stage, with the next one in Todo.
- The four tasks on Proposals that can't be judged are one.

## Revisions

6. Todo holds one fault, the next one, so the browser app needs no change. Refused in 5: a new order inside the columns of every project's Board, which is the browser app's own to decide.
5. An order inside each column.
4. Jordan chose a repository of its own, so the board needs no new tab.
3. The board was whole in parkerlabs too, and /triage's order stood alone.
2. How a fault is counted before it has a test file, the order of the move, and what stands on top first.
1. The first design.
