# What Jordan decides holds in every project

## Problem
Jordan decides something once, and a later agent decides it again, builds something else, or keeps what he refused. He then spends hours on it (#th_zd7qmisi7owe).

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
- **November:** a record waits until Jordan accepts a Solution. Most are now the orchestrators' own, so nobody records them.
- **December:** /precedent stopped writing records. Only /domain-design is left, and no step names it.

The projects show it. Constructor, anyhost, and rulebook name their records in their own CLAUDE.md, and added 18 in December. cmod wrote 33 designs in December and has no record.

Capabilities.md and UX.md have the other half: every step reads them, and they are written from whatever an agent built.

## packages/claude
### Capabilities
none
### Precedent
Matt Pocock's skills, in `mattpocock-skills`: a decision is written down as it is made, every Skill that touches the code reads the records first, and work that goes against one says so. Deviation: what a User can do and see stands in Capabilities.md and UX.md, where he keeps it in the spec issue, because every agent here already loads both.
### API changes
The Pipeline in CLAUDE.md, which every agent loads, holds the three homes and their shape:
```diff title="CLAUDE.md"
+ What was decided stands in the repository, and work reads it first and builds within it. A decision of the Architect is written there in the turn he makes it, before the work starts, in a commit that names his thread:
+ - How the project is built: `docs/architecture/decisions/000N-<the-decision>.md`, one to three sentences on the situation, the choice, what it rejected, and why ...
+ - What a User can do: a line of `Capabilities.md`. Until the product follows his decision, the line ends in `(not built)`, or in `(to remove)` when he refused it.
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
+ - something a User can now do or see that the accepted design does not name, also when the work wrote a line for it
+ - a sentence of the thread's Source that no line and no other thread holds, and the work does not do
```
```diff title="skills/board/SKILL.md"
+ Never: an option that gives him less than he asked for with no fact that rules his out
+ His answer approves only what the question showed him
```
/domain-design keeps the project's language only. /present answers "how" in the same words as communication.md. A line changes to agree in the other Skills. All of it stands in [changes.diff](changes.diff), and that text gets pushed.
### Depends on
packages/claude

## Overlaps
- **A Module's Precedent** stands in its `Precedent.md`, never in a record. constructor keeps its Precedents in records today, and its orchestrator moves them.
- **communication.md** is also rewritten in #th_zrbnptbna4dr. This design owns the section on questions and corrections, and that one takes it over as it stands here.
- Jarvis owns /review-design, and the project manager /kanban-meeting.

## UX changes
- An answer from an agent comes before its work, and says what is true now, what he decided, and what is open. When he asks how, it says the change itself, or what the agent proposes when no design holds it yet.
- A reply he corrects comes back whole, with that part right. When a Proposal's design has to change, he first gets one line with no tag, and the new Proposal after its review.
- An agent no longer adds a Solution he did not ask for to a reply.

## Architecture
1. One Precedent, Matt Pocock's skills. Linear stays the one of /board and /triage.
2. Both hold once this ships.
3. From first principles, a decision is one fact with one home that is written once and read by each step.
4. The homes exist, without the steps that fill and read them.
5. No call changes.

The Decision this adds to dotfiles:
> **Decisions stand in the repository, and the Board holds the talk.** Agents read a decision out of a thread, each its own way, and Jordan's were lost between projects. Chosen: Matt Pocock's records for how a project is built, and Capabilities.md and UX.md for what it does and shows, written in the turn of the decision. Rejected: a new file for decisions, a second review, and a script that reads his words, which he refused.

A decision holds by what it says. Refusing a thing searches every project's code and lists for its words, because what an agent built unasked often stands in no list. It takes 45 seconds, once per refusal, and an agent opens the matches.

Eight of our repositories are public. A line and a record hold the decision in plain words, never Jordan's quote or a thread. The commit names the thread, as today.

**The first day:** each orchestrator reads Jordan's posts in its channel once, and lists what he already settled, also where the product follows it. He sees each project's list in one post, and a decision counts once he approved it. cmod has no record today, and he told it on 12-21 that no UI step stands between it and the apps that draw. Lines that exist stay as they are. PHP#'s CLAUDE.md will name its own folder of records.

## Verification
The case, read against the new text:

| What happened | What the text says now |
| --- | --- |
| cmod offered a Board reply for the UI he asked for | An option that gives him less needs the fact that rules his out |
| Printed posts were accepted on "all good then" | The answer approves only what the question showed, and it never named his terminals |
| His "No", in another project's channel, left the posts running | On the version of that day, the search for "board post" finds the line in cmod-claude-code, which marks it `(to remove)` |
| He refused progress bars, and no list named them | The search finds them in the code of cmod and cmod-claude-code, and each writes the line and marks it |
| He asked why a thing was added, and it was deleted | The reply says why, and the work stays as it stood |

`rulebook check` finds no new error in any project. The rest shows in the designs and records of the next days.

## Done when
- Jordan approved the one Proposal.
- In each project, what he settled so far and approved stands in its homes, and what is open is marked.
- The next five designs each name the Decisions they build within, or add one.
- His next refusal is marked `(to remove)` in every project that has the thing, in the turn he writes it.
- His next question gets its answer, with the reason he asked for, before any work on it starts.

## Revisions
1. to 4. Two earlier drafts in one design, on another cause.
5. The cause is new: the records had a writer and no reader. Matt Pocock's skills are the one Precedent.
6. A refusal is found by the words of the thing, and no line names a thread. /check-proof compares what a User gets with the accepted design. "How" gets a proposal when there is no design.
7. A refusal searches the code too. Jordan approves each project's old decisions before they count.
