# A design file holds everything a reader needs to judge it

## Problem
Jordan and Jarvis judge every major change from its design file. The file has no place for what was asked, for why the Solution is right, for the system as it is today, or for the plan. So Jarvis searched each project's code for what was missing, and Jordan got Proposals with no reasons in them:

> We want structured design.md files that actually cover the problem, argumentation, request,e verything. As I said. If this is shit, propose fixes.
> <cite>Jordan, 12-23, #th_imgbklsb2cdl-4rqlpj</cite>

> If they fail to provdie context, you reject them until they do, you don't read the code yourself or assume.
> <cite>Jordan, 12-13, in Jarvis's session</cite>

> And this isn't a f*cking proposal. it's a f*cking listicle withh no architecture, plans, tasks, or anything f*cking sensible.
> <cite>Jordan, 12-23, #th_o4ed3dkfjykc-4r84pj</cite>

Measured on 12-23 over the 27 newest designs of 10 projects: 10 quote none of Jordan's words, none has a section that argues its Solution, and none draws the system today beside the system once it ships. They follow the template, and the template asks for none of it.

## packages/claude
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ - A person can judge a design from its file alone.
```
### Precedent
Google's design doc, whole. /review-design already copies Google's review of one, so the file and its review become one system. Shape Up's pitch goes from the file, and stays the Precedent of /shaping, which runs before the file is written.

| Google's design doc | The design file |
| --- | --- |
| Context and scope | Request, Problem, and the system today |
| Goals and non-goals | Done when |
| The actual design, and why it meets the goals best | Argument, the system once it ships, and each Module |
| Alternatives considered | left out: /shaping compares the shapes before the file is written |
| Cross-cutting concerns | Verification, and the cost in time and load |

Deviation: each Module has its own section with the changes to its files as diffs, because agents build from the file.
### API changes
The template in `packages/claude/rules/design-quality.md`. A line with no mark stands today.
```diff title="packages/claude/rules/design-quality.md"
- A design.md is Shape Up's pitch for one piece of work: the shaped Solution the build runs from.
+ A design.md is Google's design doc for one piece of work: the shaped Solution the build runs from, and
+ everything a reader needs to judge it. The reader opens nothing else: no code, no history, no other thread.
+ A small change takes a line or two in each section.
```
```diff title="packages/claude/rules/design-quality.md"
- ### Answer the Architect's five questions on every change, at the top of `## Architecture`
- Each answer is checked against the code and the Precedent's own docs.
+ ### Argue from the need to the Solution, and answer the Architect's five questions on the way
+ Start from what the User needs, with today's code set aside. Each step follows from the step before it, or
+ from a fact with its evidence beside it, and the last step is the Solution. So a reader who accepts each step
+ arrives at the Solution. Each answer is checked against the code and the Precedent's own docs.
+ Example: a test needs its checkout's code, a database, and a cache. Each checkout has had all of them since it
+ got its own stack. The test runner is older, starts a second copy of them, and allows one on the whole Mac. So
+ runs wait for what their checkout already has. So the runner goes.
```
```diff title="packages/claude/rules/design-quality.md, the template"
  # <Design name>
+ ## Request
+ <every post of the Architect the work comes from, whole, as quotes. Under each sentence: the part of this
+ design that does it, or the thread that does. A Capability or UX change that no sentence asks for leaves the
+ design. For a failure somebody hit: who hit it, and the run that shows it>
  ## Problem
- <the thread's Problem line: ..., then what the system does today, and the Source.>
+ <the thread's Problem line: who needs it, how often, until when, and what the business loses without it.
+ Then today's state as measured, with the run that shows it, and how far it is from what was asked>
  ### Cause   <- only in a design that fixes a bug
+ ## Argument
+ <the steps from the need to the Solution, numbered>
+ ## Architecture
+ ### Today
+ <the whole system the work touches, drawn: each part, what it stores, who writes it, and each call it offers>
+ ### Once it ships
+ <the same drawing with the changes marked + and -. Then the data and files the work adds, moves, or deletes,
+ each Decision it adds or replaces with its whole text, and what it costs in time and load>
  ## <Module>   <- one section per Module, as today
  ## Overlaps
  ## UX changes
- ## Architecture
- <how the Modules fit together: ...; the system, front end included, is pushed first and the UX last>
+ ## Plan
+ <each task in its order: what it changes, what the User has once it is pushed, and its thread. The system,
+ front end included, comes first and the UX last>
  ## Verification
  ## Done when
  ## Revisions
```
`packages/agents/skills/write-design/SKILL.md` names the two places its lines fill:
```diff title="packages/agents/skills/write-design/SKILL.md"
- ### Give every sentence of the thread's Source its place in the design
+ ### Give every sentence of the thread's Source its place in the design, under `## Request`
```
```diff title="packages/agents/skills/write-design/SKILL.md"
- Under `## Architecture`, name the wait and its measured time today,
+ Under `### Once it ships`, name the wait and its measured time today,
```
```diff title="Domain.md, Design"
- Shape Up's pitch, holding the Capabilities, the UX, and the Architecture the build runs from.
+ Google's design doc, holding the request, the Problem, the argument for its Solution, the Capabilities, the
+ UX, the Architecture, and the plan the build runs from.
```
### Depends on
/shaping, which ends in the shape the file argues for, and /review-design, which judges the file

## packages/rulebook
### Capabilities
none. "An agent can have a Module file or a design refused when it lacks a section" stands today.
### Precedent
ESLint, as today
### API changes
`require-design-sections` asks for the sections above in their order. A design in today's shape still passes when it was accepted before the change.
### Depends on
rulebook, as today

## Overlaps
- The importance of a piece of work, and how far a slow thing is from its target, is #th_femejrha2pkj. Its line `Today` in a thread is the measure `## Problem` repeats here.
- How a Proposal reads is /present's. It is written from this file.

## UX changes
none

## Architecture
1. It copies one Precedent, Google's design doc.
2. The Precedent of /review-design holds, and /shaping keeps Shape Up.
3. From first principles, a reader judges a change by four comparisons: with what was asked, with what the need leads to, with the system it copies, and with the system it goes into. A comparison needs both its sides in front of the reader. The file holds the Solution alone today, so the other side of each has to be written into it.
4. Today's file supports one of the four, the Precedent. The other three get their section.
5. One file, written once by the agent that knows the project.

It costs an agent a longer file. It saves the search a reviewer repeats at every review.

The Decision "A design is one file, and a prototype answers one question" names the sections of the file, so its text changes with it:
```diff title="docs/architecture/decisions/0014-one-design-file-and-one-question-per-prototype.md"
- with a section each for the UX, the Capabilities, the API, and the architecture,
+ with a section each for the request, the Problem, the argument, the architecture today and once it ships,
+ the Capabilities, the API, the UX, and the plan,
```

The tasks, in their order:
1. dotfiles changes design-quality.md, /write-design, Domain.md, and the Decision in one commit. From then on each new design is written this way.
2. dotfiles changes `require-design-sections` with its test in the same push, so a design that lacks a section is refused.
3. Each orchestrator whose design waits for review writes the missing sections into it. An accepted design stays as it is.

## Verification
- `packages/rulebook/tests/module-files.sh`: a design without `## Request`, `## Argument`, `## Plan`, or a part of `## Architecture` is refused, one with all of them passes, and one accepted in today's shape passes.
- `rulebook check` in dotfiles reports 0 errors.
- The next three designs that reach review: each holds the four parts, and Jarvis's verdict on it names no project file.

## Done when
- A design that lacks its request, its argument, the system today and after, or its plan is refused when it is written.
- Jordan finds in a design what he asked for, why the Solution follows, the system before and after, and the tasks, without another file.

## Revisions
2. A Capability or UX change that no sentence of the request asks for leaves the design, and the argument gets its example.
1. The first design.
