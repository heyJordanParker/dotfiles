---
paths:
  - "**/docs/designs/*/design.md"
---

A design.md is Google's design doc for one piece of work. Jarvis judges the change from this one
file, and the Builder builds from it, so it is written for them, in exact technical terms. The
Architect never reads it: /present turns the accepted design into his Proposal. It says what the
User gets first, then how it works. Each system has its own section, because agents build from the
file, and only `## Ways` holds the solutions that lost. For an Architectural Goal, the developer
working on the codebase is the User.

### Solve every open Problem before writing the design
Research it and find its Solution. Then check the design against the thread: every failure somebody hit is gone, every Capability it asks for is there, and the five questions below hold. When those three are true, the design is finished. A design under review lives on the branch `designs/<thread id>`, as /write-design says, and is committed here with the Builder's work once it is accepted.

### Answer the Architect's five questions on every change, under the drawing in `## Architecture`
Each answer is checked against the code and the Precedent's own docs. An answer that finds a hack changes the design before the design goes to review.
1. Does the Architecture copy one system Precedent, or is a part of it bespoke or taken from a second system?
2. Does each changed Module's Precedent still hold for the whole system once this ships?
3. With today's code set aside, what does the work need from first principles: which facts, each stored once, and what is worked out from them?
4. Does today's Architecture support that, or does this work around it? Change the Architecture where it does not.
5. Does each action a caller wants have one simple call, with how it is done decided inside? Join calls that differ only in how or when they work, and split one that does several actions. Give all calls of one API one consistent shape.
Example: a web app that folds replies while the Board keeps one read mark per thread works around the Board, so the Board's read record changes first.

### Keep the design to its one Problem
Before a part goes in that the Architect never asked for, ask whether it belongs in this work at all. A part another open thread holds, or a case no User has hit, stays out. So does a second Problem that can ship without the first, also when one message of his named both, or when this design needs it first. That one gets its own thread, and this thread waits on it.
Example: a button that clears a list, a mark on the row opened last, and the order of the rows are three designs.

### Design the work whole, because the Builder builds it whole
The design says what stands once it ships. How the Builder orders and commits the work is the Builder's.
Never: a step, a phase, a first version, or an order of the build.

IF the work is more than one build can hold:
### Cut it into slices under `## Architecture`, as /write-design says
Each slice is a version we can release.

### Give each UX change a gain for its User
A change whose only reason is what a tool can't do stays out until a run shows that the UX the User has can't be kept with that tool.
Example: a tool sends a notice only for a new message. The page the User reads still stays in one place, updated there, and a new message tells them of it.

### Write the design in this shape
Each part has its content or `none`. Every list and drawing runs top to bottom, one item a line.
Template:
  # <what the User can do once it ships, in the words of the request>

  ## Request
  <every post of the Architect it comes from, as whole quotes with the day. Under each sentence: the exact meaning of each technical term in it and in each page it links, what our projects already have of that, and the part of this design that does it. A part that does something else goes, whatever its reason>

  ## Related requests
  <what he asked elsewhere about the same systems, quoted>

  ## Problem
  <what the User wants to do, what stops them, how often, one case that happened, and what it costs>

  ## Why
  <why solving it is useful: what its User can do better. How it works stands under Architecture only>

  ## Goal
  <the Architect's goal it serves, in his words, or none>

  ## Current state
  <what the User does and gets before this ships>

  ## Root cause
  <the thread's Cause, whole, as /root-cause-analysis writes it, with each thread named by its title>

  ## Solution
  <what ends the Problem, in a few sentences, in the words of the request>

  ## Ways
  <the fit check of shaping.md: a table with a row for each thing he wants, in his words, and for each Capability Users have there today, and a column for each way, `CURRENT` among them, with yes or no. Under it, the run that shows each no>

  ## User's perspective
  <what the change means for them: what they can do that they could not, what they no longer have to do, what stays, and what they give up, which is never something they typed or made. Steps to follow stand under UX>

  ## UX
  <the case from the Problem again, step by step: what the User is in the middle of, what they do, what they see, and what they use each thing they see for. A thing with no use to them there goes>
  <each UX change against what the User has today, also a side effect, and whether the Architect asked for it, approved it, or neither>
  <each control: the app it is copied from, its place, icon, and words there, and the screens it shows on, which are all of that app's unless the Architect said otherwise>
  <each control that goes or moves: how the User does the same thing after it, with every choice, which one is on, and how to switch>
  <then the diff of each UX.md the work changes, or none>

  ## Architecture
  <drawn first, before and after: every part, what it does, the data only it writes, and what it asks of which other part, the changes marked>
  <the fault in today's Architecture, the rule that places each boundary, and why each system stands apart from its neighbor>
  <each check that will refuse an Agent something: who, what, and the case someone hit. One with no such case goes>
  <then how the Modules fit together: the answers to the five questions; the data and files the work adds, moves, or deletes; each Decision it adds or replaces, with its whole text>
  ### Breadboard
  <the affordance tables /write-design fills in, or none>
  ### Slices   <- only for work more than one build can hold
  <each slice, what it adds, and what its User sees and tries>

  ## <Module>, `<its folder>`   <- one section per Module the work changes. A Module of another project is named by that project's folder
  ### Capabilities
  <every line of its Capabilities.md, with the changes as a diff>
  ### Precedent
  <the one established system it copies whole, from its Precedent.md, and each deviation>
  ### API
  <every call its Users can make once the work ships, one a line, as the whole Public API list of its Module.md with the changes as a diff>
  ### Depends on
  <each Module it uses once the work ships>

  ## Related work
  Decisions: <each one in `docs/architecture/decisions/` about a system this work touches, linked by its file, with what it settles here, or none>
  Designs: <each design it builds on, replaces, or shares a system with, linked by its file, with how they connect, or none>
  Other projects: <each part another project builds, with what it delivers, or none>

  ## Overlaps
  <each Capability, fact, or decision two Modules claim, another project's Module included, and the one that owns it now, or none>

  ## Verification
  <one check at the core of each system the design changes, with its command and expected result. For a changed Prompt, the situations it is rerun on with /improve-instructions, and what each shows when it holds>

  ## Done when
  <each outcome the User gets, with the command that shows it before the release>

  ## Revisions
  <one line per revision, the newest first: what it changed, and what was refused in the one before>

### Name everything by what stands in the repository
The thread links the design, so the design holds no id of a Board thread, a session, or an agent. Name other work by its file, and a person or an agent by name.

### Keep code to snippets
A code block holds ten lines or fewer.
Never: full implementations or line-by-line instructions.
