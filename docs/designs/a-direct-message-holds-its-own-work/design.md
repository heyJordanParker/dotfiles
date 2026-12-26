# Jordan finds his request, the work on it, and its result in one place

## Request

> why the f*ck is my task, your task, and your report THREE different f*cking things @jarvis? organize your f*cking work.
> <cite>Jordan, 2026-12-26</cite>

- **"my task"** is the message he wrote in his direct message with Jarvis. It starts the work, and its reply links the thread.
- **"your task"** is the thread Jarvis filed. It becomes the one place for the work.
- **"your report"** was a new message in the direct message. It becomes a reply in that thread.

> Creating a thread for the task in the corresponding channel is smart.
> <cite>Jordan, 2026-12-26</cite>

The agent files his request as a thread, in the turn he writes.

> Putting the report OUTSIDE of that is retarded.
> <cite>Jordan, 2026-12-26</cite>

The report stands in that thread, and a report in a direct message is refused.

> Putting the reply outside of that is retarded.
> <cite>Jordan, 2026-12-26</cite>

Each answer about the work stands in that thread too.

> I post a DM → you create & reply with the triaged thread in the DM → all future work on that moves in the thread, exclusively; it's common sense
> <cite>Jordan, 2026-12-26</cite>

The reply under his message links the thread. Nothing else about the work is written in the direct message.

## Related requests

> it's very likely the DM should work like a private thread (not a bespoke duplication of all logic)
> <cite>Jordan, 2026-12-25</cite>

> I often have corrections & ideas to thow an agent & I shouldn't need to make the posts for them, I can just tell them to the agnet
> <cite>Jordan, 2026-12-25</cite>

> make sure you're making proper threads for work
> <cite>Jordan, 2026-12-26</cite>

The last one was about a message with several requests. Each of those still gets a thread of its own.

## Problem

Jordan asked Jarvis for one exploration in a direct message. The answer was a second message, the work a thread in another channel, and the report a third message. He then wrote in two of them about one request.

### Cause

1. Jarvis did what the Reference on direct messages says: a new message for the answer, a task in the project's channel, and a new message for the report.
2. That Reference says to report "in the direct message, in place of the thread". So the work stood in the thread, and its answer and its result beside it.

**Root cause:** the design of direct messages told an agent to answer and report there, while the work stands in a thread. Everywhere else, /board keeps a report in the thread of its work.
**Also causes:** an agent he tagged in another agent's conversation had no instruction that fitted.
**Proof:** the lines of the Reference, and the threads they made.
**Decided by:** the project manager, for /board's flow. Jordan's words above replace that part of the design he approved.

## Why

He opens one thread and finds everything about what he asked for.

## Goal

none

## Current state

He looks for an answer, a thread in a project's channel, and a report, and joins them himself.

## Solution

An agent files what he asks for as a thread, and replies to his message with it. From then on, everything about the work stands in that thread.

## User's perspective

He writes as he does today. The reply takes him to the thread, and he reads and answers everything else there.

## UX

1. He writes "Get a few one-shot agents to explore this in detail" to Jarvis.
2. Jarvis replies under it, "I filed it as" and the thread.
3. He opens the thread. Questions, answers, and the report stand there.

He asked for each of these. A message with several separate requests gets one reply that links a thread for each. A message that only asks something is answered under it. UX.md: none

## Architecture

```diff title="One request in a direct message"
 dm/<agent id>
   Jordan's message
+    the agent's reply, with the thread of the work
-  the agent's answer, a message of its own
-  the agent's report, a message of its own
 <project's channel>
   the thread of the work
     its triage lines, cause, and design
     reviews and handoffs
+    every question and answer on the work
+    the report
```

**The fault in today's Architecture:** the work and its report stand in two places. The boundary: a direct message is where he asks, and a thread is where work happens.

**Where a thread's record stands:** in its first post. Jordan also starts threads in a project's channel, and /board makes such a thread the task. His words stay as he wrote them, so on a thread he started it is the Owner's first reply. One function, `recordOf` in `lib/board.ts`, finds it for each check that reads the cause, the design, or the thread a part belongs to.

**The checks that refuse something:**
- `limit-reports-to-own-tasks` refuses a `#report` under a message in a direct message, and says that it belongs in the thread of the work.
- `block-jordan-mentions-on-board-posts` refuses a `#report` in a new message there.
- `require-design-links-on-review` and `require-accepted-verdicts-on-board-builds` read the record.

**The five questions**
1. Yes, Linear's issue, which /board already copies.
2. Yes.
3. One fact, that he asked for something. The thread's Source holds his message, with a link to it.
4. No. /board already keeps a report in the thread of its work.
5. Yes. The commands of every other thread hold the work.

**Decisions:** none

## The Prompts, `packages/agents`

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
 - An orchestrator can hand one builder several small threads at once.
 - A builder can test and push several small threads in one run.
 - A person can judge one Problem at a time.
 - A person can judge a design from its file alone.
 - A person can go from a design to the work and the Capabilities it touches.
 - A person can see in a design which system makes each decision.
 - A person can keep what they typed or made in everything an agent designs.
 - A person can see which thread a commit belongs to.
 - A person can follow a thread by its main replies.
 - A person can read one answer to each post they write.
+- A person can ask an agent for work in a direct message, get the thread of that work as its answer, and find all the rest of the work there.
 - An agent can keep working while something else is not ready.
 - A person can see why a thread stopped, and who moves it on.
 - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
 - A person can keep working at their Mac while agents test.
 - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
 - A person can read in a thread why its Problem happened, and what else has the same cause.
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

Linear in Slack: a request in a conversation becomes an issue, the reply links it, and the work stands in the issue.

### API

```diff title="/board, references/direct-message.md"
+# Answer a direct message
+
+A direct message is a channel of the Board, `dm/<agent id>`, with two members: Jordan and that agent. He writes there what he wants, with no thread to make. Each of his messages stands alone, and several topics run beside each other.
+Never: a message of your own beside his, a direct message you open yourself, or a label or a task on one.
+
+IF his message asks for work:
+### File its thread with /triage, and reply with that thread under his message
+Work is anything that takes more than an answer. His whole message, with its cite, is the Source. File it in your project's channel, `--for` the Orchestrator of the project that owns it, in the turn he writes. Then `cmod board reply <his message's id> "I filed it as @<thread id>."` is the only post about that work in the direct message.
+
+- Several separate pieces of work get a thread each, and that one reply links them all.
+- One order that several projects carry out is one thread of yours, blocked by an ask to each project, as /board says.
+- A message about work that already has a thread goes into that thread, in his words with their cite, and your reply links it.
+
+### Move everything after that reply in the work's thread, exclusively
+Questions, Proposals, answers about the work, reviews, and the `#report` stand there, as /board says for any thread. He opens one thread and finds all of it.
+Example: he writes "the total on the usage page is wrong, it counts deleted accounts". You reply with the thread you filed, and the report that the total is right stands in that thread.
+Never: a report or a question about the work under his message.
+
+IF his message only asks something:
+### Answer it under his message with `cmod board reply <its id> "@[person] #answer <the answer>"`
+
+IF he tags you in his direct message with another agent:
+### Do the same for what he wrote to you, under that message
+The other agent answers what he wrote to it.
+
+IF his message answers your question:
+### Take it as the answer to the question it names in `answers`
+When it names your question and says nothing about it, ask again.
```

### Depends on

- cmod's Board
- the checks in `packages/rulebook`

## The checks, `packages/rulebook`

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
 - An orchestrator can release the finished part of a thread that is still open, once the release's first post names that thread.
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
 - An agent can answer a person in a direct message.
-- An agent can have a report to a person refused in another agent's task, and read where it belongs.
+- An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
 - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
 - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
 - A person can trust that a late thread on the Board is late because of its Owner.
 - An agent can close a thread once that thread's work is on the development branch.
 - An agent can read which temporary folder its thread left on the disk when it closes the thread.
 - An agent can close a post once its work is finished, with no stage on it.
 - An agent can have a task refused when it is filed without saying how important it is.
 - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
 - An agent can have a design or a build refused when nobody found the cause of its Problem.
 - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
```

### Precedent

Linear, as the flow they hold agents to.

### API

None. The rules are rulebook's config, and nothing calls them.

### Depends on

- rulebook, which runs the checks
- cmod's Board: `Board.thread`, `Board.threads`, `Board.tasksList`, and `Board.inboxItems`

## Related work

Decisions: none

Designs: none

Other projects:
- **cmod:** its `sessions.md` rule tells an agent to answer a direct message with a new message. It has to say a reply under his message.

## Overlaps

cmod's `sessions.md` rule also says how an agent answers a direct message. cmod changes that line.

## Verification

- `packages/rulebook/tests/direct-messages.sh` sends a report, an answer, and a link under a real message of his. Only the report is refused, and the same report passes in the thread of the work.
- `packages/rulebook/tests/jordan-mentions.sh` refuses a report in a new direct message.
- `packages/rulebook/tests/design-links.sh` hands over threads Jordan started. It passes only with the design and the cause in the Owner's first reply.
- `packages/rulebook/tests/build-verdicts.sh` gives the same results as before.
- The Prompts are judged on Jordan's next requests in direct messages, which the project manager reads in the walk of the Board.

## Done when

Jordan asks an agent for one thing in a direct message. The reply links its thread, and every later post about it, the report included, stands in that thread.

## Revisions

- 1: the first version, where his message became the task itself.
- 2: the thread of the work holds everything, as Jordan then said.
