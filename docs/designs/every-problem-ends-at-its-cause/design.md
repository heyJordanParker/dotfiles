# Agents find the root cause of every Problem before they plan a fix

## Request

> this is a patch & requires a root fix yet again
>
> the problem isn't that you added a tool that php# doesn't support
>
> the problem is that you're not thinking about the BIG PICTURE. You're the f*cking CTO agent. You SHOULD be thinking about how ALL of our projects work together & how the ENTIRE BUSINESS benefits from shit and how it does LONG TERM.
>
> You're not only not stopping agents from thinking short term, not providing context to them (which is your #1 function) but you're doing this yourself & alwasy looking for shortcuts & f*cking hacks to fix shit.
>
> Root cause analysis happens once in 30000 f*cking days. and it should happen for every f*cking problem ALWAYS & be systematized in a process & skill. Right now half-assed work flows left & right and the two managers I have to correct that – you [the project manager] half ass just as much as everyone else. Despite your higher effort level & better model than most agents.
> <cite>Jordan, 12-25, to Jarvis</cite>

- **"a root fix", "LONG TERM":** a fix changes the decision that caused the Problem.
- **"ALL of our projects":** the Skill looks for what else that decision causes, in each of them.
- **"every f*cking problem ALWAYS":** nothing is built before its cause is written.
- **"a process & skill":** `/root-cause-analysis`, at one place in the Pipeline.
- **"the two managers":** our own reviews use it too.
- **"CTO agent", "context":** Jarvis's role, apart from this design.

> FIX THE CORE F*CKING ISSUES. STOP F*CKING OFFERING HACKS.
> <cite>Jordan, 12-23</cite>

> what the fuck is this hack after fucking hack & narrow bespoke implementation after another; most proposals are hot shit
> <cite>Jordan, 12-20</cite>

## Related requests

> /understand them, find out the cause, ask /5-whys, and see if there are any other entities which would error in the same way
>
> /propose a systemic fix
> <cite>Jordan, 09-01</cite>

These are the Skill's steps.

> This is fixed by proper processes, triage, planning, and so on. Those might have SOME GENERAL enforcement if needed
> <cite>Jordan, 12-19, from a post against rules at push</cite>

So the change is a step before the plan, with one general check.

> there are also a lot of ways we can trip up agents by making our processes ONLY work for someone who actively read them – by adding formal steps & formal outputs that agents can easily miss if they haven't acutally read the skill
> <cite>Jordan, 12-25, a part of the post</cite>

So the form stands only in the Skill, the refusal sends the agent back there without the fix, and the trial tries both.

> BASIC FUCKING RELIABILITY SHOULDN'T BE A GODDAMN RECURRING TOPIC IN MY FUCKING REVIEWS.
> And that correction should find the ROOT fcuking cause not patch things up as you fcuking did.
> <cite>Jordan, 12-25, a part of the post</cite>

So a cause counts only once it explains what he met himself.

## Problem

Jordan sends work back and asks for the cause himself, in every project. A fix removes one event, and the same cause makes the next.

- **Six slow reads in cmod, in one day.** Six designs each made one part faster. Each says that cmod reads far more than the answer needs, and none asks why.
- **A test that died twice.** The project manager had the trial of our new instructions started again without asking why it stopped. It had stopped it itself, twice.
- **A refused Proposal.** Jordan refused three shapes built around an outside tool, and Jarvis added a line about PHP# to his instructions.
- **A freeze that came back in hours.** An agent removed a real cause, proven by both runs, and told Jordan the web app's freeze was gone in its test. That test typed nothing, and the app froze while he typed.

### Cause

1. **Fixes stop at the code.** 44 of the 49 causes in cmod's designs name a function, a file, or a program, and what it does.
2. **Our Prompts ask for that.** The design template asks "what makes the bug happen". `/retro` calls a root cause "the Prompt line the agent did not follow", and `/remember` puts the fix in the instruction that let a mistake through.
3. **Most work is never asked.** The template asks only for a bug, and 91 of the 121 cmod threads filed since 12-23 and finished link no design.
4. **Nobody asks what the User was doing.** `/debug` and `/check-proof` ask only for the reporter's page and data. The freeze's thread said that typing was not measured, and closed.

**Root cause:** our flow treats a Problem as one event. We copied that from Linear, which moves work, and never gave the search for causes a Precedent.
**Also causes:** two fixes of 12-23 that did not hold, the proof of a cause in `/debug`, which 8 sessions have opened since, and the template's Cause section.
**Proof:** the quoted lines.
**Decided by:** the project manager.

## Why

One change ends a group of Problems, so Jordan reads fewer fixes and builders build fewer.

## Goal

none

## Current state

Jordan reads a fix, asks for the root problem, and gets a second fix.

## Solution

One Skill finds the decision of ours that causes a Problem, and what else it causes. The Pipeline runs it before shaping, and no build starts without its answer.

## User's perspective

Jordan reads in a thread why its Problem happened and what else has the same cause. An agent does one more step, a few lines for a small Problem. Nobody loses anything.

## UX

A thread's first post holds one more section, `## Cause`. For the test that died twice:

> 1. The test ended at 13:45Z and at 14:12Z, each time when the project manager's session ended.
> 2. cmod ends every session that the ended one started, as its document on sessions says.
>
> **Root cause:** cmod decided in 16.10.0 that a session belongs to the one that started it.
> **Also causes:** nothing else reported. **Proof:** the times of both ends. **Decided by:** cmod.

He asked for the search. The section is this design's, and he has not approved it. UX.md: none.

## Architecture

```diff
  Triage      the Problem, in the User's words
+ Cause       /root-cause-analysis, into the first post
  Shaping     shapes compared
+             for the change to the decision it found
  Design      ### Cause
-             only for a bug: "what makes the bug happen"
+             always: the thread's own section
  Build
+             refused while the first post shows no cause
```

**The fault today:** each of the six places under Overlaps stops before the decision. They keep their work and lose their own meaning of a cause. `/check-proof` also asks what the reporter was doing.

**The two refusals:** a `design.md` with no cause in the Skill's form, for the six slow reads, and `stage=build` on such a thread, for the 91 with no design. A release passes. Both check the form, and say only to read the step's Skill again. Whoever accepts the design judges the answer.

**Time:** the search for other Problems takes 0.8 s over the designs and 2.5 s over the Board.

**The five questions:**

1. **One Precedent:** Toyota Business Practices. Steps 1, 2, 4, and 8 are this Skill, 3 and 5 shaping, 6 the build, and 7 the proof check.
2. **It still holds:** Linear moves the work, and says nothing on causes.
3. **First principles:** a Problem and its cause are stored once, in the first post.
4. **Today's Architecture:** no, so the other meanings go.
5. **One simple call:** yes.

**The Decision it adds,** number 0019:

> # Every Problem is traced to the decision that causes it, before a fix is planned
>
> A fix that removes one event leaves its cause to make the next one. So every Problem, in the product and in how we work, goes to the decision of ours behind it, with one Process that copies Toyota Business Practices, and the fix changes that decision. Rejected: a meaning of a cause in each Skill, because each stopped at the nearest line, and one agent for every cause, because the work waits for it.

## Skills, `packages/agents`

### Capabilities

```diff
  - A person can write a role once for every agent that holds it.
  - An agent can hold several roles.
  - An agent can keep its instructions for a whole session.
  - An agent can estimate when its work is done.
  - A person can see what a Proposal gives them and what is theirs to decide.
  - An agent can see which step of the work comes next.
  - An agent can pick up a thread somebody left.
  - A person or an agent can settle an open question by trying it.
  - An agent can ask another project for work.
  - A person can open anything a Board post names.
  - A person can read on the Board what their agents chose to tell them.
  - An agent can answer a person.
  - A person or an agent can see who works on a thread now.
  - An orchestrator can see which thread comes next.
  - A person can judge a design from its file alone.
  - A person can go from a design to the work and the Capabilities it touches.
  - A person can see in a design which system makes each decision.
  - A person can keep what they typed or made in everything an agent designs.
  - A person can see which thread a commit belongs to.
  - A person can follow a thread by its main replies.
  - A person can read one answer to each post they write.
  - An agent can keep working while something else is not ready.
  - A person can see why a thread stopped, and who moves it on.
  - An agent can learn from the whole test suite in 90 seconds, and from a check by hand in 2 minutes.
  - A person can keep working at their Mac while agents test.
- - An agent can prove the cause of a bug.
+ - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
+ - A person can read in a thread why its Problem happened, and what else has the same cause.
  - A person can read in a task's thread what slowed its builder down.
  - A person can have a builder's complaint fixed by answering it.
  - An orchestrator can know that a design holds on real records before its review.
  - An orchestrator can know that a design works in the programs it relies on before its review.
  - An agent can have a broken check fixed.
  - A person can see how they will do a thing before a UX change is made.
  - An agent can tell a fix that changed nothing.
  - A person can approve every UX change before it is built.
  - A person can have replaced code deleted without being asked.
  - A person can read a Goal in their own words.
  - A person can read a whole report in one post.
  - A person can see in a report how a system fits together.
  - An agent can find which of its instructions caused a mistake.
  - An agent can follow a Prompt without knowing the correction behind it.
  - An agent can follow a step without opening the other Skills it names.
  - A person can read each topic of an answer in one place.
  - A person can understand a reply from the reply alone.
  - A person can review the whole API of a system before it is built.
  - A person can see every day what slows a project down, and decide what is done about it.
  - A person can read what they can do with a system.
  - An agent can ask a person a question.
  - A person can trust that every row in Activity needs their eyes.
  - A person can ask how something will be done, and get the change itself.
  - A person can tell work that is done, approved, and proposed apart by its verb.
  - A person can order work once and see it started.
  - A person can have what they asked for done before what an agent found, when both are equally important.
  - A person can see how important a task is before anyone starts it.
  - A person can change how important a task is, and the agents follow it.
  - A person can judge work on something slow or weak by how far off it is.
  - A person can work with an agent the way they work with a professional who does that job.
  - An agent can keep working without a call for news that needs nothing from it.
  - A person can ask for something once, and get that.
  - A person can refuse something, and have it taken out of every product that has it.
  - A person can ask a question or correct an agent, and get only the answer or the corrected reply.
  - A person can decide how a project is built once, and have every later design build within it.
  - An agent can work from only its project's part of a request.
  - An agent can read which stock AI phrases its draft holds before anyone else reads it.
  - An agent can read which facts its rewrite dropped.
  - A person can see their post close once the work it asked for is finished.
  - An agent can wait for another project's release, and is woken once that release holds the change.
```

### Precedent

Toyota Business Practices, by [Art of Lean](https://artoflean.com/learning/8-step-problem-solving/). One deviation: its step 8, the search for the same Problem elsewhere, comes before the fix, so one change reaches all of them.

### API

The new Skill stands whole in [root-cause-analysis.md](root-cause-analysis.md), and each changed line in [prompts.md](prompts.md).

```diff
+ /root-cause-analysis
  /debug /remember /retro /shaping /triage /build /architecture-review
+   use it, and lose their own meaning of a cause
  /check-proof
+   the run does what the reporter was doing
```

### Depends on

`packages/rulebook`

## Global instructions, `packages/claude`

### Capabilities

none

### Precedent

none

### API

Step 2 of the Pipeline and the template's `### Cause`, in [prompts.md](prompts.md).

### Depends on

`packages/agents`

## Command and file checks, `packages/rulebook`

### Capabilities

```diff
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
  - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
  - An agent can have a git command refused when it would throw away another agent's work.
  - An agent can have a delete refused outside the folders agents may clean.
  - An agent can delete its temporary folders on another computer it tests on.
  - An agent can have a command refused when it only waits.
  - An agent can have a commit refused when its message has the wrong shape or credits Claude.
  - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
  - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
  - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
  - An agent can have a push to the development branch refused when it builds a design nobody accepted.
  - A reviewer can send work back to build when its Proof falls short.
  - An orchestrator can move a release to build once every thread it ships is approved and finished.
  - An agent can have a release refused when it ships work nobody finished checking.
  - An agent can have a Prompt refused when it is too long to survive compaction.
  - An agent can read how to make room in a Prompt when its length is refused.
  - An architect can let an agent other agents start read a project and never change it.
  - An architect can keep an agent other agents start off other machines, unless its file allows them.
  - An agent can trust that no Subagent changes the branch of the folder they share.
  - An agent can switch to any branch or tag by its name.
  - An agent can have a Module file or a design refused when it lacks a section.
  - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
  - A builder can commit a design in the shape it was accepted in, from any worktree.
  - An architect can keep working in their own browser while agents drive a headless one.
  - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
  - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
  - An agent can have a report to a person refused in another agent's task, and read where it belongs.
  - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
  - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
  - An agent can close a thread once that thread's work is on the development branch.
  - An agent can read which temporary folder its thread left on the disk when it closes the thread.
  - An agent can close a post once its work is finished, with no stage on it.
  - An agent can have a task refused when it is filed without saying how important it is.
  - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
+ - An agent can have a design or a build refused when nobody found the cause of its Problem.
```

### Precedent

none

### API

```diff
  require-design-sections
+   ### Cause under ## Problem, in the Skill's form
  require-accepted-verdicts-on-board-builds
+   ## Cause in the first post, except in a release
```

A design git already holds, and a thread already at build, stay as they are.

### Depends on

cmod's Board

## The managers' reviews, `parkerlabs`

### Capabilities

none

### Precedent

none

### API

`/risk-review` and `/operations-review`, in [prompts.md](prompts.md). Jarvis changes `/validating` and `/review-design`.

### Depends on

`packages/agents`

## Related work

Decisions: [0006](../../architecture/decisions/0006-every-process-copies-one-system.md), so this one copies Toyota's.
Designs: [a-design-shows-the-cause-off-and-on](../a-design-shows-the-cause-off-and-on/design.md). Its two runs move into the Skill. It refused a Skill that agents have to open by themselves, and here a check sends them.

## Overlaps

`/root-cause-analysis` owns what a root cause is, which `/debug`, `/remember`, `/retro`, `/validating`, the principle, and the template each say today.

## Plan

1. The trial runs, and the text changes until agents open the Skill and reach the decision.
2. The Skill and all changed lines go live together.
3. The two refusals go live.

## Verification

- `bun test` in `packages/rulebook` holds a design and a first post with a cause, without one, and in today's form, and a release.
- The trial gives the Skill six Problems as they stood before their fix. [trial.md](trial.md) holds each one with the answer that passes.

## Done when

- The trial's six answers are in the thread, each at its decision.
- Labeling a thread that has no cause `stage=build` is refused.
- Jordan approved the process and its Skill.

## Revisions

2. A cause counts only when a run of what the User was doing shows it. Nothing was refused.
1. The first design.
