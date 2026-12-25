---
name: write-design
description: Turn the shape that passed the fit check into the design.md the build runs from, hand it to Jarvis's design review when it is a major decision, and bring the Architect its Proposal when it is his to decide. Use at a thread's design stage once /shaping has selected a shape.
---

# Write the Design

- design.md is the spec that Jarvis judges and the Builder builds from. Only this step changes it: a Builder who finds a change to an accepted Capability line or UX interaction sends the thread back to design.
- The design lives in `docs/designs/<name>/design.md`, beside its `prototype/`, in the shape `~/.claude/rules/design-quality.md` gives. Git keeps every version, so edit it in place. Shaping notes stay in the thread.

## 1. Write design.md from the selected shape

Claim the thread and label it `stage=design due=<when it is verified>` in one command with /board. Most work is done within 2 hours. A later `due` is posted with the measured run that needs it, and a wait is a block, never padding.

### Give every sentence of the thread's Source its place under `## Request`
Quote it there with the part of the design that does it. A design whose result falls short of a sentence is the wrong design, also when it names the shortfall as a loss, a difference, or a side effect. Find how the User gets that result today, or how the Precedent gives it, and deliver it that way.
Only when no design can deliver it, the design's Solution and the Proposal open with that: the fact that rules it out, how many Users or events it hits, counted on today's data, and each way you tried to keep it.

### Keep what a User typed or made until they send it or delete it
It is still there after they open something else, reload, change a setting, or get a new version. When a system underneath can't keep it, the design changes that system, or asks its Owner for that as /board says, and the build waits for it. The design never lists the loss as a cost to the User, and never settles for a warning.

### Have `## Related requests` filled before you design anything
It quotes what the Architect asked elsewhere about the same systems. For a design that goes to Jarvis's review, tag him in the thread with the systems it touches, and block the thread on him until he fills it. For any other, fill it yourself with /catch-up.

### Take out every part no sentence of the Source asks for
Name the sentence behind each Capability, screen, control, and label. A part with none goes, also when the Precedent has it, the thread's Capability or Done when names it, or he could pick it as a choice. A detail his request can't work without stays.

### Deliver every line of `Capabilities.md` and `UX.md` this thread's request wrote, whole
Only the Architect's own words make one of these lines smaller or different. What they leave open is decided by its Owner in roles.md.

### Read the project's Decisions, and build within them
`ls docs/architecture/decisions/` names each. Read those on the systems the work touches, also in a project it replaces, whose terms stay. A design against one says so in its first lines, and replaces it. One resting on the Architect's words changes only by his.

### Write each choice that is hard to reverse, not obvious from the code, and a real trade-off as a Decision
The design holds its whole text. A Solution refused for a reason the code does not show is one too. A Decision that replaces an older one says why that one went, and deletes its file.
Never: a Module's Precedent, which stands in its `Precedent.md`.

### Give each Module the work changes its own section
Read each Module's `Module.md`, `Capabilities.md`, and `Precedent.md`. A Module with no Precedent.md gets one with /precedent before the review. Give a Capability or a fact that two Modules claim to one of them, and name it under `Overlaps`.

### Write each Module file whole, with the changes as a diff
Write each missing file with /module, /capabilities, or /ux, as part of the design.

IF the work adds, changes, or removes a control:
### Write the whole interaction from its Capability, and take each control and icon from the Precedent's own screen
Write the control's section in `UX.md` first when it has none, so the design shows what it does today. Then give every state the User can be in, where they see which one they are in, and how they move to each other one.
Open the app `Precedent.md` names, and find each control and its icon there. One that app does not have is your invention, so leave it out. A control the Architect asked for stays, and its icon still needs a source.
A design that removes a control shows what takes its place.

### Draw the architecture first, and show the whole API each system ends up with
Draw with /show-me. Jarvis judges the whole API, so list every call its Users can make, also the ones that stay. Each action has one call named after it, as /module says.

IF the design changes a Prompt:
### Write each of its lines as /cc says, for an Agent that saw none of this work
The line states what holds now. Change it also at each step of another Skill that holds it, which a search for the Skill's command finds.

### Say what the work costs in time and load wherever someone waits on it
Under `## Architecture`, name the wait and its measured time today, such as the test suite, and what the design adds to it, measured as step 7 of /shaping says. When that is slow, the design removes the cause.

### Design connected Problems together, and unconnected ones apart
/precedent says when Problems connect. Connected ones get one design, however big. Its whole build is one task in this thread, which stays at build until all of it is verified. The design orders the systems, the UX last, and the Builder pushes each one once its checks pass.
What another project has to build is an ask to its Orchestrator, as /board says, with the line `Part of: @<this thread>` in its first post, so it builds on this design's verdict.
Each unconnected one goes to triage as its own thread with /triage, even when one message lists fifteen. So does a part other work could use without this design, per /principle-rule-of-one, and this thread waits on it.
Never: a thread of its own for a step, a version, or a system that only this design uses.

IF a Capability change turns up that the source did not request:
### File it as its own thread at triage with /triage
The design goes on without it.

## 2. Prototype a meaningful UX change with /prototype

A UX change is meaningful when it adds a screen, adds or removes a step in a flow, or changes an interaction or a layout.
Labels and copy, styling inside the existing design system, and fixes that bring back UX the Architect already approved are not.

## 3. Hand the design on

### Commit it to its own branch, and link it in the thread's first post
`~/.claude/skills/write-design/scripts/commit-design.sh <thread id> <the design.md>` pushes every Markdown file of its folder to the branch `designs/<thread id>` and prints the `Design:` line for the first post. Your checkout stays on its own branch.

IF the design changes what a User can do or see, how a whole system is built, what another project relies on, or what the business pays:
### Label the thread, post the revision to Jarvis, and block it on him, in this order
1. `cmod board label <thread id> stage=review --unset due`
2. `cmod board reply <thread id, or his last verdict's id> "@<his handle> Revision <n> is up: <what changed>"`
3. `cmod board tasks block <thread id> --by <his session id>`

His session is the running session titled `jarvis` in `cmod sessions list --running`, and his handle is the first 8 characters of its id. A typed `@jarvis` reaches nobody.
Every other design is yours to accept, so it goes straight to build. A rejected verdict sends the thread back to step 1 with the gaps that hold. Answer each gap that does not hold in the thread, with the fact that shows it.

IF a review refuses the design for the same gap as the review before:
### Find why your first fix left that gap, and replan from that cause
Never: a third patch of the same fix.

IF the accepted design adds, changes, or removes UX the Architect did not ask for or approve, however small and also in a bug fix, or holds a Capability change he did not request, a major architectural decision, or new spending, each where roles.md makes it his:
### Write its Proposal with /present in the thread's first post, and ask him in a reply that tags him and holds that whole Proposal, as /board says
No Proposal is written before the verdict is `accepted`, also after his correction, because it comes from that design. You answer for it, and Jarvis judges only the design.
A fix that only brings back UX he approved needs no Proposal.
When the User in the Module's `Capabilities.md` is only he, his request covers each detail it can't work without, such as where a menu opens once a long press selects text. Those are built with it, and he corrects them in use. UX his request works without, such as a new channel to look in, and UX he has today that would go away, go to him first.
When how a whole system is built is his to decide, ask him with the whole architecture in the post, and build nothing of the design before he approves it. An order or a yes to a direction came before the design, so it approves nothing in it.
In every other design, the system parts build while he decides. The UX parts wait for his answer and are pushed last.

### Write the design's lines and Decisions into the project before the build starts
Do it in the turn he approves the Proposal, or the design is accepted with nothing in it that is his to approve. From then on the design's Done when replaces the thread's.

### Move it to build once nothing blocks it and a builder is free
Claim it again and move it to `stage=build` under /board. The Builder commits design.md with its work, so the accepted design is pushed with the code.

Next: the Builder runs /build.
