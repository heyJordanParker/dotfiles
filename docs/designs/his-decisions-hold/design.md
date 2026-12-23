# What Jordan decides holds in every project

## Problem
Jordan decides something once, and a later agent decides it again, builds something else, or keeps what he refused. He then spends hours correcting it (#th_zd7qmisi7owe).

> YOur processes are shit & your'e failing to keep MY f\*cking decisions applied to the various projects. ... This needs a f\*cking UNIVERSAL fix
> <cite>Jordan, 12-23, #th_o4pu3xaet72t-4eehpj</cite>

> we had ARDs copied by matt pockock in the original architecture. what the f\*ck happened to those?
> <cite>Jordan, 12-23, #th_6d2qg3adyoy7-4heqpj</cite>

- **His request got replaced.** He asked for UI that agents code. cmod asked him to take a Board reply instead, and gave no reason.
- **His no did not reach what ran.** The printed posts stayed in his terminals for a day after it.
- **His yes did not start the work.** Artifacts stood 17th of 20 in a list cmod wrote by hand.
- **His question changed the work.** He asked why something was added, and the answer deleted it.

Cause: we copied half of Matt Pocock's decision records. His set has one Skill that writes them, and six more that touch the code and tell the agent to respect them: /triage, /to-spec, /to-tickets, /tdd, /diagnosing-bugs, and /improve-codebase-architecture. In June we took the writer. No shared step has told an agent to read the records before it designs, and /precedent looked there only for a Precedent, for nine days.

The writer then went too:
- **July:** the list of what deserves a record was cut.
- **November:** a record waits until Jordan accepts a Solution. Most Solutions are now the orchestrators' own, so most are recorded nowhere.
- **December:** /precedent stopped writing records. Only /domain-design is left, and no step names it.

The projects show it. Dent, constructor, anyhost, and rulebook point at their records in their own CLAUDE.md. The last three added 18 in December. cmod wrote 33 designs in December, and it has no record at all.

What a User can do and see has the same gap. Capabilities.md and UX.md are read at every step, and are written from the product, so they agree with whatever an agent built.

## packages/claude
### Capabilities
none
### Precedent
Matt Pocock's skills, in `mattpocock-skills`: a decision is written down as it is made, every Skill that touches the code reads the records first, and work that goes against one says so. Deviation: what a User can do and see stands in Capabilities.md and UX.md, where he keeps it in the spec issue, because every agent here already loads both.
### API changes
The Pipeline in CLAUDE.md, which every agent loads, holds the three homes and their shape:
```diff title="CLAUDE.md"
+ What was decided stands in the repository, and work reads it first and builds within it. A decision of the Architect is written there in the turn he makes it, before the work starts:
+ - How the project is built: `docs/architecture/decisions/000N-<the-decision>.md`, one to three sentences on the situation, the choice, what it rejected, and why ...
+ - What a User can do: a line of `Capabilities.md` that ends in `(#<his thread>, not built: #<the thread that builds it>)`, or `to remove` ... when he refuses it.
+ - What a User sees: a section of `UX.md`, marked the same way on its heading.
```
It stands there because agents rarely open a Skill that another one names: of 19 sessions with /write-design open, one opened /precedent.
```diff title="rules/communication.md"
- ### Send the whole presentation again, updated
+ ### Reply with what is true now, and leave the work as it stood before his post
```
collaboration.md has an agent answer his questions before it works.
### Depends on
packages/agents

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can ask for something once, and get that.
+ A person can refuse something, and have it taken out of every product that has it.
+ A person can ask a question or correct an agent, and get only the answer or the corrected part.
+ A person can decide how a project is built once, and have every later design build within it.
+ An agent can work from only its project's part of a request.
```
### Precedent
the same
### API changes
```diff title="skills/write-design/SKILL.md"
+ ### Read the project's Decisions, and build within them
+ A design that goes against one says so in its first lines, and replaces it. One that rests on the Architect's words changes only by his words.
+ ### Write each choice that is hard to reverse, not obvious from the code, and a real trade-off as a Decision
+ ### Write the design's lines and Decisions into the project before the build starts
```
```diff title="skills/triage/SKILL.md"
+ IF the Architect asks for, approves, or refuses something:
+ ### Write it into its home in this turn
+ IF the work needs more than one project:
+ ### File one request for each thing the Architect will use, in the project he uses it in, and one ask for each part behind it
- ### Replan the whole design in the same turn, before any other work
+ ### Take the whole design back, and hold every build on it
```
```diff title="skills/check-proof/SKILL.md"
+ - something a User can now do or see that no line of his names, or a line the work added with no thread of his
+ - a sentence of the thread's Source that no line and no other thread holds, and the work does not do
```
```diff title="skills/board/SKILL.md"
+ Never: an option that gives him less than he asked for with no fact that rules his out
+ His answer approves only what the question showed him
```
/domain-design keeps the project's language only. A line in /capabilities, /ux, /build, /catch-up, /remember, the Principle on owning the outcome, and the orchestrator role changes to agree. Every changed line stands in [changes.diff](changes.diff), and that text is what gets pushed.
### Depends on
packages/claude

## Overlaps
- **A Module's Precedent** stands in its `Precedent.md`, never in a record. constructor keeps its Precedents in records today, and its orchestrator moves them.
- **communication.md** is also rewritten in #th_zrbnptbna4dr. This design owns the section on questions and corrections, and that one takes it over as it stands here.
- Jarvis owns /review-design, and judges a design against the records there. The project manager owns /kanban-meeting.

## UX changes
- An answer from an agent comes before its work, and says what is true now, what he decided, and what is open. When he asks how, it says the change itself, and whether its design is accepted.
- When he corrects a Proposal and its design has to change, he first sees one line with no tag that names the part.

## Architecture
1. One Precedent, Matt Pocock's skills. Linear stays the Precedent of /board and /triage, where the talk and the order live.
2. Both hold once this ships.
3. From first principles, a decision is one fact with one home that is written once and read by each step.
4. The homes exist in every project. The steps that fill and read them are what is missing.
5. No call changes.

The Decision this adds to dotfiles:
> **Decisions stand in the repository, and the Board holds the talk.** Agents read a decision out of a thread, each its own way, and Jordan's were lost between projects. Chosen: Matt Pocock's records for how a project is built, and Capabilities.md and UX.md for what it does and shows, written in the turn of the decision. Rejected: a new file for decisions, a second review, and a script that reads his words, which he refused.

It adds one short commit to a decision, and no step to the Pipeline.

**The first day:** lines that exist stay as they are, and Users keep each one. Each orchestrator writes his open decisions into their homes, marked. PHP# keeps its records in a folder of its own, and its CLAUDE.md will name it.

## Verification
The case, read against the new text:

| What happened | What the text says now |
| --- | --- |
| cmod offered a Board reply for the UI he asked for | An option that gives him less needs the fact that rules his out |
| Printed posts were accepted on "all good then" | The answer approves only what the question showed, and it never named his terminals |
| His "No", in another project's channel, left the posts running | The search for the thread he refused finds the line in cmod-claude-code, which marks it `to remove` |
| Artifacts stood 17th | His words in its Source rank it above everything an agent found |
| He asked why a thing was added, and it was deleted | The reply says why, and the work stays as it stood |

`rulebook check` finds no new error in any project. The rest shows in the designs and records of the next days.

## Done when
- Jordan approved the one Proposal.
- In each project, his open decisions stand in their homes, marked.
- The next five designs each name the Decisions they build within, or add one.
- His next refusal is marked `to remove` in every project that has the thing, in the turn he writes it.
- His next question gets its answer, with the reason he asked for, before any work on it starts.

## Revisions
1. The first design. It takes in the drafts of #th_yz6yd3q6pbk2, #th_hnh5jc5ohr6t, and #th_47nctfoox424.
2. Done when covers his yes, his question, and his posts on several subjects.
3. An order that changes nothing a User can do keeps its rank through his words in its Source.
4. Each line he decided names his thread, so his refusal finds it in every project.
5. The cause is new: the records had a writer and no reader. Matt Pocock's skills are the one Precedent, in place of a building's contract documents. A refused line is marked and no longer struck, so rulebook changes nothing. Separate work left this design, because #th_47nctfoox424 shipped it.
