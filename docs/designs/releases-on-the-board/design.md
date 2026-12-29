# Jordan sees on the Board which release each thread goes out in, from the day it starts, as a GitHub milestone shows

## Request

> two, this reveals a fundamental issue in our own process – we're assuming threads are shippable individually & our processes reinforce that
>
> releases should be, in some shape, reflected on the board and in our process.
>
> right now our shape allows for a thread & equated that to a push on master & release, blurring the lines of what's what
>
> this isn't fixed by an agent "fixing" the bad state every time. it's fixed by shifting left & looking at what are we doing wrong here fundamentally & fixing it
>
> give me a better proposal
> (27 December)

> is this similar to how people would do it using github PR, issues, and so on?
>
> we want to use a human precedent for everything
> (29 December)

> this is incoherent & completely ignores the problem we're solving.
> (29 December, on revision 5)

"Shippable individually" is a thread that goes to Users alone, the moment it is finished. "Shifting left" is deciding what ships together before the work, not after it. "Human precedent" is the way a team works on GitHub: an issue for the work, a pull request for the change, a milestone for the release it goes out in. [frame.md](frame.md) holds his earlier words: releases come in batches with each project's own process, master holds only complete work, and no check runs after a release.

## Related requests

[every-piece-of-work-is-shaped-modeled-and-proposed](/Users/jordan/dotfiles/docs/designs/every-piece-of-work-is-shaped-modeled-and-proposed/design.md): his 12-17 process, whose "release" row this design gives a thing of its own.

## Problem

Our process decides what a release holds only after the work is done, so every thread is treated as a thing that ships alone. A thread closes at its push, and an orchestrator then types `Ships:` with whatever closed since the last version. Nobody decides up front which threads must go out together, so a feature cut into five threads can go out with three, and long work such as PHP#'s native build blocks releases that never needed it. The morning flow numbers then count each closed thread as a release.

## Why

He sees what each coming release will give Users while the work runs, and every release goes out as the batch its orchestrator planned.

## Goal

none

## Current state

- A builder pushes to the development branch and closes its thread.
- A release is a thread whose first post lists `Ships:`, typed once its threads closed.
- rulebook refuses a release whose `Ships:` names an unfinished thread, or whose commits name a thread it doesn't list.
- The flow numbers count every closed thread under "Releases/day".

## Root cause

**Root cause:** a release exists only at its end. Since 22 December a release is one more thread, opened when its version is cut, so the decision of what ships together is made after the work, from what happened to close.
**Also causes:** `board-ship`, which would close threads after their release; rulebook refusing PHP#'s releases while master held parts of open threads; the flow numbers, which count closes as releases.
**Proof:** the Pipeline's release paragraph, `require-release-threads.ts`, and `flow-numbers.ts`, read on 29 December.
**Decided by:** Jordan, as how we work.

## Solution

Each project keeps its next release open on the Board, as GitHub keeps a milestone. When the orchestrator starts a thread, it names the release the thread goes out in. The thread still closes at its merge, and the release goes out once every thread in it closed and the project's own validation passed.

## Ways

| What he wants | CURRENT | Revision 4, Jira's versions | Revision 5, a split number | GitHub's milestones |
|---|---|---|---|---|
| threads not "shippable individually" | no | no: named at the push | no | yes: named at the start |
| releases "reflected on the board and in our process" | no: typed after | yes | no | yes |
| no thread equated to "a push on master & release" | no | yes | yes | yes |
| "shifting left", no agent "fixing" the bad state | no | yes | no | yes |
| "a human precedent for everything" | no | no: holds a thread open until its release | yes | yes |
| releases in batches, with each project's own validation | yes | yes | yes | yes |
| no check after a release | yes | no | yes | yes |

## User's perspective

He opens a project's channel and sees its next release with every thread planned into it, and how many have closed, while the work runs. A thread shows the release it goes out in from its start. A closed thread means merged, and a closed release means out to Users. He gives up nothing.

## UX

He opens Dent's channel on the Board. Today he sees Dent's threads, each closed at its push, and a release thread whose `Ships:` someone typed after them.

After the change he sees:

```text
Release 3.14                       build      release=Release 3.14 on 6 threads
The checkout keeps its coupon      completed  release=Release 3.14
Coupons show on the receipt        build      release=Release 3.14
```

He opens Release 3.14, and `cmod board read dent --label release=<it>` lists its six threads with their stages. Nothing in cmod's Board changes: labels and their reads exist. He approved none of this yet.

## Architecture

![Our work process, today and proposed](artifact:ar_jaxb4dbpi4bd)

- **A release thread** per version, in its project's channel, as a GitHub milestone. Its orchestrator opens the next one when the last goes out, with the outcome Users get from it. At `verify` the orchestrator runs its project's own release validation on the version as a whole, such as Dent's staging run, then its release program, which runs `board-check release <commit>`. Completing the thread is the release, and its last reply tags Jordan with each user-facing change to try.
- **The label `release=<release thread>`** on each thread, as an issue's milestone: set by the orchestrator when it starts the thread, and moved only by the orchestrator when it plans the thread into a later release before that one goes out. `Ships:` goes.
- **A thread** closes at its merge, as an issue closes when its pull request merges. A thread with no user-facing part that ships with any version, such as a test fix, names the next release like the rest.
- **Long work** is cut into threads that each finish whole, each named into the release that needs it. A PHP# native-build thread names a later release, so the next one ships without it.
- **The flow numbers** count a completed release thread as a release, and every other completed thread as merged.
- **The Pipeline** names the release in its Shape step, and its release paragraph describes the release thread.

dotfiles has no production branch or version tag, so its push stays its release.

**Checks**, in rulebook:
- A push to the development branch is refused unless its thread names its channel's open release: today a release is assembled after its threads closed.
- A release is refused while a thread labeled with it is open, or a commit since the last version belongs to no thread labeled with it or with a later release no User can reach: today's refusal, read from the label in place of `Ships:`.

**The five questions:**
1. It copies GitHub's milestones and releases whole: an issue names its milestone while it is planned, closes at its merge, and the release goes out when its milestone is complete.
2. Yes: each project's release program stays its own, and the Board needs no change.
3. Facts: which release a thread goes out in, on its label; whether a version is out, in the production branch. A release's list and progress follow from the labels.
4. Today's Architecture holds it: labels and `--label` reads exist. What changes is our process.
5. One call per action: label, push, complete.

**Data:** none moves. An open release thread keeps its `Ships:` until it completes, and each new release reads the label.

## Shared Prompts, `packages/agents`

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
  - A person can see every change our instructions need in one place, in the order it will be made.
  - A person can change which fault in our instructions is fixed next.
+ - A person can see each project's next release and every thread planned into it, from the day each starts.
+ - A person can see which release ships each thread, and whether that release is out.
```
### Precedent
GitHub's milestones and releases.
### API
```diff
+ cmod board label <thread> release=<release thread>     when the thread starts
+ cmod board read <channel> --label release=<release>    what a release ships
- Ships: <threads>                                       in a release's first post
```
### Depends on
the Board, rulebook, each project's release program.

## rulebook, `packages/rulebook`

### Capabilities
```diff
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
  - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
  - An agent can have a git command refused when it would throw away another agent's work.
  - An orchestrator can force push, and have a builder's force push refused unless it pushes the builder's own thread branch.
  - An agent can have a delete refused outside the folders agents may clean.
  - An agent can delete its temporary folders on another computer it tests on.
  - An agent can have a command refused when it only waits.
  - An agent can have a commit refused when its message has the wrong shape or credits Claude.
  - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
  - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
  - An orchestrator can move a thread to build once Jordan reviewed its design.
  - An agent can have a move to design refused when its thread never passed shape.
  - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
  - A reviewer can send work back to build when its Proof falls short.
- - An orchestrator can move a release to build once every thread it ships is approved and finished.
+ - An orchestrator can move a release to verify once every thread labeled with it is approved and closed.
  - An agent can have a release refused when it ships work nobody finished checking.
  - An orchestrator can change how its project releases in its own repository, and have the release still checked.
  - An agent can have a Prompt refused when it is too long to survive compaction.
  - An agent can read how to make room in a Prompt when its length is refused.
  - An architect can let an agent other agents start read a project and never change it.
  - An architect can keep an agent other agents start off other machines, unless its file allows them.
  - An agent can trust that no Subagent changes the branch of the folder they share.
  - An agent can switch to any branch or tag by its name.
  - An agent can have a Module file or a design refused when it lacks a section.
  - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
  - A builder can commit a design in the shape it was accepted in, from any worktree.
  - An architect can keep working in their own browser while agents drive a headless one.
  - An agent can edit code that launches a browser with a Python script.
  - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
  - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
  - An agent can answer a person in a direct message.
  - An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
  - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
  - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
  - A person can trust that a late thread on the Board is late because of its Owner.
  - An agent can close a thread once that thread's work is on the development branch.
  - An agent can read which temporary folder its thread left on the disk when it closes the thread.
  - An agent can close a post once its work is finished, with no stage on it.
  - An agent can have a task refused when it is filed without saying how important it is.
  - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
  - An agent can have a design or a build refused when nobody found the cause of its Problem.
  - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
  - An agent can have a commit refused when it changes the Pipeline without a post where Jordan said yes.
+ - An agent can have a push refused when its thread names no open release of its project.
```
### Precedent
unchanged
### API
`require-accepted-proofs-behind-pushes` reads the thread's `release` label. `shipped()` in `lib/verdicts.ts` reads the threads labeled with the release in place of `Ships:`. Each with its tests.
### Depends on
the Board
## Flow numbers, `parkerlabs/.claude/skills/flow-numbers`

### Capabilities
```diff
  - A person can read every project's open, started, and waiting tasks.
  - A person can read the claims each agent holds, and their age.
  - A person can read the hours from todo to close.
  - A person can read the review rounds per thread.
- - A person can read the releases per day.
+ - A person can read each project's merged threads per day.
+ - A person can read each project's releases per day.
```
### Precedent
GitHub's Insights.
### API
```diff
  cmod run .claude/skills/flow-numbers/flow-numbers.ts
- Releases/day: completions over the 7 days before today
+ Merged/day: completed threads that are no release, over the 7 days before today
+ Releases/day: completed release threads, over the 7 days before today
```
### Depends on
the Board.

## Related work

Decisions: 0024, the 12-17 process: its release step becomes the release thread.
Designs: the 12-17 process above; a-thread-closes-at-its-release, revision 4, refused and replaced by this one.
Other projects: the dotfiles agent builds rulebook's part, and the project manager changes the flow numbers.

## Overlaps

none

## Verification

- rulebook's tests: a push whose thread names no open release is refused, and one that names it passes; a release with an open labeled thread is refused, and one whose labeled threads all closed passes.
- `cmod board read dent --label release=<id>` lists the threads a Dent release holds, with their stages.
- The next flow numbers show releases and merged threads apart.

## Done when

Every project that releases holds its next release open, each started thread names it, and the next release goes out once its threads closed, with no `Ships:` typed.

## Revisions

6. GitHub's milestones: each thread names its release when it starts, closes at its merge, and the release goes out once every thread in it closed. Revision 5 left a release assembled after the work, and only split a number.
5. A thread closes at its merge, and only the flow numbers changed; refused as ignoring the problem.
4 to 1: [revisions.md](revisions.md).
