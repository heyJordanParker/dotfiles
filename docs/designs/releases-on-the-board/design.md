# Jordan sees each release on the Board with what it ships, and a thread reads finished until its release is out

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

"Release" is one version of one project going to its Users. "Reflected on the board" is a thing the Board shows. [frame.md](frame.md) holds his earlier words: releases come in batches with each project's own process, master holds only complete work, and no check runs after a release.

## Related requests

[every-piece-of-work-is-shaped-modeled-and-proposed](/Users/jordan/dotfiles/docs/designs/every-piece-of-work-is-shaped-modeled-and-proposed/design.md): his 12-17 process, whose release step this design gives a thing of its own.

## Problem

Jordan reads a thread as shipped while no User has its work, in every project that releases, each time a builder pushes. Pipeline step 7 closes a thread at its push to the development branch, a release is one more thread whose first post lists `Ships:`, and parkerlabs' flow numbers count each closed thread as a release. The first fix proposed `board-ship`, a command that would close threads after their release, and he refused it.

## Why

He sees what is out to Users and what is only finished, per project, and no agent repairs a thread's state after the fact.

## Goal

none

## Current state

- A builder pushes to the development branch and completes its thread.
- A release is a thread whose first post lists its threads under `Ships:`, by hand.
- rulebook refuses a release whose `Ships:` names an unfinished thread, or whose commits name a thread it doesn't list.
- The flow numbers count every completed thread under "Releases per day".

## Root cause

**Root cause:** nobody decided what a release is on the Board and in the Pipeline. An agent made it one more thread on 22 December, with no words of Jordan's, so a thread's close stands for its push and its release.
**Also causes:** the 22 December Pipeline draft "Release, orchestrator, ships it to production, and closes the thread", which he refused; rulebook refusing every PHP# release because master holds finished parts of open threads; the flow numbers.
**Proof:** the Pipeline's step 7 and release paragraph, `require-release-threads.ts`, and `flow-numbers.ts`, read on 27 December.
**Decided by:** Jordan, as how we work.

## Solution

Each project that releases keeps one open release thread on the Board, as Jira keeps the next unreleased version. A builder names that release on its thread before it pushes, and the thread stays open at `verify`, its proof accepted. The orchestrator releases the batch by its project's own process and validation, and once production holds the version, completes each thread as out, then the release thread. Jordan tries each user-facing thread.

## Ways

[shaping.md](shaping.md) holds the fit check of shapes A and B against R0 to R10. A, copied here, passes every R. B fails R7, because the orchestrator labels threads at release time.

## User's perspective

He opens a project's channel and sees its open release with every thread it will ship, each open at `verify`, and each completed release with what went out. A thread reads completed only once its work is out. Each user-facing thread tags him to try it as it goes out. He gives up nothing.

## UX

He opens Dent's channel on the Board. Today he sees Dent's threads, each closed at its push, and a release thread whose `Ships:` someone typed.

After the change he sees:

```text
Release 0.25                    build      ships 4 threads, out when it completes
Release 0.24                    completed  shipped 6 threads
The checkout keeps its coupon   verify     goes out with @Release 0.25
```

He opens Release 0.25, and its first post lists the four threads, read from their label. Nothing in cmod's Board changes: labels, stages, and completion exist. /board keeps its eight stages. He approved none of this yet.

## Architecture

![Releases on the Board](artifact:ar_jaxb4dbpi4bd)

- **A release thread** per version, in its project's channel. The project always has one open, at `build`: the next version. At `verify` its orchestrator freezes the batch, runs its project's own release validation on the version as a whole, such as Dent's staging run, and writes the notes from the list. Each thread's change was used and its UX lines checked once already, at that thread's `verify`, before its merge. The release program runs `board-check release <commit>` and moves production. Completing the thread is the release, and the orchestrator opens the next one in the same step. Its last reply tags Jordan with each user-facing change to try.
- **The label `release=<release thread>`** on each thread, as Jira's Fix version: set once by the builder, before its push. `cmod board read <channel> --label release=<id>` lists what a release ships, so `Ships:` goes.
- **A thread** stays open at `verify` after its push, its proof accepted, with the post "Goes out with @<release>". Once production holds the version, the orchestrator completes each thread as "Out in <version>", tagging Jordan on each user-facing one to try, his 12-17 step "Closed: Jordan tries a user-facing change", and then the release thread.
- **Long work** is cut into threads that each finish whole, by the Rule of One, as his "master literally only gets complete work" asks. A finished part of a long piece of work is its own thread with its own `release` label, and the long work is the goal it serves. So a PHP# release ships the finished parts of the native build, and nothing waits for the whole.
- **The flow numbers** count a completed release thread as a release, and every other completed thread as finished.

dotfiles has no production branch or version tag, so its push stays its release.

**Checks**, in rulebook:
- A push to the development branch is refused unless its thread names its channel's open release thread: threads read shipped at their push today, and `board-ship` was proposed to close them after.
- A release is refused while a thread labeled with it is unfinished, or a commit since the last version names no labeled thread: today's refusal, read from the label in place of `Ships:`.
- A thread labeled with a release is refused completion until production holds that release's version: a thread reads completed today while no User has its work.

**The five questions:**
1. It copies Jira's versions on a Kanban board whole: Done at merge, Fix version on the item, Release a step of its own, and the board filtering on the version.
2. Yes: each project's release program stays its own, and the Board needs no change.
3. Facts: what a release ships, on each thread's label; whether a version is out, in the production branch. A thread's completion follows from that, checked by rulebook.
4. Today's Architecture holds it: labels and `--label` reads exist. What changes is our process.
5. One call per action: label, push, complete.

**Data:** none moves. Open release threads keep their `Ships:` until each completes, and each new release reads the label.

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
+ - A person can see each project's open release and what it will ship.
+ - A person can see which release ships a finished thread, and whether it is out.
```
### Precedent
Jira's versions on a Kanban board.
### API
```diff
+ cmod board label <thread> release=<release thread>     before the push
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
  - An orchestrator can move a system thread to build once Jarvis accepted its design and, for a new architecture or spend, Jordan said yes; a UX thread once he picked its prototype.
  - An agent can have a move to design refused when its thread never passed shape.
  - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
  - A reviewer can send work back to build when its Proof falls short.
- - An orchestrator can move a release to build once every thread it ships is approved and finished.
+ - An orchestrator can move a release to verify once every thread labeled with it is approved and finished.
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
+ - An agent can have a thread's completion refused until production holds the version of its release.
```
### Precedent
unchanged
### API
`require-accepted-proofs-behind-pushes` reads the thread's `release` label. `shipped()` in `lib/verdicts.ts` reads labeled threads in place of `Ships:`. A completion of a thread with a `release` label reads that release's version on the production branch. Each with its tests.
### Depends on
the Board

## Related work

Decisions: 0024, the 12-17 process: its release step becomes the release thread.
Designs: the 12-17 process above; a-thread-closes-at-its-release, revision 4, refused and replaced by this one.
Other projects: the dotfiles agent builds rulebook's part, and the project manager changes parkerlabs' flow numbers to count release threads as releases.

## Overlaps

none

## Verification

- rulebook's tests: a push whose thread names no open release is refused, and one that names it passes; a release with an unfinished labeled thread is refused.
- `cmod board read dent --label release=<id>` lists the threads a Dent release ships.
- The next flow numbers show releases and finished threads apart.

## Done when

Every project that releases holds one open release thread, each pushed thread waits open at `verify` naming it, and the next release completes its threads as it goes out, with no `Ships:` typed.

## Revisions

4. A thread waits open at `verify` with its eight stages unchanged, and the release validates the version as a whole, so no change is checked twice; revision 3 added a stage and a second check.
3. A thread waits until its version is out, and is completed and tried as itself; a finished part of long work is its own thread. Revision 2 completed each thread at its push, and kept PHP#'s releases refused.
1. Shape A, Jira's versions, from his request and two fresh agents' shapes.
