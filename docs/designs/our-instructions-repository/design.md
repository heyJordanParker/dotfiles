# Our instructions get their own repository, and change only in rounds Jordan reviews

## Request

Jordan, 27 December 2026, on revision 15:

> how does this solve the original problem we're solving which is VERSIONING our prompts & tracking which prompts were active when & how did they affect shit?

Every change agents load is a version, tagged on each prompt load. A change's effect shows in its round and his corrections.

On revision 13:

> principles are not a core root concept
>
> principles are a subfolder in skills

> agents shouldn't need to list f*cking pricniples in a system WE are designing

No file lists them. Each is `skills/principles/<name>/`, by his "those should just be nestable" of 26 December.

On revision 11:

> This is a harness agnostic setup. It can't have Claude.md files
>
> also we're NOT using f*cking ALLCAPS. In anything.
>
> We're using Agents.md (& our other md files normally)

`Agents.md` holds what every agent reads, and files are named as `Domain.md` is. No word stands in capitals, no file follows one harness, and infinity gives each harness its form.

On revision 9:

> I'm designing a new project that's supposed to be f*cking empty. There shouldn't be ANYTHING to delete from it. And you're not touching other shit for this plan.

This plan builds `instructions` alone. It deletes nothing, and changes nothing outside it.

On revision 7:

> No. I never approved or asked for evals for prompts.
>
> I asked for a MANUAL eval process WITH ME. Not an automated one. An automated one just burned 10 BILLION tokens.
>
> also there's no agents folder so this clearly misses some of my instructions. do this carefully

The tests are out. A round is the whole process, and he reads every answer it makes. `agents/` stands in the tree.

Jordan, 26 December 2026:

> I want to centralize our agents, skills, setup in one place
>
> the machinery behind everything shouldn't be in the same repository

All of them stand in `instructions`, and infinity runs them.

> our machinery supports OVERRIDES

`projects/<project>/` holds ours, and infinity joins them.

> No. Most of those are PART of our instructions.

The rules, the hooks, and the scripts of our Skills stand here too.

> disambiguate the different ideas and principles in every fucking reference (...) and test them separately and mix and fucking match them.

A round runs once he unblocks it, and tries single ideas of four kinds alone and together. His pick and notes decide what comes next.

> My mood gets bad when agents are f*cking retarded. That's a VERY valuable metric.

Three numbers, below.

> jarvis deleting instructions left & f*cking right with ZERO f*cking clue why they were there

> And let the context engineer own the f*cking prompts.

Only the Context engineer changes this repository, and each line's commit names the thread with his words.

Jordan, 24 December 2026:

> setup your versioning too

A version is a tag, with what changed in it.

## Related requests

none

## Problem

Jordan corrects agents all day, and they don't get better by it. In three days 16,500 test sessions ran that he never saw.

His corrections also get lost. On 26 December the dotfiles agent deleted "Answer the question and change nothing" from its own files, and my rewrite in parkerlabs lost six things he had asked for.

### Cause

1. Sessions ran unsteered, and his words got lost twice.
2. Graders decided, the text lay in another agent's repository, and I rewrote all of it without reading why each line was there.

**Root cause:** we decided that programs judge a change to the instructions, and that a change can be any size. The instructions never got one owner and a repository of their own.
**Also causes:** four agents who each ran tests of their own.
**Proof:** the graders scored the text he picked lower than the old one. Commit 833c814 deletes the section in a change to dotfiles' own files.
**Decided by:** Jordan, as how we work.

## Why

He steers how agents work, and his corrections stay.

## Goal

none

## Current state

`instructions` holds only the Context engineer's agent file. dotfiles holds the live instructions.

## Solution

Error analysis, as Hamel Husain and Shreya Shankar teach it: one expert notes what is wrong in real answers, and the most common fault is fixed first. Jordan is that expert, and his notes are on the Board. Each fault is a thread on the `instructions` board. A round tries ideas on one fault, he reads every answer blind, and his pick is released.

## Ways

- **A. Rounds he reads:** he steers, and no session runs without him.
- **B. Graders, as until today:** they scored his pick lower.
- **C. Fixes without trying:** nothing shows which idea helped.

A.

## User's perspective

Jordan unblocks a round, picks on one page, and writes notes. He gives up the graders and the tests.

## UX

Jordan refuses two proposals he can't follow.

1. The Context engineer files both under the fault "you can't judge the proposal", and proposes a round: the fault, four ideas, 12 sessions.
2. He unblocks it. Each proposal is written again from a copy of its session: with today's text, with each of four ideas, one of each kind, and with all four. That is 12 sessions, and 4 readers for the tool.
3. He gets one page with the six answers to each, unnamed and shuffled. He picks, and writes what is wrong.
4. His pick is committed where agents load the text. His notes go into `ideas.md`, and the next round is proposed with them. Nothing runs until he unblocks it.

He waits about 10 minutes, on the subscription.

**He says how something has to be, such as "don't call me 'him'":** it is committed that day, with no round.

**A change is one idea, or his own words.** The live text moves in whole. A change takes out a line only after the Context engineer read the thread its commit names, and his words on its subject.

No `UX.md` changes.

## Architecture

```text
instructions/
  Agents.md
  Domain.md
  agents/        every agent, each project's orchestrator included
  roles/
  rules/
  skills/        <skill>/Skill.md, with its scripts
    principles/  <name>/Skill.md
  decisions/     how we work, as Jordan decided it
  docs/
    designs/     one design for each change to them
  projects/      <project>/: what one project changes in them
  rulebook/      our rules, and their configuration
  hooks/
  settings/      our configuration
  Changelog.md   each version, and what changed in it
```

[repository.md](repository.md) says what goes where, how rounds, principles, and versions work, the metrics, and the Precedents. [ideas.md](ideas.md) holds each idea and what it showed.

**Data.** This plan makes the folders, `Agents.md`, and the Context engineer's agent. The switch, a plan of its own once infinity can start agents on `instructions`, moves dotfiles' packages and the projects' and parkerlabs' agents and shared Skills in one step, so each instruction has one place. Until then, the text and every pick stay in dotfiles.

## Shared instructions, `packages/agents`, copied into `instructions`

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
+ - A person can pick which idea changes how agents work, from answers they read blind.
+ - A person can see whether agents got better since the last round.
+ - An agent can read why an instruction is there, in the thread its commit names.
+ - A person can see each version of the instructions, and what changed in it.
+ - A person can see which version of the instructions a session ran.
+ - A person can see each version's metrics beside the version before it.
```

### Precedent

Error analysis with one expert, for rounds. The deviations stand under Architecture.

### API

```diff
- /improve-instructions   tests a change with `bin/profile` and graders
+ /improve-instructions   one round with Jordan, once he unblocks it
- /cc                     writes or changes an instruction, for any agent
+ /cc                     how an instruction is worded, for the Context engineer
```

### Depends on

infinity for every file a harness loads, the overrides, the version agents start on, and the version on each prompt load, asked in a thread. The harness that ran a session, for its copy. The Board for his posts.

## Related work

Decisions: [0015](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) keeps his words out of the instructions, so they stand in the fault's thread.
Designs: it replaces [a-prompt-is-proven-by-its-output](../a-prompt-is-proven-by-its-output/design.md).
Other projects: none, as Done when says.

## Overlaps

infinity turns each file here into what a harness loads, the rules through rulebook's engine. Its `agents` owns overrides and which version agents start on. Without it, `projects/` waits.

## Verification

- A copied session whose variant changes one line of `Agents.md` shows that line in what it loaded, and not the old one.
- The first round he unblocks is the case under UX.

## Done when

- `instructions` stands with its folders, `Agents.md`, and the Context engineer's agent.
- Nothing outside `instructions` changed, and no program runs a session he doesn't read.
- One round ran, and he picked.

## Revisions

19. Every prompt load carries a tag.
18. A change's effect is read from its round and his corrections.
17. Each change agents load is a version, infinity is asked for the tag on each session, and metrics are read over a week.
16. Each session carries its version, and each version its metrics. The Precedent list moves to repository.md.
15. Principles are named by their folder, and listed nowhere. The Decision and the metrics move to repository.md, and `docs/designs/` takes two lines.
14. Principles are Skills in `skills/principles/`, loaded for the work each names. The tree stands one entry to a line. Rounds and versions move unchanged to repository.md.
13. infinity turns every file into what a harness loads, and a round copies a session in its own harness.
12. Harness agnostic: `Agents.md` in place of CLAUDE.md, files named as `Domain.md` is, and no word in capitals.
11. The text moves in with the switch, in one step, and until then a pick is committed in dotfiles.
10. The plan builds `instructions` alone, deletes nothing, and changes nothing outside it.
9. A change is one idea, a project keeps the Skills of its own code, and Jarvis's and the project manager's Skills are the Context engineer's.
8. No automated tests: a round he reads is the whole process. Every agent stands in `agents/`, and a version is released.
7. His mood is a metric, and a round mixes kinds of ideas.
6. Overrides are infinity's Capability, and this design only holds them.
5. A repository of its own, and no rule on who commits.
3. Who judges a test, and his own orders.
2. Rounds he steers.
1. The first design.
