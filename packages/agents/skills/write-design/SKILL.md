---
name: write-design
description: Find the right Solution for a piece of work and write its design.md, before anything is built or proposed. Use at a thread's design stage, when the Architect asks for a plan, a design, or a proposal, when he corrects one, and before you judge whether somebody's plan is right.
---

# Write a design

Do the steps in order, and write nothing for the Architect before step 5.

IF a design for this was refused before:
### Start again from step 1
What he refused shows that a line is missing from the list, or that the Solution is wrong. Changing the refused text brings back the same design.

## 1. Collect everything he said

### Read all his posts on the subject, in every thread
Read the whole thread first. Then use `cmod board read --by jordan --text "<word>"` for each word he uses for it, and `cmod sessions search "<word>" --every-project`. Read the decisions in `docs/architecture/decisions/`, and the Module files of each System involved.

### Write one line for each thing he wants, in his words, the newest last
This list is the specification. A design that misses a line is wrong, also when it says so. Each line holds:
- **What he wants to be true.** Behind "the export has to be a button" is a shop owner who gets the file without asking anyone.
- **What each term in it means.** Look up a technical word of his, and each page he links, and write what it is exactly. A design that does something near it is the wrong one.
- **How far it goes.** His example is one case of something general. "Let me export, for example, last month's invoices" means any documents, of any period.
- **What it rules out.** What he refused before stays refused.

## 2. Find the Problem and its cause

### Say who has the Problem, what stops them, and what it costs them, from something that happened

### Find the decision that causes it with /root-cause-analysis
The Solution changes that decision. Several faults with one cause are one design.
Never: a warning, a retry, or a second path that leaves the cause in place.

## 3. Derive the Solution

### Work it out in this order
1. **From nothing.** With today's code set aside, write what has to be true: each fact, the one System that owns it, who may change it, and what follows from it.
2. **From the Precedent.** Name the one modern System that does this whole thing, open its docs or its code, and write how it does it: its Architecture, its words, its UX. Copy that. Where 1 and 2 differ, find out why.
3. **From our own projects.** Name the project that exists for this Goal, and every System that touches it now, with the Capabilities it owns. Say what each becomes: kept, changed, or gone.

### Have at least two fresh agents each work out a way of their own
Give each one the list from step 1, every Capability Users have there today that his words don't remove, and where the code is. Leave out what you thought of, because they would only build on it. Your own way is one more.

### Set all the ways against the list, in the design's section **Ways**
Take his words literally, and write yes or no for each way at each line. The Solution has a yes at every line. When no way has that, find the one fact on which each no rests, and get a way that doesn't need it.
Never: the first way that works, a line reworded until a way fits it, or a no at something Users have, told as a cost.

### Test the result with these questions
- Which System, table, setting, or step can go, with every line of the list still true? Take it out.
- Does each fact and each Capability have one owner, and each action one call?
- Does each System encapsulate its own details, also those of one integration, harness, or caller?
- Is there anything that no line of the list asks for? Take it out, also a good one.

IF a User would lose a Capability they have today, or get less of it:
### Write down each step by which they get it today, and give each step a place in the new design
Read the steps from the code that does it, or from a run of it. A step with no place yet is the open Problem of this design, so solve it and go on. That nobody documents a way is no answer, because the code of today has one.

### Keep what a User typed or made, until they send it or delete it
It is still there after they open something else, reload, or get a new version. When a System underneath can't keep it, the design changes that System.

IF a part judges, counts, or picks from records that exist, or costs more as they grow:
### Run it on those records first, on a computer that holds a full day of work
Read whether its answers are right, and measure what it costs. The design states both beside the part.

IF it rests on what another program or service does:
### Find out how it really works with /research, and see it happen there, before you design on it
Use it the way the part will, and make happen to it what will happen there, such as a restart or a compaction.

IF a screen is new or changes:
### Have its open question answered with /prototype, before you write its UX
Give a builder the question and the ways that could answer it. It shows them to the Architect itself, and changes them by his words. The design's UX is then what he picked, so no design and no review comes before the prototype.

## 4. Write design.md

### Fill in every section of the Rule on design files, for a reader who knows nothing of the work
The Rule loads when you open one. Show each System whole: all its Capabilities, all its data, and its whole API.

## 5. Read it as the person who gets it

### Check the design against the list from step 1, line by line
Then ask what the Architect would say to it, from what he said to the ones before. Change the design until you would build it yourself without asking.

### Commit it to the branch of its thread
`~/.claude/skills/write-design/scripts/commit-design.sh <thread id> <design.md>` prints the link for the thread's first post.

IF it needs Jarvis's review:
### Hand it over with /board, for /review-design
Then work in everything his verdict names, also the remarks on a design he accepted. It goes on without another review.

IF it is accepted, and something in it is the Architect's to decide:
### Bring it to him as a Proposal with /present
A new place he would have to look in is his to decide.

IF it is accepted, and nothing in it is his:
### Hand it to a builder
