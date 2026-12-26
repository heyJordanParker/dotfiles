# An orchestrator knows how Jordan works with its project, and knows it better each week

## Request

Jordan, 2026-12-25, on a Proposal another orchestrator wrote:

> It is too high level, doesn't acknowledge the fact of how CLOSE am I technically to this & is written in a generic way for a random person, not for me.

"How close": what he knows and designed in one project, part by part. The text about him opens with that.

> Individual orchestrators should have an evolving relationship with me & understand me better over time.

"Individual": each orchestrator has its own text, about its own project. "Evolving": the text is written again after each day on which he wrote to it.

> Totalrecall's memory is great for FULL context but isn't particularly good at this & we need to solve this in some way – with a process, tool, hook, something.

It is a process: one Skill, in the daily review each project already gets.

Jordan, 2026-12-26, on totalrecall writing that text:

> That's not a totalrecall concern. Totalrecall provides us with our infinite memory. Not with agent instructions.
>
> Put this in a sensible f*cking place.

The text is an instruction, so it stands in the orchestrator's own folder, in `instructions/`, which cmod already reads. totalrecall has no part in it.

## Related requests

> We can't operate based on ADDIITON f*cking only. That's why the f*cking isntructions grew to 150k lines.
> <cite>Jordan, 2026-12-25</cite>

The text has at most 8,000 characters, and each version replaces the one before.

> PROPTS F*CKING INSTRUCT AN AGENT HOW TO ACT. THEY'RE NOT META COMMENTARY FROM YOU. THEY'RE NOT MY F*CKING WORDS QUOTED.
> <cite>Jordan, 2026-12-22</cite>

The Skill keeps his quotes, dates, and single tasks out of the text.

> note: I LIKE my current blocks. I will ask for them if you get rid of them categorically. I will also ask why if you add more. Make sure it makes sense.
> <cite>Jordan, 2026-12-24</cite>

No block is added. It uses an agent's folder, a role, and a Skill.

> we ahve a playground to test new prompt ideas.
> <cite>Jordan, 2026-12-25</cite>

The Skill and the changed lines go into the new set in parkerlabs' `profile/`, and are tried there first.

## Problem

Jordan reads posts that explain his own systems to him and ask him for decisions he left to the agent. On 22 December the totalrecall orchestrator sent him three Proposals on branched histories within 33 minutes. He had designed them, and refused all three.

### Cause

1. Nothing the totalrecall orchestrator was given said that he designed them. Its instructions are the roles, the same in every project, and its own file, which holds facts about the project.
2. What he shows in one project has no place to go. `/remember` changes the instructions all agents share, and `/create-orchestrator` gives an orchestrator's file one section, for the project's facts.

**Root cause:** nobody ever decided where an orchestrator keeps what it learns about working with him, so it stays spread over its history. The gap stands in `/create-orchestrator` and `/remember`.
**Also causes:** some orchestrators put single lines about him among their project's facts, such as copium's on which questions go to him. Searched the files of all 15 orchestrators.
**Proof:** totalrecall wrote the three refused posts from after his first objection again, eight times each way. 46% explained his own system to him without a text about him, and 8% with one.
**Decided by:** dotfiles

## Why

He can decide on a post at its first version, and says only once how he works with a project.

## Goal

none

## Current state

A correction becomes one line among thousands in the orchestrator's history.

## Solution

Each orchestrator has one text among its instructions on how Jordan works with its project. Every day he wrote to it, the orchestrator reads all his new words together and writes that text again as a whole.

## User's perspective

Each project's orchestrator answers him as somebody who has worked with him on it for weeks. He corrects an agent as he does now, and gives up nothing.

## UX

He asks for a Proposal on branched histories. The orchestrator's instructions say that he designed them. So the post opens with what changes, and leaves out how they work. He corrects one thing in it, and the text of the next daily review holds what that shows about him.

No screen, command, or setting changes, and he has nothing to do for it.

UX.md: none

## Architecture

```diff title="What Dent's orchestrator is given at each start"
 the shared instructions               <- the same for every agent
 the orchestrator role                 <- the same in every project
+  answer him as somebody who has worked with him for weeks
 dent-orchestrator/
   AGENT.md                            <- the project's facts
-    and single lines about him
+  instructions/jordan.md              <- how he works with Dent
 its history, from totalrecall         <- unchanged
```

```diff title="The project's daily review"
+/know-jordan reads all he wrote since the last text
+  writes jordan.md again as a whole, and commits it in the project
 /architecture-review, as today
+a restart of the session, which then has the new text
```

**The fault in today's Architecture:** instructions have two places, one for what holds everywhere and one for a project's facts. What holds between him and one project has none.

**What places each boundary:** what changes the text. Facts change with the project, and this text with his words, so it is a file of its own.

- `/know-jordan` alone writes `jordan.md`, and each orchestrator runs it for its own project alone.
- What he decided about the product stays in `Capabilities.md`, `UX.md`, and the Decisions. In a run of totalrecall's, such decisions pushed out what the text knew of him.

**Why the daily review:** it runs in 13 of the 15 projects today, one project an hour, and he gets its Proposals right after. claude-inbox and infinity get the text with their first review. A day without a word from him ends at the Skill's first step.

**What it costs:** nobody waits on it. An orchestrator's instructions grow by at most 8,000 characters, read from the cache. His 91 posts in Dent, from nine days, are 51 KB.

**What was run:** cmod gives an agent the second file at its start, and a changed one at the session's next start, so the Skill ends with a restart. The text has not been measured among the instructions, so the test under Verification comes before any orchestrator works from it. [runs.md](runs.md) holds each run.

**The five questions**
1. Yes, Letta: a `human` memory block of limited size stands in every request, and an agent writes it again as a whole.
2. Yes. No Module's Precedent changes.
3. It needs what his words in a project show. They are stored once, on the Board and in the sessions, and the text is worked out from them and kept, because that takes a model.
4. Yes. cmod gives an agent every file of its `instructions/` folder already.
5. Yes. One Skill does all of it, and takes nothing.

**Files:** each `<project>/.agents/agents/<project>-orchestrator.md` becomes `<project>-orchestrator/AGENT.md`, less its lines about him, with `instructions/jordan.md` beside it. Dent's `process-retro` Skill and PHP#'s `lanes.ts` name the old path, and change with it.

**Decisions:** one is added, 0021, "An orchestrator writes down how Jordan works with its project". [prompts.md](prompts.md) holds its whole text, and every changed Prompt.

**Undo:** delete the `jordan.md` files and revert the commits.

## The shared agents, Skills, and roles, `packages/agents`

### Capabilities

```diff
 - A person can write a role once for every agent that holds it.
 - An agent can hold several roles.
 - An agent can keep its instructions for a whole session.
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
 - A builder can test and push several small threads in one run.
 - A person can judge one Problem at a time.
 - A person can judge a design from its file alone.
 - A person can go from a design to the work and the Capabilities it touches.
 - A person can see in a design which system makes each decision.
 - A person can keep what they typed or made in everything an agent designs.
 - A person can see which thread a commit belongs to.
 - A person can follow a thread by its main replies.
 - A person can read one answer to each post they write.
 - An agent can keep working while something else is not ready.
 - A person can see why a thread stopped, and who moves it on.
 - An agent can learn from the whole test suite in 90 seconds, and from a check by hand in 2 minutes.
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
+- A person can work with an orchestrator that knows how they work with its project.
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
```

### Precedent

Letta's `human` memory block, for the text alone. Deviation: the text is a file in the project's repository, because our agents' instructions are files.

### API

- `/know-jordan`: added, in the new set's `profile/skills/`. It takes nothing.
- `/create-orchestrator`, `/remember`: called as today.

### Depends on

cmod, which gives an agent its instructions and starts it again, and the Board, which holds his words.

## Related work

Decisions: [0015](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) keeps his quotes out of the text, and [0005](../../architecture/decisions/0005-decisions-stand-in-the-repository.md) what he decides about a product.

Designs: totalrecall's `docs/designs/knows-its-person/`, which this replaces. Its writer's task and its runs are used here.

Other projects:
- **parkerlabs:** the Context engineer tries the new texts in `profile/` and releases them with the new set. The project manager adds "/know-jordan, then" to the text of the 13 daily reviews.
- **Each project:** its orchestrator moves its own file into a folder and writes its first text.

## Overlaps

How he works with one project belongs to that orchestrator's `jordan.md` alone. What every agent does wrong with him stays with `/remember`, and what he said, in order, with totalrecall.

## Verification

- **The new texts reach an agent:** in each project, `cmod roles --cwd <project> --json` lists `jordan.md` among the orchestrator's `instructions`.
- **The posts get better:** the new set's own test in `profile/evals/`, on posts of three projects that he refused, written again with and without that project's `jordan.md`, each text made only from words he wrote before the post. Fewer explain his own system to him, and no more leave out how the architecture changes. He then picks between the two without knowing which is which.
- **It goes on learning:** `git log -- '*/instructions/jordan.md'` in each project shows a new version after each day he wrote there, none over 8,000 characters.

## Done when

- He picks the posts written with the text over those without it.
- Each orchestrator he wrote to since 17 December has its text, and the next daily review after he writes to one gives it a new version.

## Revisions

- 1: the first version in dotfiles. He refused the one before, in which totalrecall wrote and delivered the text.
- 2: runs.md says how little its numbers prove.
