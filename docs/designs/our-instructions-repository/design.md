# Our instructions get their own repository, and change only in rounds Jordan reviews

## Request

Jordan, 27 December 2026, on revision 7:

> No. I never approved or asked for evals for prompts.
>
> I asked for a MANUAL eval process WITH ME. Not an automated one. An automated one just burned 10 BILLION tokens.
>
> also there's no agents folder so this clearly misses some of my instructions. do this carefully

The test files, their runner, and the two rules on them are out. A round is the whole process, and he reads every answer it makes. `agents/` stands in the tree.

Jordan, 26 December 2026:

> I want to centralize our agents, skills, setup in one place
>
> the machinery behind everything shouldn't be in the same repository

Every agent, every Skill, and the settings stand in `instructions`. What runs them is infinity's.

> we have ONE motherfucking repo for whatever RUNS our setup (...) we have ONE OTHER repository with JUST the isntructions & specific configuration
>
> our machinery supports OVERRIDES

infinity runs it, and gives the overrides. `projects/<project>/` holds ours.

> No. Most of those are PART of our instructions.

The rules, the hooks, and the scripts of our Skills stand here too.

> the big f*cking picture & POINT of it? which is for ME to motherfucking steer this with feedback.

> you're not doing this "every night" you're doing this every f*cking time I f*cking unblock you to. ONCE.

> disambiguate the different ideas and principles in every fucking reference (...) and test them separately and mix and fucking match them.

A round runs once he unblocks it, and tries single ideas of four kinds alone and together. His pick and notes decide what comes next.

> What are our f*cking METRICS? (...) HOW do we track them?

> My mood gets bad when agents are f*cking retarded. That's a VERY valuable metric.

Three numbers, below.

> jarvis deleting instructions left & f*cking right with ZERO f*cking clue why they were there

Only the Context engineer changes this repository, and each line's commit names the thread with his words.

Jordan, 24 December 2026:

> setup your versioning too

A version is a tag, and agents start on the one released.

## Related requests

none

## Problem

Jordan corrects agents all day, and they don't get better by it. In three days 16,500 test sessions ran that he never saw. He approved 44% of the proposals at first sight on 23 December, and 18% on 26 December.

His corrections also get lost. On 26 December the dotfiles agent deleted "Answer the question and change nothing" to make room in its own files, not knowing why it was there.

### Cause

1. Thousands of sessions ran unsteered, and an agent deleted a rule he needs.
2. Graders decided what changed, and the instructions lay in a repository another agent works in.

**Root cause:** we decided that programs judge a change to the instructions, and never gave the instructions an owner and a repository of their own.
**Also causes:** four agents who each changed instructions and ran tests of their own.
**Proof:** the graders scored the text he picked lower than the old one, and commit 833c814 deletes the section in a change to dotfiles' own files.
**Decided by:** Jordan, as how we work.

## Why

He steers how agents work, and his corrections stay.

## Goal

none

## Current state

dotfiles holds the instructions every agent loads, and a saved file is live at once. Each project keeps its own agent file. parkerlabs holds Jarvis's and the project manager's agents and Skills, and `profile/` with an older copy of the instructions, 186 situations, 42 Python files, and the versioning he asked for on 24 December.

## Solution

Error analysis, as Hamel Husain and Shreya Shankar teach it: one expert reads real answers, notes what is wrong, and groups the notes into faults, and the most common fault is fixed first. Jordan is that expert, and the Board already holds his notes. Each fault is a thread on the `instructions` board. A round tries ideas on one fault, he reads every answer blind, and his pick is released.

## Ways

- **A. Rounds he reads:** he steers, sees each answer, and no session runs without him.
- **B. Graders, as until today:** they scored the text he picked lower, and spent the tokens.
- **C. Fixes without trying:** one guess per fault, and nothing shows which idea helped.

A.

## User's perspective

Jordan unblocks a round, picks on one page, writes notes, and sees three numbers move. He gives up the graders and the automated tests.

## UX

Jordan refuses two proposals he can't follow.

1. The Context engineer files the refusals under the fault "you can't judge the proposal" on the `instructions` board. It proposes a round in one reply: the fault, the four ideas, the number of sessions.
2. He unblocks it. Each proposal is written again six times from a copy of the session that wrote it: with today's text, with each of four ideas, one of each kind, and with all four. That is 12 sessions, and 4 readers for the tool.
3. He gets one page, an artifact, with the six answers to each, unnamed and in random order. He picks, and writes what is wrong.
4. His pick is released. His notes go into `ideas.md`, and the next round is proposed with them. Nothing runs until he unblocks it.

He waits about 10 minutes for the page, with 4 sessions at once. All run on the subscription.

**He says himself how something has to be, such as "don't call me 'him'":** the change is written and released the same day, with no round.

No `UX.md` changes.

## Architecture

```text
instructions/
  CLAUDE.md, Domain.md
  principles/
  rules/
  roles/
  agents/        every agent: Jarvis, the project manager, me, and each project's orchestrator
  skills/        <skill>/SKILL.md, with its scripts
  decisions/     how we work, as Jordan decided it
  docs/designs/  one design for each change to them
  projects/      <project>/: what one project changes in them
  rulebook/      our rules, and their configuration
  hooks/
  settings/      of Claude Code and Codex
  CHANGELOG.md   each version, and what changed in it
```

[repository.md](repository.md) says what goes where, and who runs it. [ideas.md](ideas.md) holds each single idea with its source and what it showed.

**A round** is `/improve-instructions`. It copies a session with Claude Code's fork, and draws the page with /show-me.

**A version** is a tag. infinity hands agents the released tag, and until it can, dotfiles links the files from a copy of it. `release <version>` and `rollback` are the two commands, and move with `profile/bin` to dotfiles.

**Metrics.** They stand on one page, drawn again after each round:

- Proposals he approves at first sight: 18% on 26 December.
- Words agents send him a day: 66,000 to 78,000.
- His messages with swearing in them: 59% on 26 December. Since 7 December a day had 19% to 70%, so a round is judged over a week.

The Context engineer reads his answers for the first, and counts the others from the Board.

1. One Precedent, error analysis with one expert as the judge, from Hamel Husain and Shreya Shankar. Deviations: no automated evaluator, by his word, and a round shows him its answers blind, because he picks between versions.
2. Every other Precedent holds.
3. The facts: his words, in the fault's thread. The text, in the instruction. Who changed it and for which thread, in git.
4. The instructions move to one repository.
5. Changing an instruction has one way: a round, or his own words.

**Data.** dotfiles' `claude`, `agents`, `codex`, and `rulebook` packages move with their history. So do each project's agent file, and Jarvis's and the project manager's agents and Skills from parkerlabs. `profile/evals/` with the 186 situations and the Python files, and the old copy of the instructions, are deleted.

Decision, in `instructions`: "A change to the instructions is tried only in a round Jordan unblocks and reads, and his pick is released. Graders and automated tests were rejected, because they scored the text he picked lower, and ran without him."

## Shared instructions, `packages/agents`, which moves to `instructions`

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
+ - A person can find all that agents are told in one repository.
+ - A person can release a version of the instructions, and take it back, with one command each.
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

Claude Code for the copy of a session, the Board for his posts, infinity for the overrides and the released version.

## Related work

Decisions: [0015](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) keeps his words out of the instructions, so they stand in the fault's thread.
Designs: this replaces [a-prompt-is-proven-by-its-output](../a-prompt-is-proven-by-its-output/design.md). Only the Context engineer starts sessions for a round, and only on Jordan's word.
Other projects: none.

## Overlaps

infinity's `agents` owns overrides and which version agents start on, and `instructions` only holds ours. Without infinity's part `projects/` isn't made, and dotfiles links the released copy.

## Verification

- After the move, a session of each agent on each of the four computers loads the same text as before, by its checksum.
- A file saved in `instructions` reaches no session until it is released, and `rollback` brings the version before back on all four.
- The first round he unblocks is the case under UX.

## Done when

- `instructions` holds every agent, Skill, rule, hook, and setting, and dotfiles, parkerlabs, and the projects hold none of them.
- `profile/evals/` is gone, and no program runs a session he doesn't read.
- One round ran, and he picked.

## Revisions

8. No automated tests: a round he reads is the whole process. Every agent stands in `agents/`, and a version is released.
7. His mood is a metric, and a round mixes kinds of ideas.
6. Overrides are infinity's Capability, and this design only holds them.
5. A repository of its own, and no rule on who commits.
3. Who judges a test, and his own orders.
2. Rounds he steers.
1. The first design.
