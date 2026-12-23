# A design is judged from one file that holds both sides of each comparison

## Problem
Jordan approves each major change from a Proposal, and an agent writes the Proposal from its design file. In #th_pmaptl7glysl he had written "We just want to forward the same data, and things work in exactly the same way." The design gave that back as "the same data as today", and said further down that every platform loses a match through its login cookie. Ten revisions later it was accepted, and he found the loss himself. It hits nearly all of the 6,113 visits a month on the two Sites with Meta connected.

Of the 27 newest designs of 10 projects on 12-23, 10 quote none of his words, none has a section that argues its Solution, and none draws the system before and after.

### What was asked
> And amke sure you follow my f*cking instructions about HOW you f*cking review. You shouldn't be diving into repos & reading their code & other f*cking nonsense.
>
> We want structured design.md files that actually cover the problem, argumentation, request,e verything. As I said. If this is shit, propose fixes.
> <cite>Jordan, 12-23, #th_imgbklsb2cdl-4rqlpj</cite>

- His four comparisons of #th_c4hdoanvrip3-4r2cpj stay the whole review, and the code stays closed, because the file holds both sides of each.
- Each part he named gets its section.

> How the fuck would you review the fucking past versions? And holistic API? Are the FULL fucking instructions congruent??
> <cite>Jordan, 12-23, #th_imgbklsb2cdl-4w0epj</cite>

- Past versions: the file keeps each one, with what he refused in it.
- The whole API: a design that changes a call lists every call of the product.
- Congruent: the review asks for nothing that the file does not hold.

> Give me a coherent fucking proposal that tracks from first fucking principles and has a system fucking precedent.
> <cite>Jordan, 12-23, #th_imgbklsb2cdl-4wyxpj</cite>

- The argument starts from the need, and one Precedent covers the file and its review.

## packages/claude
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ - A person can judge a design from its file alone.
```
### Precedent
Google's design doc, whole, in place of Shape Up's pitch. The author writes one document before any code: the context, the goals, the design and why it meets them best, the alternatives it beat, and the system around it. The review happens on that document. /shaping, which runs before it, keeps Shape Up. Deviation: each Module has its own section with the changes to its files as diffs, because agents build from the file.
### API changes
The template. A line with no mark stands today.
```diff title="packages/claude/rules/design-quality.md"
- A design.md is Shape Up's pitch for one piece of work: the shaped Solution the build runs from.
+ A design.md is Google's design doc for one piece of work: the Solution the build runs from, and both sides
+ of each comparison a reader judges it by. A side too long for it, such as every call of a product, stands
+ in a file of its own beside it. The reader opens nothing else.
```
```diff
- ### Answer the Architect's five questions on every change, at the top of `## Architecture`
- Each answer is checked against the code and the Precedent's own docs.
+ ### Argue from the need to the Solution, and answer the Architect's five questions on the way
+ Start from what the User needs, with today's code set aside. Each step follows from the step before it, or
+ from a fact with its evidence beside it, and the last step is the Solution. Each answer is checked as today.
```
```diff
  # <Design name>
+ ## Request
+ <every post of the Architect the work comes from, whole, as quotes, and what they refused in earlier
+ designs of this system. Under each sentence: the part of this design that does it, or the thread that does.
+ A Capability or UX change that no sentence asks for leaves the design. For a failure somebody hit: who hit
+ it, and the run that shows it>
  ## Problem
- <the thread's Problem line: ..., then what the system does today, and the Source.>
+ <the thread's Problem line: ..., then today's state as measured, with the run that shows it, and how far
+ it is from what was asked>
  ### Cause   <- only in a design that fixes a bug
+ ## Argument
+ <the steps from the need to the Solution, numbered, then each other Solution a reader would ask about, with
+ the fact that rules it out>
+ ## Architecture
+ ### Today
+ <the whole system the work touches, drawn: each part, what it stores, who writes it, and the Decisions it
+ rests on. When a call changes: every call of the product, by system>
+ ### Once it ships
+ <the same drawing and list, changes marked + and -. Then the data and files it adds, moves, or deletes,
+ each Decision it adds or replaces with its whole text, and what it costs in time and load>
  ## <Module>   <- one section per Module, as today
  ## Overlaps
  ## UX changes
- ## Architecture
+ ## Plan
+ <each task in its order: what it changes, and what the User has once it is pushed. The system, front end
+ included, comes first and the UX last>
  ## Verification
  ## Done when
  ## Revisions
- <one line per revision: what it changed>
+ <one line per revision: what it changed, and what was refused in the one before>
```
/write-design names `## Request` for the Source's sentences, and `### Once it ships` for the cost in time.
Domain.md's line on Design names Google's design doc and these sections.
### Depends on
/shaping, which ends in the shape the file argues for

## parkerlabs, /review-design
### Capabilities
none. Its Users get the same four comparisons.
### Precedent
Google's review of a design doc, as today
### API changes
```diff title=".claude/skills/review-design/SKILL.md"
- Judge from the design.md, its thread, and Jordan's words. What the design leaves out is a gap, and its owner
- writes it in.
- Never: opening its repository, code, history, or logs, or finding out yourself what the design should say.
+ Judge from the design.md, its older versions, its thread, and Jordan's words. The file holds both sides of
+ each comparison. A side it lacks is a gap, and its owner writes it in.
+ Never: opening its project, code, or logs, or finding out yourself what the design should say.
```
```diff
- Judge only the newest revision's Capabilities and product.
+ Give the verdict on the newest revision. One that brings back what Jordan refused, or drops what an older one
+ held without saying so, goes back.
```
api.md compares the calls of the whole product, per system, in place of those the design changes.
### Depends on
The design file

## packages/rulebook
### Capabilities
none
### Precedent
ESLint, as today
### API changes
`require-design-sections` asks for the sections above in their order. A design in today's shape still passes when it was accepted before the change.
### Depends on
rulebook, as today

## Overlaps
- How a Proposal reads is /present's.

## UX changes
none

## Architecture
### The argument
1. Jordan needs the right thing built the first time. So someone compares the Solution, before it is built, with what he asked for, with what the need leads to, with the system it copies, and with the system it goes into.
2. A comparison needs both of its sides in front of the reader.
3. The agent that owns the project knows both sides. A reviewer and Jordan do not.
4. So that agent writes both sides into one file, and everyone else judges from it. A reviewer who looks the missing side up judges their own research, and Jordan still does not see it.
5. What he refused before is part of what he asked for, so it stands in the file. The calls the product already has are part of the system the work goes into, so they stand there too.
6. A file that lacks a side can not be judged, so it is not finished.

Two systems meet here today, and that is the cause. The review copies Google's, where a reviewer judges the document. The file copies Shape Up's pitch, which holds the problem and the solution. So the review asks for two sides, and the file has one.

Ruled out: the reviewer reads the project's own files beside the design, as proposed in #th_imgbklsb2cdl-4w58pj. Jordan would still get a Proposal from a file without them, and every reviewer would search again.

### Once it ships
design.md holds both sides, and Jarvis compares them there. It costs an agent a longer file, and saves the search at every review.

The Decision "A design is one file, and a prototype answers one question" names the sections, so it now reads "a section each for the request, the Problem, the argument, the architecture today and once it ships, the Capabilities, the API, the UX, and the plan".

### The plan
1. The template, /write-design, Domain.md, and the Decision change in one commit, and the check on design files asks for the new sections in the same push.
2. /review-design changes in the same hour, so the file and its review fit from the first design on.
3. Each design that waits for review gets the missing sections. An accepted one stays as it is.

## Verification
- `packages/rulebook/tests/module-files.sh`: a design without `## Request`, `## Argument`, `## Plan`, or a part of `## Architecture` is refused, one with all of them passes, and one accepted in today's shape passes.
- The next three designs that reach review each hold both sides, and Jarvis's verdict on them names no project file.

## Done when
- A design that lacks its request, its argument, the system today and once it ships, or its plan is refused when it is written.
- Jordan can judge a design without opening another file.
- No line of /review-design asks for something the design file does not hold.

## Revisions
3. The review joins the file, because one Precedent covers both. Jordan refused revision 1 as no Proposal, and #th_imgbklsb2cdl-4w58pj for lacking first principles and a Precedent.
2. A Capability or UX change that no sentence asks for leaves the design.
1. The first design.
