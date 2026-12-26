# Jordan sees every change our instructions need on one board, and decides which comes next

## Request

Jordan, 26 December 2026, under Jarvis's proposal to change its review Skill:

> I need you to desing a process & a board where we can track our instructions; we need to be able to triage, prioritize & organzie this work, not do it randomly & ad hoc

- **"our instructions":** every text that all our agents or a company Role load, which dotfiles and parkerlabs hold today. A project's own `CLAUDE.md`, Module files, and agent file stay with its orchestrator.
- **"a board":** a project's Board page in the browser app, which draws its channel with a column for each stage. Our instructions have none.
- **"triage":** what comes in is joined with the same fault when that is known, and given its level, before anyone works on it.
- **"prioritize":** each fault has a level Jordan can change, and Todo holds the one that comes next.
- **"organize":** one thread for each fault, with all its cases.
- **"not randomly & ad hoc":** no instruction changes without its thread there.

## Related requests

> And let the context engineer own the f*cking prompts.

The Context engineer triages the board and orders it.

## Problem

Jordan wants to see what is wrong with our instructions, and decide what gets fixed first. No place shows it.

On 26 December, 38 open tasks change our instructions. 24 stand in `how-we-work`, 8 in `parkerlabs`, and 6 in `dotfiles`. The Context engineer holds 25 of them, Jarvis 5, dotfiles 4, the project manager 3, and one has nobody.

One case: Jordan gets Proposals that can't be judged. That one fault stands in four tasks, at three stages and in two channels, and one of them has nobody: a Proposal with no real case in it, one that names a direction, one with its changes in bullets, and an essay. Each was planned without the others.

### Cause

1. No list shows the 38 tasks together.
2. Each stands where somebody hit the fault, because /triage files a thread in the channel of its project, and our instructions are no project.
3. Four agents each changed their own part of them, so nobody needed the whole list. Since 26 December they have one owner, and still no list.

**Root cause:** we treated our instructions as a part of how we work, and never as a project with its own channel and orchestrator.
**Also causes:** four tasks on the one fault above. I read all 82 open tasks in `how-we-work`, `dotfiles`, `parkerlabs`, and `rulebook`, and found no other.
**Proof:** the count above, read task by task from `cmod board tasks` at 15:00 UTC on 26 December.
**Decided by:** the project manager, who owns /board. Jordan approves the new channel, as a new place to look in.

## Why

Jordan corrects a fault once, sees where it stands, and says what is next. The Context engineer sees all cases of a fault before trying a fix.

## Goal

none

## Current state

An agent that hits a fault files a task in one of three channels, or writes in the thread it is in. Jordan finds it only when its thread asks him for something.

## Solution

Our instructions become a project like every other: the channel `instructions`, its Board page, and the Context engineer as its orchestrator. Each fault is one thread there.

## Ways

| What he wants | A. A project of its own | B. The `dotfiles` channel | C. A saved filter over three channels |
|---|---|---|---|
| All this work in one place | yes | yes | no |
| Only this work there | yes | no | yes |
| A column for each stage | yes | yes | no |
| Triage by one owner | yes | no | no |
| Jordan can change the level | yes | yes | yes |
| Every case of a fault stands together | yes | yes | no |

- **B:** `dotfiles` also holds the Mac's setup and the file picker, under another orchestrator. Of its 10 open tasks, 4 are not about our instructions.
- **C:** a filter reads channels and labels. A task has five labels, and none says that it is about instructions. A sixth that somebody forgets hides the task, with no sign of it.

## User's perspective

Jordan sees each fault, how important it is, and where it stands, and a changed level changes what comes next. A thread that moves keeps its id, its replies, and its links.

## UX

Jordan refuses a Proposal, because it shows no real case.

1. The agent files the fault with /triage, for the Context engineer, and quotes Jordan. That wakes the Context engineer, who moves it to `instructions`. It stands in **Triage**.
2. The Context engineer knows this fault, so Jordan's words go into its thread as a new case, and the new thread closes with a link to it. A fault nobody had yet goes to **Backlog**.
3. The level follows /triage as it stands. Jordan had to say it again, so it is `urgent`.
4. The most important fault moves to **Todo**. Jordan sees it on the Board page, and can pick another level on any card. The Context engineer takes the next one by it.
5. At **Design**, the thread gets the cause, the ideas to try, and the number of sessions. Jordan unblocks the round there.
6. At **Build**, the round runs, and Jordan picks blind.
7. At **Verify**, the changed text is live, and its tests passed on it. The thread closes, and stands in **Done** for a day.

A correction that says exactly how something has to be, such as "don't call me 'him'", needs no round. It goes from Triage to Build the same day.

**New to see:** the channel `instructions` and its Board page, which Jordan asked for. No screen changes, so no `UX.md` does.

## Architecture

```text
any agent          files a fault for the Context engineer
Context engineer   moves, joins, levels, orders   -> instructions
Context engineer   takes what is in Todo          -> /improve-instructions
Jordan             changes a level, unblocks, picks
```

**Where a thread stands is decided by its result.** When the result is a changed instruction, it stands in `instructions`, whoever decides what changes. When it is a program, it stands in that program's project. When it is a decision on builders, machines, or a single piece of work, it stands in `how-we-work`.

**The project manager decides a change to how work moves on the Board,** and the Context engineer writes it. Such a thread is assigned to the project manager until that is decided.

**One fault is one thread.** Its first post names what agents do wrong, never the text that would fix it, and its `Source:` line quotes every case. The cases of a fault are the situations its test file takes.

**What comes next** follows /triage, with one line for equals: the fault hit most often since the last round goes first. Its test file holds that count, and until it has one, the cases in its `Source:` line are counted. The level alone leaves 22 of the 38 equal at `high`.

**No check is added or changed.**

1. One Precedent, Linear. Its docs name a team for an area of work, whose Triage takes issues from others. An issue marked as a duplicate hands its requests to the first and is canceled.
2. Every changed Module keeps its Precedent.
3. The facts: each fault, its level, and its stage, in its thread. What each test showed, in its test file.
4. Today's Board supports it. A project's Board page draws the channel named after its repository.
5. Filing, moving, and closing have the calls they have today.

**Data.** The repository `instructions` comes first, because the Board page draws the channel named after it. Then the 38 threads move with `cmod board move`. The Context engineer triages all of them once, and joins those that are one fault. A change that is already built is finished by who holds it.

Two things stand on top from the start. Six orders of Jordan's that a rewrite lost go from Triage to Build as one thread, because he gave them already. The first round takes the fault of the four tasks on Proposals he can't judge.

Decision, for `docs/architecture/decisions/`, "Our instructions are worked on as a project": "Work on our instructions stood in three channels, so nobody could order it. They get a channel and an orchestrator, as each project has. Rejected: the dotfiles channel, which holds other work, and a label, because a forgotten one hides a fault."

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
+ /triage       between equals there, the fault hit most often since the last round goes first
- /remember     leaves a correction on how agents think where it is
+ /remember     files it for the Context engineer, or adds it to the fault that is there
- /improve-instructions   starts from a refused post
+ /improve-instructions   starts from the thread in Todo, and closes it once the change is live
```

In parkerlabs, the Context engineer's agent file and `CLAUDE.md` name the channel, and /kanban-meeting walks it as a project.

### Depends on

The Board, for the channel, its tasks, and the move of a thread.

## Related work

Decisions: [0017](../../architecture/decisions/0017-each-task-has-a-priority.md) gives each task its level, which orders this board.
Designs: [every-instruction-has-its-test](../every-instruction-has-its-test/design.md) says how one instruction is changed, and in which repository all of them live. This one says which is next, and takes its channel's name from that repository, `instructions`.
Other projects: none.

## Overlaps

None. `ideas.md` of the test design lists wordings, and this board lists faults.

## Verification

- A php-sharp agent files a fault for the Context engineer. After the Context engineer's next turn it stands in `instructions`, with a level.
- The Board page shows it in its stage. A changed level shows on its card, and the next pick follows it.
- `cmod board tasks` of the three other channels lists no task whose result is a changed instruction.

## Done when

- Jordan opens the Board page of `instructions`, and sees every open fault in its stage, with the next one in Todo.
- The four tasks on Proposals that can't be judged are one.

## Revisions

1. The first design.
2. How a fault is counted before it has a test file, the order of the move, and what stands on top first.
