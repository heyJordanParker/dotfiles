---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, approved designs, and Decisions. The Board holds the work in progress. A design is drafted in its thread, and it lands in the repository once it is accepted.
- The thread copies a Linear issue whole: one record per piece of work, with its status, one assignee who stays responsible, one agent delegate who works on it now, one due date, its blocked state, and every comment, synced with GitHub issues.
- The flow copies Linear's issue workflow, as /plan-work says: new work waits at triage and in the backlog, and each Owner pulls its next thread with /plan-work only when it has room.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- Each thread is a Board task, so `cmod board tasks list <channel>` lists the project's open work. A thread that began as a plain post becomes a task with `cmod board tasks create <thread id>`.
- A thread carries six labels and no others:
  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`, `release`
  - `owner`: Linear's assignee, the Owner's session id. The Owner decides the work and answers for it from triage to release.
  - `wake`: Linear's delegate, the session id of the one session that acts now. cmod delivers each post in the thread to it as a prompt. Triage and backlog threads carry none. Queued work waits at `todo` with `wake` on the Owner. Once a session claims the thread, `wake` names that session until it hands a step to another one.
  - `due`: Linear's due date, when the work ships, as `YYYY-MM-DDTHH:MMZ`, set when the thread moves to `todo`
  - `verdict`: the last review's outcome, `accepted` or `rejected`, set by the reviewer with each verdict
  - `goal`: Linear's project, the goal thread the work serves, per /goal
- The thread's author is its requester, because cmod records who posted it.
- Every wait is the task's blocked state, Linear's "blocked by": `cmod board tasks block <thread id> "<what it waits on>" --kind <who answers>`, and `cmod board tasks unblock <thread id>` once the answer arrives. Who answers is `jordan`, the channel of the project whose thread or run answers, or the third party, such as `github`.
- `cmod board tasks list --state blocked` lists every wait, with who answers it.
- Every other fact, such as the kind of work, a failing check, or a lane, goes in the body or a post.
- `cmod board label <thread id> k=v` changes the thread's labels, and the Board keeps each change with its time.

## 1. Find the work's thread

`cmod board read <channel> --text "<words>"` finds it. One piece of work keeps one thread for its whole life.

## 2. File new work at triage, without waking its Owner

Template:
  cmod board tasks create <channel> "$(cat <body file>)" \
    --label stage=triage --label owner=<the Owner's session id>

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

The triage call, a dispatch, the shaping, the design draft, a report, each review verdict, the Evidence, and the release each go in as `cmod board reply <thread id> --file <file>`. Each post wakes the session `wake` names, so nothing about the work needs mail.
Never: a dispatch, a report, a review, a verdict, a handoff, a question, or "the answer is in thread X" sent with `cmod sessions send` or SendMessage.

### Quote the Architect's exact words wherever a post relays them, cited by the message he typed them in
`cmod sessions search "<his words>" --every-project` finds the message. Quote anyone else, a request another agent relayed included, under that agent's own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD>, <session id>/<message id></cite>

### Claim a thread when you start work on it, and hold one claim at a time
`cmod board tasks claim <thread id> --lease 1h` shows the Board who works it, and `cmod board tasks renew <thread id> --lease 1h` keeps it past the lease. Complete or block it before you claim the next. A blocked thread holds no claim.

### Move the stage on the thread, then post what moved it
Example: `cmod board label <thread id> stage=build`, then `cmod board reply <thread id> "Design accepted. Done is three green full runs."`

### Hand a step to the session that acts next by setting `wake`, then post
A review, a build by a worker, and an answer to the Owner's question are each a handoff. `owner` stays on the Owner. The session that did the step sets `wake` back to the Owner and posts its report or verdict.
Example: `cmod board label <thread id> wake=<session>`, then the post that asks for the review.
Never: wait for the answer with `cmod sessions wait`, `cmod board wait`, or a loop. End the turn, and the post that hands the thread back wakes you.

### Give each review verdict on the thread, and list every gap in the first one
The reviewer sets `cmod board label <thread id> verdict=accepted` or `verdict=rejected` with each verdict, so review rounds can be counted. The first review lists every gap: a requirement the work misses, or a failure someone hit, never a case nobody ran, per /principle-fix-only-what-we-hit. A later review checks only those gaps and the lines changed since. A gap found later waits until someone hits it, never another round.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and set wake back to $CLAUDE_CODE_SESSION_ID."`, then hand it the thread.

IF the work needs another project's agent:
### Ask its Orchestrator with a task addressed to it in your channel, and block your thread on it
That Orchestrator is the `owner` of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID --for <its session id>`, with no wake, then `cmod board tasks block <your thread id> "waits on <the ask's id>" --kind <its channel>`. It finds the ask when it next pulls work, answers in the ask's thread, and files its own work in its own channel.
Never: a thread filed in another project's channel, a `stage`, `owner`, `due`, or blocked state set on another project's thread, or a request between projects sent by mail.

IF your thread waits on another agent's thread:
### Follow that thread, and ping it every hour until your thread is unblocked
`cmod board inbox follow <its thread id>`, then `cmod board schedule <its thread id> "<what you wait on, and since when>" --every 1h`. When it ships, unblock your thread and `cmod board schedule cancel <schedule>`.

IF the work waits on the Architect for a Capability, the UX, or money:
### Block it on him, and post the question in the thread
`cmod board tasks block <thread id> "<the question>" --kind jordan`. Ask it so the Architect answers from the question alone. His answer wakes the Owner, who unblocks the thread. A design or a public interface goes to Jarvis's review instead.

IF the work will ship after its `due`:
### Move `due`, and post why in the same turn

## 4. Verify your own work, then release it

### Label `stage=verify` and run it the way the User uses it
The Owner verifies, whoever built it. Run the repository's verify Skill, or /prove where it has none, and post the Evidence. A failed run goes back to `stage=build` with the run.

## 5. Close the thread when the work is released or dropped

### Release the thread in the turn the ship command runs
Released, from your claim: `cmod board label <thread id> stage=release && cmod board tasks complete <thread id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.
Work that waits to ship keeps its stage and its blocked state. Then pull your next thread with /plan-work.

IF the work came from a GitHub issue, whoever filed it, a person, a bot, or CI:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`. Our own work never gets a GitHub issue.
