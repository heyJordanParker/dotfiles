# A design file shows the User's problem, why solving it is useful, and every Capability and call

This file keeps today's shape, because the check refuses the new one until step 1 of the plan.

## Problem
Jordan opens a design to decide whether a change is right for his Users, several times a day. He finds how the change works. He does not find what the User was trying to do, what stopped them, or why solving it is useful, so he sends the Proposal back and asks. This Proposal went back five times.

What a file does say about other work, it says in ids of the Board. 200 of the 231 designs in 12 projects hold them, and somebody who has only the repository can not follow one.

The rule already asks for every Capability and every call of a changed system. Dent's design for its tests lists only the two lines of each that change, under a heading that reads `### API changes`, and Jarvis accepted it. Nothing compares the list with the system.

### Why
Jordan decides from one file, in one reading. A wrong change is refused before anyone builds it, and a right one starts the same day.

### Goal
None. This serves how all work is designed, and Jordan set no goal for that.

### Solution
Today he reads the file, asks what it is for, and waits for an answer. Once it ships he reads the User's problem, why solving it is useful, what the User does then, and the whole list of what each system can do, and answers.

### Request
> We want structured design.md files that actually cover the problem, argumentation, request,e verything.
> <cite>Jordan, 12-23</cite>

Each has its section. What he called argumentation is `## Why`, by his newer words below.

> How the fuck would you review the fucking past versions? And holistic API? Are the FULL fucking instructions congruent??
> <cite>Jordan, 12-23</cite>

`## Revisions` says what each version changed and what he refused in it. `### API` lists every call.

> I don’t want a fucking ARGUMENT section. There are no fucking ARGUMENTS. We need a fucking WHY a big fucking idea.
>
> And this file needs to be connected to the fucking user, capabilities, related work, goal, and so on.
>
> And without fucking tool IDs that are external for the fucking repository.
> <cite>Jordan, 12-24</cite>

No section argues. `## Goal` and `## Related work` are sections, the User stands in the Problem and the Solution, and each system holds its Capabilities. A check refuses the id of a Board thread, a session, or an agent.

> do we list full f*cking APIs? as I had in my /present command?
>
> where the f*ck are capabilities in this f*cking file?
> <cite>Jordan, 12-24</cite>

`### API changes` is named `### API`, and the check compares both lists with the files of the system.

> What I f*cking SAID I wanted was the USER PERSPECTIVE & HOW DOES THIS SOLVE A USER UFCKING PROBLEM.
>
> Also we need an actual PROBLEM definition in those.
> <cite>Jordan, 12-24</cite>

The `## User` section of revision 4 is gone. `## Problem` is told from the User's side, and `## Solution` says what they do and get today and then.

> We want a WHY. WHY is this useful. Not a f*cking description of what happens. Now HOW it motherfucking works. WHY is it useful.
> <cite>Jordan, 12-24</cite>

`## Why` holds what the User and the business gain, and nothing on how it works.

> LANGUAGE SHOULD bE F*CKING SPECIFIC. NOT FUCKIGN ABSTRACT, VAGUE, UNCLEAR, OR USING MADE UP COINED FUKCING TERMINOLOGY.
>
> And how the F*CK does my f*cking request for fast & parallel tests become "at once on it's own checkout"
> <cite>Jordan, 12-24</cite>

The title, the Problem, the Why, and the Solution keep the words of the request. How it works stands under `## Architecture`.

## packages/claude
### Capabilities
Its whole list stays, and gains:
```diff title="packages/agents/Capabilities.md"
+ - A person can judge a design from its file alone.
+ - A person can go from a design to the work and the Capabilities it touches.
```
### Precedent
Google's design doc, whole, in place of Shape Up's pitch: context, goals, the design, and the system around it, reviewed on the document. /shaping, which runs before it, keeps Shape Up. Two deviations. Each system has its own section, because agents build from the file. It has no list of alternatives, by Jordan's word, and a refused one that matters later is a Decision, as today.
### API changes
The whole template. A line with no mark stands today.
```diff title="packages/claude/rules/design-quality.md"
- # <Design name>
+ # <what the User can do once it ships, in the words of the request>
+ ## Request
+ <every post of the Architect it comes from, whole, as quotes with his name and the day. Under each sentence: the part of this design that does it>
  ## Problem
- <who needs it, how often, until when, what the business loses, what the system does today, and the Source>
+ <from the User's side: what they want to do, what stops them, how often, one case that happened, and what it costs them and the business>
  ### Cause   <- only in a design that fixes a bug
+ ## Why
+ <why solving it is useful: what the User gains, and what the business gains>
+ ## Goal
+ <the Architect's goal it serves, in his words, or none>
+ ## Solution
+ <what the User does and gets today, and what they do and get once it ships>
  ## Architecture   <- it stood after the UX changes
+ ### Today
+ <the system, drawn>
+ ### Once it ships
+ <the same drawing with the changes marked, then what the section holds today>
  ## <Module>
  ### Capabilities   <- every line of its Capabilities.md, the changes marked
  ### Precedent
- ### API changes
+ ### API   <- every call its Users can make, the changes marked
  ### Depends on
+ ## Related work
+ <each design and Decision it builds on, replaces, or shares a system with, linked, with how they connect>
  ## Overlaps
  ## UX changes
+ ## Plan
+ <each task in its order, and what the User has after it>
  ## Verification
  ## Done when
  ## Revisions
+ <what each one changed, and what was refused in the one before>
```
Two rules join the file:
- "Say what the User gets in the title, the Problem, the Why, and the Solution, in the words of the request. How it works stands under `## Architecture`."
- "Name everything by what stands in the repository. The thread links the design, so the design holds no id of a Board thread, a session, or an agent."
### Depends on
/shaping, which ends in the shape the file describes

## packages/rulebook
### Capabilities
none
### Precedent
ESLint, as today
### API changes
`require-design-sections` asks for the sections above in their order. It refuses an id of a Board thread, a session, or an agent in them. It refuses a `### Capabilities` or `### API` that lacks a line of the Module's `Capabilities.md` or of the Public API in its `Module.md`. A design accepted in today's shape still passes.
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
A `## Why` that says how the change works goes back by the first comparison.
### Depends on
The design file

## Overlaps
- How a Proposal reads is /present's.

## UX changes
none

## Architecture
```text
today
  design.md ── Board ids ──> threads ──> the goal and the related work
      └── Problem, each system with the lines that change, Architecture

once it ships
  design.md
    ├── Request, Problem, Why, Goal, Solution     what the User gets
    ├── Architecture, each system, UX changes     how it works, with whole lists
    └── Related work, Plan                        what it connects to, and the order
  the Board thread ──> design.md
```
The Decision "A design is one file, and a prototype answers one question" names the sections, so it now names these. It gets one more sentence: "It names other work by its file, never by an id of a tool outside the repository."

### Related work
- [One design for connected Problems](../connected-problems-one-design/design.md) decides how much one file covers. It stays.
- [A design for a bug shows its cause](../a-design-shows-the-cause-off-and-on/design.md) added `### Cause`. It stays.

### Plan
1. The template, /write-design, Domain.md, and the Decision change in one commit, with the check.
2. /review-design changes in the same hour.
3. Each design that waits for review gets the new sections. An accepted one stays as it is.

## Verification
- `packages/rulebook/tests/module-files.sh`: a design without one of the new sections, with a Board id, or without one line of the system's Capabilities or calls is refused. A whole one passes, and so does one accepted in today's shape.
- The next three designs that reach Jordan: he asks for nothing the file should have held.

## Done when
- A design that lacks a section, a Capability, or a call, or holds an id of a tool outside the repository, is refused when it is written.
- Jordan can judge a design without opening another file.

## Revisions
5. The Problem and the Solution are told from the User's side, the Why says what is gained, and every Capability and call is listed. Jordan refused revision 4 for a Why that said how it works, a `## User` section that said nothing, missing Capabilities and calls, and vague words.
4. `## Why` replaced the argument, and ids of the Board left the file. Jordan refused revision 3 for its argument section, its missing connections, and its ids.
3. The review joined the file. Jordan refused revision 1 as no Proposal, and the plan before it for lacking first principles and a Precedent.
2. A Capability or UX change that no sentence asks for left the design.
1. The first design.
