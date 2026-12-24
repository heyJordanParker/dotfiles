# A design file shows the User's problem, why solving it is useful, and every Capability and call

This file keeps today's shape, because the check refuses the new one until step 1 of the plan.

## Problem
Jordan opens a design to decide whether a change is right for his Users, several times a day. He finds how the change works, and not what the User was trying to do, what stopped them, or why solving it is useful, so he sends the Proposal back.

What a file does say about other work, it says in ids of the Board. 200 of the 231 designs in 12 projects hold them, and somebody who has only the repository can not follow one.

The rule already asks for every Capability and every call of a changed system. Dent's design for its tests lists only the two lines of each that change, under a heading that reads `### API changes`, and Jarvis accepted it. Nothing compares the list with the system.

### Why
Jordan decides from one file, in one reading. A wrong change is refused before anyone builds it.

### Request
> We want structured design.md files that actually cover the problem, argumentation, request,e verything.
> <cite>Jordan, 12-23</cite>

Each has its section. What he called argumentation is `## Why`, by his newer words below.

> How the fuck would you review the fucking past versions? And holistic API?
> <cite>Jordan, 12-23</cite>

`## Revisions` says what each version changed and what he refused in it. `### API` lists every call.

> I don’t want a fucking ARGUMENT section. There are no fucking ARGUMENTS. We need a fucking WHY a big fucking idea.
>
> And this file needs to be connected to the fucking user, capabilities, related work, goal, and so on.
>
> And without fucking tool IDs that are external for the fucking repository.
> <cite>Jordan, 12-24</cite>

No section argues. Each connection has its section. A check refuses the id of a Board thread, a session, or an agent.

> do we list full f*cking APIs? as I had in my /present command?
>
> where the f*ck are capabilities in this f*cking file?
> <cite>Jordan, 12-24</cite>

`### API changes` is named `### API`, and the check compares both lists with the files of the system.

> We want a WHY. WHY is this useful. Not a f*cking description of what happens.
>
> LANGUAGE SHOULD bE F*CKING SPECIFIC.
> <cite>Jordan, 12-24</cite>

`## Why` holds what its User can do better. How it works stands under `## Architecture` only, and the parts above it keep the words of the request.

> I don't want all caps titles. I hate all caps. Capitalize them normally.
>
> Also we want to add Related Requests too – those can be very handy & a step for @jarvis to fill
>
> the SOLUTION is THEN
>
> there should be another section for the before state
>
> also we still lack a section from the user's perspective
> <cite>Jordan, 12-24</cite>

`## Related requests`, `## Current state`, and `## User's perspective` are sections of their own.

> this is the UX section that you slapped "user perspective on"; it's fine as a UX section
>
> we need a section that describes the change from the user perspective. Not a fcuking tutorial for the user
>
> no f*cking horizontal stacking.
> <cite>Jordan, 12-24</cite>

`## User's perspective` says what the change means for the User. The steps stand under `## UX`. Every list and drawing holds one item a line.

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
+ <every post of the Architect it comes from, as whole quotes with the day. Under each sentence: the part of this design that does it>
+ ## Related requests
+ <what he asked elsewhere about the same systems, quoted. Jarvis fills it>
  ## Problem
- <who needs it, how often, until when, what the business loses, what the system does today, and the Source>
+ <what the User wants to do, what stops them, how often, one case that happened, and what it costs>
  ### Cause   <- only in a design that fixes a bug
+ ## Why
+ <why solving it is useful: what its User can do better>
+ ## Goal
+ <the Architect's goal it serves, in his words, or none>
+ ## Current state
+ <what the User does and gets before this ships>
+ ## Solution
+ <what ends the problem, in a few sentences>
+ ## User's perspective
+ <what the change means for them: what they can do that they could not, what they no longer have to do, what stays, and what they give up>
  ## Architecture   <- it stood after the UX changes
+ <drawn first: every part, what it does, what it keeps, and what it asks of which other part, the changes marked. Then what the section holds today>
  ## <Module>
  ### Capabilities   <- every line of its Capabilities.md, the changes marked
  ### Precedent
- ### API changes
+ ### API   <- every call its Users can make, one a line, the changes marked
  ### Depends on
+ ## Related work
+ <each design and Decision it builds on, replaces, or shares a system with, linked, with how they connect>
  ## Overlaps
- ## UX changes
+ ## UX
+ <the case from the Problem again, step by step: what the User does, and what they see. Then what the section holds today>
+ ## Plan
+ <each task in its order, and what the User has after it>
  ## Verification
  ## Done when
  ## Revisions
+ <what each one changed, and what was refused in the one before>
```
One rule joins the file: "Name everything by what stands in the repository. The thread links the design, so the design holds no id of a Board thread, a session, or an agent." /write-design draws with /show-me, whose drawings run top to bottom, one item a line.

/write-design asks Jarvis for `## Related requests` before the design is written, when it will go to his review. In every other design its Orchestrator fills the section with /catch-up.
### Depends on
/shaping, which ends in the shape the file describes

## packages/rulebook
### Capabilities
none
### Precedent
ESLint, as today
### API changes
`require-design-sections` asks for the sections above in their order. It refuses an id of a Board thread, a session, or an agent in them, and a `### Capabilities` or `### API` that lacks a line of the Module's own files. A design accepted in today's shape still passes.
### Depends on
rulebook, as today

## parkerlabs, /review-design
### Capabilities
none
### Precedent
Google's review of a design doc, as today
### API changes
A first step joins it: "Fill `## Related requests` with everything Jordan asked, in any project, about the systems the design touches." The review also reads the older versions, and returns one that brings back what he refused.
### Depends on
The design file

## Overlaps
none

## UX changes
none

## Architecture
```mermaid
flowchart TB
  posts["Jordan's posts"] -->|"Jarvis fills Related requests"| design["design.md"]
  design -->|"compared with the Module's own files"| check["the check"]
  check -->|"whole"| review["Jarvis's review"]
  review -->|"accepted"| jordan["Jordan"]
```
The Decision "A design is one file, and a prototype answers one question" names the sections, so it now names these.

### Plan
1. The template, /write-design, and the Decision change in one commit, with the check.
2. /review-design changes in the same hour.
3. Each design that waits for review gets the new sections. An accepted one stays as it is.

## Verification
- `packages/rulebook/tests/module-files.sh`: a design without one of the new sections, with a Board id, or without one line of the system's Capabilities or calls is refused. A whole one passes, and so does one accepted in today's shape.
- The next three designs that reach Jordan: he asks for nothing the file should have held.

## Done when
- A design that lacks a section, a Capability, or a call, or holds an id of a tool outside the repository, is refused when it is written.
- Jordan can judge a design without opening another file.

## Revisions
7. The User's perspective says what changes for the User, and the steps moved to UX. Jordan refused revision 6 for a tutorial under that name, and for calls that stood beside each other.
6. Related requests, the current state, and the User's perspective are sections, and the Architecture draws every part. Jordan refused revision 5 for a Why about the business instead of the User, a Solution that mixed before and after, and an example that showed no architecture.
5. The Why said what is gained, and every Capability and call was listed. Jordan refused revision 4 for a Why that said how it works, and vague words.
4. `## Why` replaced the argument, and ids of the Board left the file. Jordan refused revision 3 for its argument section and its ids.
3. The review joined the file. Jordan refused revision 1 as no Proposal.
