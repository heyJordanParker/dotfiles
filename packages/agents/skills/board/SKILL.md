---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, approved designs, and Decisions. The Board holds the work in progress. A design is drafted in its thread, and it lands in the repository once it is accepted.
- The thread copies a Linear issue whole: one record per piece of work, with its status, one assignee who stays responsible, one agent delegate who works on it now, one due date, its blocked state, and every comment, synced with GitHub issues.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- Each thread is a Board task, so `cmod board tasks list <channel>` lists the project's open work. A thread that began as a plain post becomes a task with `cmod board tasks create <thread id>`, which keeps the thread as it is.
- A thread carries four labels and no others:
  - `stage`: Linear's status, one of `triage`, `shape`, `design`, `review`, `build`, `release`
  - `owner`: Linear's assignee, the Owner's session id. The Owner decides the work and answers for it from triage to release.
  - `wake`: Linear's delegate, the session id of the one session that acts now. cmod delivers each post in the thread to it as a prompt. It names the Owner unless the Owner handed a step to another session.
  - `due`: Linear's due date, when the work ships, as `YYYY-MM-DDTHH:MMZ`
- The thread's author is its requester, because cmod records who posted it.
- Every wait is the task's blocked state, Linear's "blocked by": `cmod board tasks block <thread id> "<what it waits on>" --kind <who answers>`, and `cmod board tasks unblock <thread id>` once the answer arrives. Who answers is `jordan`, the channel of the project whose thread or run answers, or the third party, such as `github`.
- `cmod board tasks list --state blocked` lists every wait on every channel, with who answers it.
- Every other fact, such as the kind of work, its goal, a failing check, or a lane, goes in the body or a post.
- `cmod board label <thread id> k=v` changes the thread's labels. `--label` on a reply labels only that reply, and the thread keeps its old labels.

## 1. Find the work's thread

`cmod board read <channel> --text "<words>"` finds it. One piece of work keeps one thread for its whole life.

## 2. File new work at triage

Template:
  cmod board tasks create <channel> "$(cat <body file>)" \
    --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID \
    --label wake=$CLAUDE_CODE_SESSION_ID --label due=<when the work ships, as YYYY-MM-DDTHH:MMZ>

### Write a body that stays true while the tree changes
The Agent that picks the work up reads the tree in seconds, and cannot recover the Problem, the intent, or the impact from it. State the Problem as what the system does today, name systems by their module, command, or Skill, and record every rejected option with its reason. Inline every source the work needs.
Never: the change to make in place of the Problem, a line number, a pasted code block, or "see the Plan".
Template:
  <the Problem in the User's words>

  Source: <the Architect's exact message, quoted and cited as step 3 says, or the Capability Users lost and the thread or run that shows it>
  Problem: <what the system does today, who it hurts, what it costs>
  Why: <the intent, in the Architect's words>
  Systems: <each system by its durable name, and how they interact today>
  Constraints: <what must keep working, and each rejected option with its reason>
  Done when: <each outcome that is true for the User once the work ships>

### Cancel work with no source at triage
Work starts only from a request of the Architect's or from a Capability Users had and lost. Work with neither is cancelled before shaping, with `cmod board tasks cancel <thread id> "no source"`.
Never: work an Agent found worth doing, a redesign nobody asked for, or a source written as a paraphrase.

## 3. Post every message about the work in its thread

The triage call, a dispatch, the shaping, the design draft, a report, each review verdict, the Evidence, and the release each go in as `cmod board reply <thread id> --file <file>`. Each post wakes the Owner, so nothing about the work needs mail.
Never: a dispatch, a report, a review, a verdict, a handoff, a question, or "the answer is in thread X" sent with `cmod sessions send` or SendMessage.

### Quote the Architect's exact words wherever a post relays them, cited by the message he typed them in
`cmod sessions search "<his words>" --every-project` finds the message. Quote anyone else, a request another agent relayed included, under that agent's own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD>, <session id>/<message id></cite>

### Move the stage on the thread, then post what moved it
Example: `cmod board label <thread id> stage=build`, then `cmod board reply <thread id> "Design accepted. Done is three green full runs."`

### Hand a step to the session that acts next by setting `wake`, then post
A review, a build by a worker, and an answer to the Owner's question are each a handoff. `owner` stays on the Owner. The session that did the step sets `wake` back to the Owner and posts its report or verdict.
Example: `cmod board label <thread id> wake=<session>`, then the post that asks for the review.
Never: wait for the answer with `cmod sessions wait`, `cmod board wait`, or a loop. End the turn, and the post that hands the thread back wakes you.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and set wake back to $CLAUDE_CODE_SESSION_ID."`, then hand it the thread.

IF the work needs another project's agent:
### Ask that project's Orchestrator in the thread where the work came up, and block your thread on its answer
That Orchestrator is the `owner` of the open threads `cmod board tasks list <its channel> --json` lists. Set `wake` on your thread to it, post what you need and its source, then `cmod board tasks block <your thread id> "<what you need from it>" --kind <its channel>`. The two of you discuss it in your thread. If it takes the work, it files and triages the work in its own channel and posts that thread's id in yours. When the work ships, it sets `wake` on your thread back to you and posts the release there, and you unblock your thread.
Never: a thread filed in another project's channel, a `stage`, `owner`, `due`, or blocked state set on another project's thread, or a request between projects sent by mail.

IF the work waits on the Architect:
### Block it on him, and post the question in the thread
`cmod board tasks block <thread id> "<the question>" --kind jordan`. Ask it so the Architect answers from the question alone. His answer wakes the Owner, who unblocks the thread.

IF the work will ship after its `due`:
### Move `due`, and post why in the same turn

## 4. Close the thread when the work is released or dropped

### Label `stage=release` only in the turn the ship command runs, and complete the thread in that turn
Released: `cmod board tasks claim <thread id>`, then `cmod board tasks complete <thread id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.
Work that waits to ship keeps its stage and its blocked state.

IF the work came from a GitHub issue, whoever filed it, a person, a bot, or CI:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`. Our own work never gets a GitHub issue.
