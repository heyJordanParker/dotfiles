# Our instructions make sense when an agent follows all of them

Shaping: the fit check in #th_qsqmdffry6a2-52bupj

## Problem
Every agent of every project works from our shared Prompts on every turn. No review read the Prompts whole and asked what the person gets when an agent does what they say.

> Why the f*ck aren't we reviewing the full f*cking things & making sure they make fcuking sense?
>
> looking for contradictions? fluff? etc?
> <cite>Jordan, 12-24, #th_zg3itb6ib37k-514qpj</cite>

What it cost:
- **A line told agents to take away what he uses.** It compared each control with Slack, and Slack has no bell. It never asked what he does with the bell, so a design took out the only way to choose what a thread sends him (#th_mb2hfv5aofcw-45jspj). Beside every other line it looked fine.
- **A weak design reached him.** #th_gnkpctgjj5nk got 30 verdicts, and he still had to write that it "doesn't actually show me the core building blocks we'd have, which was my original request". Of 164 threads that entered design, none held a fit check, and nothing asks for one.
- **Work closed before anyone looked.** 263 of 317 threads closed within a minute of entering verify. In #th_5sj4mji65dsg the keys did not work.
- **His own thread stood on no list.** In #th_o4pu3xaet72t his first answer took 54 minutes.
- **The text ordered the wrong act.** By /triage's words, the broken check in #th_bbpnernpetmg had to be canceled. It was fixed against the text.

The thread counts are from the audit of 12-23.

### Cause
The lines that caused it, as /remember step 1 finds them:
- `/remember` steps 3 to 6 change a shared Prompt and commit it in the turn of a correction. No design comes between, so nobody reads what else an agent has open at that moment. The rules on releases changed five times in six hours from 12-22 to 12-23.
- `/cc` step 2 puts a new line beside the others of its own file, and never beside those of other files.
- `/prompt-audit` looks for wrong forms in single lines, and its findings had no place to stay. Of the 46 of 12-23, 7 pairs reached Jordan, and no thread held the rest.

## packages/agents
### Capabilities
One line is new:
```diff
+ - An agent can follow all of its instructions at once.
```
### Precedent
- **How Prompts are written**: Anthropic's guide to writing Skills, in /cc's `Precedent.md`.
- **How a Prompt is reviewed**: a publisher's structural edit, which reads the whole book and judges whether it works before anyone edits a line. /prompt-audit copies it.
- **How a correction becomes a change**: our Pipeline, as every other change.
### API changes
What an agent does in each moment after this ships. The whole text is in `changes.diff`, beside this file.

**Jordan corrects an agent.** It corrects its reply and finds the cause that turn, as today. The change to a shared Prompt is a thread of its own with a design. Its owner accepts a small fix alone and pushes it the same turn. A check that refuses correct work, and what he orders for now, goes first.
```diff title="/remember"
- Make the change at the highest level that holds, and commit it
+ File the change as its own thread, and design it
+ Never: a shared Prompt changed before its design is accepted
```
**An agent writes a line of a Prompt.** Its design is held against the person's result, so a line like the one on the bell fails there.
```diff title="/write-design"
+ Name the moment the line fires in, and read every Prompt an Agent has open then.
+ Say what the person gets when the Agent does exactly what the text says,
+ and compare that with his words.
```
**Somebody reviews our Prompts.** /prompt-audit reads all of them whole. It asks of each moment what the person gets, then looks for contradictions, lines for another reader, and fluff. Every finding stays in one thread, settled or open.

**Jordan orders work.** He gets a thumbs_up, then one reply once he can review it. Each sentence stands whole in the thread that does it. A thread he starts becomes a task that turn.

**Somebody files work.** A failure somebody hit or reproduced is a source, beside his request and a lost Capability.

**An agent shapes and designs.** The fit check is one post, which the design links and the review reads first. A Capability Users have stays when the Precedent lacks it.

**A design is accepted.** The orchestrator posts which revision it accepts, assigns the builder, and labels the thread `todo`. The builder moves it to build by claiming it.

**An agent proves work.** The Evidence stands in the post that says the work is done. The thread enters verify when that post arrives, and closes after the check. Work one agent built alone still gets a spot check.

**An agent fixes a bug or slow work.** /debug asks for a reproduction only where it is the quickest way to the cause. /pragmatic-engineering fixes work that is too large in place of capping it, and keeps measured limits that only something broken reaches.

**An agent picks a name or an option.** /naming takes the word that exists. /discover compares the options on what decides. /rank, which only /discover names, goes, because it averages invented scores.
### Depends on
packages/claude, packages/rulebook

## packages/claude
### Capabilities
none
### Precedent
none, it holds what every agent loads, as Claude Code reads it
### API changes
```diff title="what each file holds"
  CLAUDE.md
-   what waits for Jordan, in one long step
+   a pointer to roles.md, and how a design is accepted
  rules/roles.md
+   what waits for Jordan, whole, and what goes on without him
-   the row that is only about Dent            <- moves to Dent's orchestrator and to Jarvis
  rules/collaboration.md
-   how an orchestrator triages                <- moves to the orchestrator role
-   the check of every project after a shared Prompt changes   <- moves to /cc
-   "answer the question and change nothing"   <- communication.md holds it whole
  Domain.md
+   Proof, which the Pipeline uses and Domain.md had banned
+   the Architect decides each major architectural decision
```
### Depends on
none

## packages/rulebook
### Capabilities
```diff
+ - An orchestrator can make a thread a person started its task.
```
### Precedent
none, it keeps ESLint's rule shape
### API changes
`require-stage-on-board-tasks` lets `cmod board tasks create <thread id>` through without a label, because cmod refuses a label in that call. `cmod board label` sets the stage next.
### Depends on
none

## Overlaps
- **What waits for Jordan** stood in CLAUDE.md, collaboration.md, the orchestrator role, /board, /write-design, /orchestrate, and /principle-own-the-outcome. roles.md owns it.
- **How an agent writes a reply to Jordan** belongs to #th_zrbnptbna4dr. That covers names he does not know, tables, and the whole of communication.md.

## UX changes
none

## Architecture
```text
a correction
└── /remember finds the cause, that turn
    └── its own thread, through the Pipeline
        ├── /write-design   what does the person get in that moment?
        ├── accepted by its owner, or by Jarvis and Jordan where roles.md says so
        └── one change in every Prompt of that moment

all Prompts
└── /prompt-audit reads them whole
    └── one thread, open until each finding is settled
```
The five questions:
1. Each system copies one Precedent, named above.
2. Each still holds for the whole system.
3. An agent needs one order for each moment, and the person's result decides which. It stands once whole, and a step holds only the line it fails without.
4. Today's structure supports that, except /remember's own way into the text, which goes.
5. A correction has one way to become a change.

Decision 0009 says 90 seconds in place of 2 minutes, Jordan's newer number in /optimize.

**What changes in how we work, for Jordan to decide:** no correction of his goes into the instructions without a design. A small one still goes live that turn, and a larger one waits for its design.

**Asks to other owners, once this is accepted:**
- Jarvis: accepting finished work, every fix coming to it first, chasing late work, a correction that may never be a check, and never writing a ban. It also takes the line on #channel:ideas and the part of the Dent row about its verdict.
- The project manager: the new plan in the same turn, /remember before the answer to Jordan, and the line on #channel:ideas.
- Dent's orchestrator: the rest of the Dent row.
- Every project's orchestrator: one task to read its own Prompts with /prompt-audit, filed once this text is live, all at once.

**The findings of 12-23 that this leaves open:**
- pstack's start text, and motion on lists he empties all day. Both are Jordan's.
- The two error rules in `code.md`. No case shows that they cost anything.
- How /remember makes room in a full Prompt, which is text Jordan approved.

The files every agent loads go from 39,498 characters to 39,157: what waits for Jordan is whole in roles.md now, and what only some agents need moved out.

## Verification
- `rulebook check --skip=agentic` over a copy of `master` with `changes.diff` → 0 errors.
- The changed check: `cmod board tasks create` of a thread Jordan started passes, and a new task with no stage is refused.
- `grep -rnE "/rank\b|architecture\.md|/board's template" packages --include='*.md'` → nothing.
- Once, before it goes live: the 24 real posts of Jordan's in #th_zg3itb6ib37k-52dgpj, answered with the new text → no more answers he would refuse than the 42 of 100 of today. It shows how agents answer him, and nothing of how they build.
- In real work: his next correction gets a thread with a design before a shared Prompt changes, and the next design links its fit check.

## Done when
- `master` holds `changes.diff`, and every check above passes on it.
- Every finding of 12-23 and of #th_qsqmdffry6a2-51ospj is settled in the text, handed to its owner in a thread, or named above as open.
- Jordan approved the change in how we work.

## Revisions
- 1: the first.
