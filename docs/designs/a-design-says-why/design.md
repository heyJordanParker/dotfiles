# A design opens with why it is right, and is connected to everything it serves

This file keeps today's shape, because the check refuses the new one until step 1 of the plan.

## Problem
Jordan and Jarvis judge a design from its file, and the file does not say why its solution is right, which goal it serves, or what other work it touches. Of the 27 newest designs of 10 projects on 12-23, 10 quote none of his words, and none draws the system before and after.

What a file does say about other work, it says in ids of the Board. 200 of the 231 designs in 12 projects hold them. Dent's design for its tests names 21 threads and links none of the two designs beside it that fix the same failures. Somebody who has only the repository can not follow one of them.

### Why
A design is right only for somebody: a User, what they can do, and the goal that serves. So the file starts from its reason and is tied to each of those by name, and whoever opens it sees at once whether the work should exist and where it fits.

### Goal
None. This serves how all work is designed, and Jordan set no goal for that.

### User
Jordan, who approves each major change, and Jarvis, who reviews each design before him. Both open several designs a day. Every builder opens one per task.

### Request
> We want structured design.md files that actually cover the problem, argumentation, request,e verything.
> <cite>Jordan, 12-23</cite>

Each part has its section. What he called argumentation is `## Why`, by his newer words below.

> How the fuck would you review the fucking past versions? And holistic API? Are the FULL fucking instructions congruent??
> <cite>Jordan, 12-23</cite>

`## Revisions` says what each version changed and what he refused in it. A design that changes a call lists every call of the product. The review asks for nothing the file does not hold.

> Give me a coherent fucking proposal that tracks from first fucking principles and has a system fucking precedent.
> <cite>Jordan, 12-23</cite>

One Precedent covers the file and its review.

> I don’t want a fucking ARGUMENT section. There are no fucking ARGUMENTS. We need a fucking WHY a big fucking idea.
> <cite>Jordan, 12-24</cite>

`## Why` opens the file with the big idea. No section argues, and none lists the solutions that lost.

> And this file needs to be connected to the fucking user, capabilities, related work, goal, and so on.
> <cite>Jordan, 12-24</cite>

`## Goal`, `## User`, and `## Related work` are sections, and each system's section links its `Capabilities.md`, `Precedent.md`, and `Module.md`.

> And without fucking tool IDs that are external for the fucking repository.
> <cite>Jordan, 12-24</cite>

The file names designs, Decisions, and Capabilities by their files, and a check refuses the id of a Board thread, a session, or an agent.

## packages/claude
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ - A person can judge a design from its file alone.
+ - A person can go from a design to the work and the Capabilities it touches.
```
### Precedent
Google's design doc, whole, in place of Shape Up's pitch: context, goals, the design and why it is the best one for them, and the system around it, reviewed on the document. /shaping, which runs before it, keeps Shape Up. Two deviations. Each system has its own section with its changes as diffs, because agents build from the file. It has no list of alternatives, by Jordan's word, and a refused one that matters later is a Decision, as today.
### API changes
The template. A line with no mark stands today.
```diff title="packages/claude/rules/design-quality.md"
  # <Design name>
+ ## Why
+ <the big idea: the one reason this solution is the right one, in a few sentences. Everything below follows from it>
+ ## Goal
+ <the Architect's goal it serves, in his words, and what it brings nearer, or none>
+ ## User
+ <who gets it, what they are doing at that moment, and how often>
+ ## Request
+ <every post of the Architect it comes from, whole, as quotes with his name and the day. Under each sentence: the part of this design that does it>
  ## Problem
- <who needs it, how often, until when, what the business loses, what the system does today, and the Source>
+ <what stops the User today, and what the business loses by it>
  ### Cause   <- only in a design that fixes a bug
- ## Architecture   <- it stood after the UX changes
+ ## Architecture
+ ### Today
+ <the system the work touches, drawn. When a call changes: every call of the product, by system>
+ ### Once it ships
+ <the same drawing and list, with the changes marked, then what the section holds today>
  ## <Module>   <- as today, each part titled with the file it changes
+ ## Related work
+ <each design it builds on, replaces, or shares a system with, and each Decision it rests on, linked, with how they connect. Another project's: the project and the design's name>
  ## Overlaps
  ## UX changes
+ ## Plan
+ <each task in its order, and what the User has once it is pushed>
  ## Verification
  ## Done when
  ## Revisions
- <what each one changed>
+ <what each one changed, and what was refused in the one before>
```
One rule joins the file: "Name everything by what stands in the repository. The thread links the design, and its commit names the thread, so the design holds no id of a Board thread, a session, or an agent."

/write-design's line on the Source points at `## Request`, and work it leaves to another thread is named by its design, or in words when it has none.
### Depends on
/shaping, which ends in the shape the file describes

## packages/rulebook
### Capabilities
none
### Precedent
ESLint, as today
### API changes
`require-design-sections` asks for the sections above in their order, and refuses an id of a Board thread, a session, or an agent in them. A design accepted in today's shape still passes.
### Depends on
rulebook, as today

## parkerlabs, /review-design
### Capabilities
none. Its Users get the same four comparisons.
### Precedent
Google's review of a design doc, as today
### API changes
```diff title=".claude/skills/review-design/SKILL.md"
- Judge from the design.md, its thread, and Jordan's words.
+ Judge from the design.md, its older versions, its thread, and Jordan's words.
- Judge only the newest revision's Capabilities and product.
+ Give the verdict on the newest revision. One that brings back what Jordan refused, or drops what an older one held without saying so, goes back.
```
A design whose `## Why` does not follow from its User's need goes back by the second comparison.
### Depends on
The design file

## Overlaps
- How a Proposal reads is /present's.

## UX changes
none

## Architecture
### Today
```text
design.md ── Board ids ──> threads ──> the goal, the User, the related work
    └── its own sections: Problem, each system, UX changes, Architecture, Done when
```
### Once it ships
```text
design.md
  ├── Why, Goal, User, Request, Problem     in words, in the file
  ├── each system ──> its Capabilities.md, Precedent.md, Module.md
  ├── Related work ──> the designs and Decisions it touches
  └── Architecture today and after, Plan
the Board thread ──> design.md
the commit ──> the Board thread
```
The thread links the file, and never the other way. So the file stays whole when the Board changes or goes.

The Decision "A design is one file, and a prototype answers one question" names the sections, so it now reads "a section each for why it is right, the goal, the User, the request, the Problem, the related work, the Capabilities, the API, the UX, the architecture today and after, and the plan". It gets one more sentence: "It names other work by its file, never by an id of a tool outside the repository."

It costs an agent a longer file, and saves the search at every review.

### Related work
- [One design for connected Problems](../connected-problems-one-design/design.md) decides how much one file covers. It stays.
- [A design for a bug shows its cause](../a-design-shows-the-cause-off-and-on/design.md) added `### Cause`. It stays.
- [Decisions stand in the repository](../../architecture/decisions/0005-decisions-stand-in-the-repository.md) is why the file holds no Board id: the repository keeps what lasts, and the Board holds the talk.

### Plan
1. The template, /write-design, Domain.md, and the Decision change in one commit, with the check. From then on a new design is written in this shape.
2. /review-design changes in the same hour. Then the first new design meets its review.
3. Each design that waits for review gets the new sections and loses its ids. An accepted one stays as it is.

## Verification
- `packages/rulebook/tests/module-files.sh`: a design without `## Why`, `## Goal`, `## User`, `## Request`, `## Related work`, `## Plan`, or a part of `## Architecture` is refused, one with a Board id is refused, one with all of them and no id passes, and one accepted in today's shape passes.
- The next three designs that reach review: each links the designs beside it on the same system, and Jarvis's verdict on them asks for nothing the file should have held.

## Done when
- A design that lacks its why, goal, User, request, related work, architecture today and after, or plan is refused when it is written.
- A design that names an id of a tool outside the repository is refused when it is written.
- Jordan can judge a design without opening another file.

## Revisions
4. `## Why` replaces the argument, and the goal, the User, and the related work get sections. Ids of the Board leave the file. Jordan refused revision 3 for its argument section, its missing connections, and its ids.
3. The review joins the file. Jordan refused revision 1 as no Proposal, and the plan before it for lacking first principles and a Precedent.
2. A Capability or UX change that no sentence asks for leaves the design.
1. The first design.
