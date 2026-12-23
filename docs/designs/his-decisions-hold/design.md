# What Jordan decides holds in every project

## Problem
Jordan asks for something correctly, gets something else, and spends hours correcting it (#th_zd7qmisi7owe).

> YOur processes are shit & your'e failing to keep MY f\*cking decisions applied to the various projects. ... This needs a f\*cking UNIVERSAL fix
> <cite>Jordan, 12-23, #th_o4pu3xaet72t-4eehpj</cite>

> THE FINAL WORK BEING APPROVED TO BE "WHATEVER A F\*CKING THREAD HAPPENS TO CONTAIN" and not our design fuckign files is NOT f\*cking OK
> <cite>Jordan, 12-23, #th_pxlxjfxnqezi-4ecmpj</cite>

- **His request got replaced.** He asked for UI that agents code. cmod asked him to take a Board reply instead, and gave no reason.
- **His no did not reach what ran.** The printed posts stayed in his terminals for a day after it.
- **His yes did not start the work.** Artifacts stood 17th of 20 in a list cmod wrote by hand.
- **His question changed the work.** He asked why something was added, and the answer deleted it. In #th_pmaptl7glysl three answers in an hour each held a new plan.
- **His words went to the wrong place.** cmod got his whole order for the web app's bell menu, and answers on five subjects filled one thread.

Cause: what he wants stands only in posts. Capabilities.md and UX.md are written from the product, so they agree with whatever an agent built. Every step then works from its own reading of a thread, and nothing can show that the product is wrong.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can ask for something once, and get that.
+ A person can refuse something, and have it taken out of every product that has it.
+ A person can ask a question or correct an agent, and get only the answer or the corrected part.
+ A person can find everything about one piece of work in its own thread.
+ An agent can work from only its project's part of a request.
```
### Precedent
The contract documents of a building, as in AIA A201. The owner's change is written into the drawings first (7.2). The builder asks only what they leave open (4.2.14), and swaps nothing without the owner's consent (3.4.2). The finished work is inspected against them (9.8). The site's copy is marked where the building differs (3.11). Jordan is the owner. Deviation: the Architecture is the agents', so he approves only Capabilities and UX.

Linear stays the Precedent of /board and /triage, where the talk and the order live.
### API changes
**The files hold what he wants.** /capabilities and /ux, in the turn he decides:
```diff title="skills/capabilities/SKILL.md, step 4"
- A change that adds, removes, or changes what a User can do updates its line in the same commit.
+ - A line the product does not do yet ends in the thread that builds it.
+ - A line he refuses is struck through, and ends in the thread that takes it out of the product.
+ The commit that makes a line true takes its mark away.
+ What the product does and no words of his ask for stands under `## Recorded from the product`.
```
**/triage** writes them, splits them by project, and takes the order from them:
```diff title="skills/triage/SKILL.md"
+ IF the Architect asks for, approves, or refuses something:
+ ### Write it into `Capabilities.md` and `UX.md` in this turn, with /capabilities and /ux
+ IF the work needs more than one project:
+ ### File one request for each thing the Architect will use, in the project he uses it in, and one ask for each part behind it
- ... the project manager owns the order
+ ... The project manager owns the ranks, and each Orchestrator orders its own project by them. ... never from a list somebody wrote
- ### Replan the whole design in the same turn, before any other work
+ ### Take the whole design back, and hold every build on it
```
**A question** asks only what he left open:
```diff title="skills/board/references/ask-jordan.md"
+ Never: an option that gives him something else than he asked for, with no such fact.
+ ### Read his answer as approval of what the question showed him, and of nothing else
```
**/board** gives each subject its own thread:
```diff title="skills/board/SKILL.md"
+ **Separate work a post raises, by him too, or another project's part:** in that work's own thread ... the old thread gets no second answer.
+ Post every reply to him with `--after <the newest post you read in the thread>`.
```
**/write-design, /build, /check-proof, /spot-check** work from the files:
```diff title="skills/check-proof/SKILL.md"
- ### Compare the work with the thread's Source, sentence by sentence
+ ### Compare the product with the files both ways
+ A line that still carries this thread's mark is not done ... So does something a User can now do or see that no line names.
```
/catch-up, /present, /remember, the Principle on owning the outcome, and the orchestrator role change one or two lines each, to agree.

Every changed line stands in [changes.diff](changes.diff), and that text is what gets pushed.
### Depends on
packages/claude, packages/rulebook, and `cmod board reply --after`

## packages/claude
### Capabilities
none
### Precedent
the same
### API changes
```diff title="rules/communication.md"
- ### Send the whole presentation again, updated
+ ### Reply with what is true now, and leave the work as it stood before his post
- Research and propose Solutions to the Problems ...
+ File each Problem ... with /triage, without waiting to be asked.
```
```diff title="rules/collaboration.md"
- ... do what he wrote first, every sentence.
+ ... answer him first: every question he asks, with its reason, and every mistake he corrects. Then do what he wrote, every sentence.
```
CLAUDE.md says what the two files mean, and roles.md has an Owner decide in the thread's design.
### Depends on
packages/agents

## packages/rulebook
### Capabilities
none
### Precedent
none, one rule changes
### API changes
`require-capability-lines` accepts a struck line.
### Depends on
nothing new

## Overlaps
- Jarvis owns /review-design, and writes there that a design is judged against these lines. The project manager owns /kanban-meeting, and lists the marked lines whose thread stands still.
- Jarvis's map in parkerlabs names which project owns a Capability. It holds no line of a file.

## UX changes
- An answer from an agent comes before its work, and says what is true now, what he decided, and what is open.
- An answer on separate work reaches him from that work's own thread.
- When he corrects a Proposal and its design has to change, he first sees one line with no tag that names the part.

## Architecture
1. One Precedent for what the product should be, the building's contract documents.
2. Linear, for /board and /triage, still holds.
3. From first principles, his decision is one fact with one home. What is not true yet is worked out from the marks.
4. Today that fact is read out of threads by each step. The files become its home.
5. No call changes.

It adds one short commit to a decision, and no step to the Pipeline.

**The first day:** every line that exists today moves under `## Recorded from the product`, because it was written from the product. Each orchestrator does it in one commit per project, then writes his open decisions above it, marked. An old line moves up when his words for it are found, so no agent takes one for his wish before that.

### Rejected
- A second review, or a check on top of a step that fails. He refused both.
- A script that reads his words. He ruled it out.
- A new file for decisions. Agents already load these two in every Module.

## Verification
The case, read against the new text:

| What happened | What the text says now |
| --- | --- |
| cmod offered a Board reply for the UI he asked for | His line stands in the file. An option that gives him something else needs a fact that rules his out |
| Printed posts were accepted on "all good then" | The answer approves only what the question showed, and it never named his terminals |
| His "No" left the posts running | Their line is struck in that turn, and the released version's own file lists what is wrong |
| Artifacts stood 17th | Their line is marked, so the thread ranks above everything an agent found |

`rulebook check` finds no error in any changed file, and none that is new in each project with a Board channel. Jordan reads the result every day, so his next request, refusal, and question show whether it holds.

## Done when
- Jordan approved the one Proposal.
- In each project, the old lines stand as recorded, and his open decisions stand above them, marked.
- His next refusal is struck in every project that has the thing, in the turn he writes it.
- His next approved Proposal starts before anything an agent found.
- His next question gets its answer, with the reason he asked for, before any work on it starts.
- His next post on several subjects gets each answer in that subject's own thread, in the same project too.

## Revisions
1. The first design. It takes in the drafts of #th_yz6yd3q6pbk2, #th_hnh5jc5ohr6t, and #th_47nctfoox424.
2. Done when covers his yes, his question, and his posts on several subjects.
3. An order of his that changes nothing a User can do keeps its rank through his words in its Source. The lines of today start as recorded. In /write-design, writing the files is a step of its own, after his answer.
