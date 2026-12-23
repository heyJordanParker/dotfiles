# A reply to Jordan holds no new plan

## Problem
Jordan asks a question or corrects one thing, and the reply gives him a new plan (#th_yz6yd3q6pbk2). In #th_pmaptl7glysl dent did it three times within an hour. He asked where rules live, and dent moved every default into Automations. He asked for a separate thread, and dent took rules out of the work. Each time he had to correct a plan nobody had shaped, designed, or reviewed. In #th_o4pu3xaet72t he asked why something was added, and cmod-claude-code answered that it deletes all of it. He had to stop the deletion.

> A question needs a f\*cking asnwer. ... Not a f\*cking proposal that SKIPS OUR F\*CKING PROCESS.
>
> A correction is the same. It needs the original reply CORRECTED. Nothing f\*cking else.
> <cite>Jordan, 12-23, #th_pmaptl7glysl-4a1xpj</cite>

> MAKE YOUR GODDAM NFCUKIGN AGENTS ANSWER QUESTIONS F\*CKING NORMALLY.
> <cite>Jordan, 12-23, #th_o4pu3xaet72t-4dj1pj</cite>

Cause: our Prompts order a new plan at the moment he writes.
- Six lines ask for a Solution or a Proposal in the reply.
- /triage has a broken premise replanned "in the same turn, before any other work", and a question about a design reads like one.
- /remember has the agent change its instructions before it answers.
- collaboration.md says to do what he wrote first in a Board post, and never to answer first. In #th_o4pu3xaet72t his first answer came after 54 minutes.

"Answer the question and change nothing" stands in three Prompts, and it did not hold against these.

A second fault is that agents answer without reading what he already said. In #th_o4pu3xaet72t his "No" had stood in another thread for a day.

## packages/claude
### Capabilities
none
### Precedent
A review on a GitHub pull request, which is our choice. A comment there answers from the code as it stands, and a change is made in the branch and reviewed there. Deviation: none.
### API changes
communication.md says what each sentence of such a reply is, in place of the line that asked for a new presentation:
```diff title="rules/communication.md"
- IF the Architect corrects a presentation, or asks a question that changes what it proposes:
- ### Send the whole presentation again, updated
+ IF the Architect asks a question, or corrects you:
+ ### Reply with what is true now, and leave the work as it stood before his post
+ First read what he already said about it in every thread, with `cmod board read --by jordan --text "<a word of its topic>"`. His newest word holds, over an accepted design too.
+ Only his own words change the work, and no further than they go. How it will work after that is designed, reviewed, and shown to him later. So every sentence of the reply is one of these:
```
```diff title="rules/communication.md"
+ - what the code does today and why, or what the accepted design says
+ - the part of your earlier reply he corrected, now right, inside that whole reply
+ - what he just decided, in his words, as a requirement the design has to meet
+ - what is open, named as open
```
Two Examples show a question and a decision:
```diff title="rules/communication.md"
+ Example: he writes "why the hell does an export ask for a password?". The reply is "Every export holds customer addresses, and the password protects the file. I added it in March, and you never asked for it." The password stays, because he asked why and decided nothing.
+ Example: he writes "invoices should just send themselves, and a shop owner can change when". The reply is "The design has to meet that now. Today a shop owner sends each invoice by hand, and no setting changes it. How an invoice gets sent, and where a shop owner changes when, are open."
+ Never: a way to build it that the design does not hold yet, or a part of the work dropped, added, or put off that he did not name.
```
collaboration.md puts his answer before the work, for a post on the Board as for a question in chat:
```diff title="rules/collaboration.md"
- When Jordan wrote the message, ... do what he wrote first, every sentence.
+ When Jordan wrote the message, ... first answer every question and correct every mistake he names in it, then do what he wrote, every sentence.
```
The lines that asked for a plan in the reply send it to a thread:
```diff title="rules/communication.md"
- Research and propose Solutions to the Problems you, the Architect, and other Agents find, ...
+ File each Problem you, the Architect, and other Agents find with /triage, without waiting to be asked. Its Solution reaches him as a Proposal, once its design is accepted.
```
```diff title="rules/collaboration.md"
- A Capability or UX change the request does not name goes in the reply ...
+ A Capability or UX change the request does not name is filed with /triage.
```
roles.md has each Owner decide "in its thread's design".
### Depends on
/triage and /write-design, as today

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can ask a question or correct an agent, and get only the answer or the corrected part.
```
### Precedent
the same
### API changes
```diff title="skills/principle-own-the-outcome/SKILL.md"
- - Bring a Proposal, never a question the code answers. ...
+ - Never ask what the code answers. Work it out in the design. The Architect corrects the Proposal that comes from it.
- ... Other work you notice goes in a list at the end of the reply, ...
+ ... Other work you notice is filed with /triage, ...
- ... A Capability or UX change nobody asked for goes in the reply as a Proposal.
+ ... A Capability or UX change nobody asked for is filed with /triage.
```
```diff title="skills/present/SKILL.md"
- "How" asks what each system does today and what it will do instead.
+ "How" asks what each system does today and, from its accepted design, what it will do instead. What no design settles yet is named as open.
```
/board tells a correction of the Proposal's text from one that changes the design, and a reply to Jordan names the last post it read:
```diff title="skills/board/SKILL.md"
- After he corrects it, update the first post, then ask in a new main reply ...
+ A correction of the Proposal's text is made in the first post at once. When the design has to change too, say under his post which part, move the thread to `stage=design`, and change only that part. Once it is accepted, update the first post. Then ask again in a new main reply that quotes the correction and says what changed.
```
```diff title="skills/board/SKILL.md"
- A reply to his approval, order, or correction says what happens now, under his post, with no tag.
+ A reply to his approval or order says what happens now, and one to his correction holds the corrected part. Both stand under his post, with no tag.
+ Post every reply to him with `--after <the newest post you read in the thread>`. The Board refuses it when a newer one came in, so read that one first.
```
/board stands at 9,991 of its 10,000 characters. Its step on asking Jordan moves whole to `references/ask-jordan.md`, and a line there opens it.

/remember finds the cause in the same turn, and the change to our instructions runs the Pipeline:
```diff title="skills/remember/SKILL.md"
- ... in chat or on the Board, before any answer or edit, ...
+ ... in chat or on the Board, right after your corrected reply, ...
+ ### File the change with /triage, and make it only from its accepted design
+ The thread holds his correction, the lines that caused it, and the question that settled it.
- Reply with the correction, the lines that caused it, ...
+ Post the level, the change as a diff, and its proof in the change's thread.
```
/triage takes a broken premise back to design, with the time a design needs. The project manager decided this as the flow's Owner:
```diff title="skills/triage/SKILL.md"
- ### Replan the whole design in the same turn, before any other work
+ ### Take the whole design back, and hold every build on it
- ... Replan from step 2, and run every Pipeline step after triage again.
+ ... The reply to him names only the premise that broke. The new design runs from step 2 through every Pipeline step after triage.
```
The orchestrator role's line on /remember says "right after your corrected reply" too.
### Depends on
`cmod board reply --after`, which the Board has today

## Overlaps
Jarvis's own instructions tell it to fix them in the turn Jordan corrects it. Jarvis changes that line once he has answered. Its review judges a design at review, so a plan in a reply gets no list of gaps.

## UX changes
- An agent's answer says what is true now, what he just decided, and what is open.
- When he corrects a Proposal and the design has to change, he first sees one line with no tag that names the part. The corrected Proposal tags him once its design is accepted.

## Architecture
1. One Precedent, the pull request review.
2. The Precedent of /board stays Linear, and the reply's rule stands beside it, because it holds in chat too.
3. From first principles, a plan is one fact with one home, its design. A reply reads that home and never writes it.
4. Today's Prompts let a reply write a plan. This closes each of those lines.
5. No call changes.

### Rejected
- One more line that says to answer only the question. Three Prompts say it, and they did not hold.
- A check that refuses a `#proposal` on a thread with no accepted design. Seven of eleven Proposals have none, and Jordan approved five of those.
- A script that reads his words. He ruled it out.

## Verification
Jordan reads agents' replies every day, so his next questions and corrections show whether the text holds. He ruled out running a Prompt in made-up situations, in #th_krs3otj6nkkz-2j23pj.

`rulebook check` on each file finds no error, and in each project with a Board channel no error is new.

## Done when
- Jordan approved the Proposal.
- His next question and his next correction after the push each get a reply with no new plan.

## Revisions
1. The first design.
