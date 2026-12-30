# A thread lands as one commit, a planned release goes out with its threads, and a bug fix goes out at once

## Request

> releases should be, in some shape, reflected on the board and in our process.
>
> right now our shape allows for a thread & equated that to a push on master & release, blurring the lines of what's what
> (27 December)

> I want a lightweight branching strategy where agents start from the latest development, do their changes, rebase (& maybe squash via interactive rebase or some other way) their commits into something sensible, and then get that on the latest development
>
> 1. releases that change capabilities & UX are generally planned & get released as their comprising functionality is ready
> 2. releases that just bugfix should go out almost instantly (after a validation round in whichever way the project has – i.e. php# right now is pretty lightweight because it's mostly us using it while dent, because it has more user risk goes through staging & manual testing there)
>
> I want our releases to be fast. (I know Spotify are doing good work there so might be a good precedent)
> I don't want to waste a ton of time merging shit, having merge queues, and so on.
> I want new work hit the shared trees fast.
>
> builders should be persistent
> builders should have a persistent checkout (either the main one or a worktree in repo/worktrees)
> for projects with orchestrators and/or architects – they should work off the development branch in the root & agents should use worktrees
> (30 December)

> okay, and we remove slicing & the concept of slicing for designs
>
> we should SPLIT designs into multiple problems IF strictly necessary but 99% of the time we can just do things in one single design with one single commit & one single agent doing everything
>
> splitting should be used when one part of the design can block other agents or needs to be done before the rest for some reason. or one part is critical & one part is not. or one part has a different review process (like our backend work that I review the architecture of at the start & our frontend work which I review the UX of at the end). or one part is deterministic & one needs prototyping
>
> but splitting comes after shaping, not after design; and is, again, optional
>
> also we had the thing of batching bugfixes together; IF the process is simple enough & FAST enough, we shouldn't need to do that
> (30 December, his yes to the shape)

The project manager shaped the process, and Jordan approved it.

## Related requests

[every-piece-of-work-is-shaped-modeled-and-proposed](/Users/jordan/dotfiles/docs/designs/every-piece-of-work-is-shaped-modeled-and-proposed/design.md): his 12-17 process, whose release row this design fills.

## Problem

A release was put together after the work: a thread closed at its push, and an orchestrator then typed `Ships:` with whatever had closed. So a bug fix waited behind unfinished feature work on the development branch, and nobody planned what goes out together. Builders landed threads by prose spread over five files, as stacked branches of batched threads, and large work was sliced into designs that built on each other.

## Why

Users get fixes within the hour, and features as the planned batch their orchestrator promised, while new work reaches the shared tree at once.

## Goal

none

## Current state

- `Ships:` in a release's first post lists what it holds, typed after its threads closed.
- A builder takes several small threads at once and lands them with `git rebase --update-refs`.
- A design of huge work is cut into slices.

## Root cause

**Root cause:** a release existed only at its end, and a thread was treated as its own release.
**Also causes:** bug fixes waiting behind features; batches and slices to make each landing cheaper.
**Proof:** the Pipeline's release paragraph and `require-release-threads.ts`, read on 29 December.
**Decided by:** Jordan, as how we work.

## Solution

Trunk-based work with two-speed releases, as Spotify runs them. Each thread lands on the development branch as one commit from its builder's persistent worktree. A planned release names its threads up front, and a bug fix goes out as soon as it lands.

## Ways

| What he wants | CURRENT | This design |
|---|---|---|
| planned Capability and UX releases | no: typed after | yes: `release=<version>` from the start |
| a bug fix out almost at once | no: waits for the next release | yes |
| each project's own validation round | no | yes |
| no merge queues, new work in the shared tree fast | no: batches | yes: one commit, rebased |
| persistent builders and checkouts | yes | yes |
| one design, one commit, one agent | no: slices | yes |

## User's perspective

He sees each planned release on the Board with its threads while they run, gets each bug fix out after its project's own round, and gives up nothing.

## UX

He opens Dent's channel. Today a release thread holds a `Ships:` list typed after the work. After the change:

```text
Release 3.14.0                     build      the open release
The checkout keeps its coupon      completed  release=3.14.0
Coupons show on the receipt        build      release=3.14.0
The receipt shows the wrong tax    completed  out as 3.13.1, cherry-picked onto v3.13.0
```

## Architecture

**Checkouts:** orchestrators and architects work on the development branch in the root folder. Each builder keeps `worktrees/<its name>` for good, and in a project with no orchestrator its one builder keeps the root folder.

**A thread lands in four steps,** all in /build:
1. `git fetch origin && git switch -C <thread id> origin/<development branch>`
2. Build, test, and prove on that branch.
3. Commit once with /commit. A fix before the accept goes in with `git commit --amend`, pushed with `git push --force-with-lease origin <thread id>`.
4. After `verdict=accepted`, rebase onto the latest development branch, run the suite, and `git push origin <thread id>:<development branch>`.

**A release** goes out once the validation round its project's CLAUDE.md names passes. A planned release is a thread titled `Release <version>`, opened first, and each thread of it carries `release=<version>` from its start. It goes out once all of them are completed. A bug fix goes out as soon as it lands: from the development branch when every change there can go out, and else as a patch release, its one commit cherry-picked onto a branch from the last release tag.

**Splitting:** one design holds the whole work. /shaping splits off a part as its own thread only when it blocks others or comes first, is critical while the rest is not, is reviewed differently, or needs a prototype while the rest is settled. A UX change he picks from a prototype is such a part. Slices and batches go.

**Checks**, in rulebook: a version goes out when each commit it adds names a finished thread; a planned release waits for each thread labeled with its version; `release` is a Board label; a push to the development branch sends the thread its branch or its commits name.

**The five questions:**
1. It copies trunk-based development and Spotify's release trains whole.
2. Yes: each project's validation round stays its own.
3. Facts: which release a thread goes out in, on its label; what a version holds, in its commits.
4. Today's Board holds it: labels and `--label` reads exist.
5. One call per action: label, push, release.

**Data:** none moves. A release thread opened before the change keeps its `Ships:`.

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
- - An orchestrator can hand one builder several small threads at once.
  - A person can hand work to another agent with `/handoff`, and that agent finds it on the Board with its author's name.
  - A person can try a prototype made for them as soon as it opens.
- - A builder can test and push several small threads in one run.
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
+ A person can have a whole piece of work designed and built as one thread, by one builder.
+ A builder can land a thread on the development branch as one commit, from its own worktree.
+ A person can see each project's next planned release and every thread planned into it, from the day each starts.
+ A person can have a bug fix go out as soon as it lands, after its project's validation round.
```
### Precedent
Trunk-based development, and Spotify's release trains.
### API
```diff
+ cmod board label <thread> release=<version>          when the thread starts
- Ships: <threads>                                      in a release's first post
- git rebase --update-refs                              for a batch of threads
```
### Depends on
the Board, rulebook, each project's validation round.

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
+ - An orchestrator can move a release to build once every thread labeled with its version is approved and finished.
+ - An orchestrator can release a bug fix as soon as its thread is finished, from the development branch or as a patch onto the last release tag.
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
+ - An agent can label a thread with the planned release it goes out in.
```
### Precedent
unchanged
### API
`lib/verdicts.ts` reads a release's threads by their `release` label, and a version's commits by the threads they name. `lib/releases.ts` sends one thread per push. Each with its tests.
### Depends on
the Board

## Related work

Decisions: 0024, the 12-17 process: its release step is the release thread.
Designs: the 12-17 process above.
Other projects: each orchestrator that releases names its validation round in its CLAUDE.md.

## Overlaps

none

## Verification

- rulebook's tests: a bug fix with no release thread passes, a release with an open labeled thread is refused, and a patch cherry-picked onto the last tag passes.
- A builder's thread lands through the four steps with no check refusing it.

## Done when

Every project that releases names its validation round, each planned release lists its threads by label from their start, and a bug fix goes out with no `Ships:` typed.

## Revisions

7. Spotify's two-speed releases, with one commit per thread from a persistent worktree, and no slices or batches. Revision 6 planned every thread into a release, so a bug fix waited.
6 to 1: [revisions.md](revisions.md).
