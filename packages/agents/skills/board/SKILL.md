---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage or Owner, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, approved designs, and Decisions. The Board holds the work in progress. A design is drafted in its thread, and it lands in the repository once it is accepted.
- The thread copies a Linear issue whole: one record per piece of work, with its status, one assignee, one due date, and every comment, synced with GitHub issues.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- Each thread is a Board task, so `cmod board tasks list <channel>` lists the project's open work.
- A thread carries five labels and no others:
  - `stage`: Linear's status, one of `triage`, `shape`, `design`, `review`, `build`, `release`
  - `owner`: Linear's assignee, the session id of the one session that acts next
  - `wake`: always the same session id as `owner`, because cmod delivers each post in the thread to the `wake` session as a prompt
  - `due`: Linear's due date, when the work ships, as `YYYY-MM-DDTHH:MMZ`
  - `needs=jordan`: only while the work waits on the Architect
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

  Problem: <what the system does today, who it hurts, what it costs>
  Why: <the intent, in the Architect's words>
  Systems: <each system by its durable name, and how they interact today>
  Constraints: <what must keep working, and each rejected option with its reason>
  Done when: <each outcome that is true for the User once the work ships>

## 3. Post every message about the work in its thread

The triage call, a dispatch, the shaping, the design draft, a report, each review verdict, the Evidence, and the release each go in as `cmod board reply <thread id> --file <file>`. Each post wakes the Owner, so nothing about the work needs mail.
Never: a dispatch, a report, a review, a verdict, a handoff, a question, or "the answer is in thread X" sent with `cmod sessions send` or SendMessage.

### Move the stage on the thread, then post what moved it
Example: `cmod board label <thread id> stage=build`, then `cmod board reply <thread id> "Design accepted. Done is three green full runs."`

### Hand the work to the session that acts next by setting `owner` and `wake` together, then post
A review, a build by a worker, and an answer to the Owner's question are each a handoff. The reviewer hands the thread back with its verdict.
Example: `cmod board label <thread id> owner=<session> wake=<session>`, then the post that asks for the review.
Never: wait for the answer with `cmod sessions wait`, `cmod board wait`, or a loop. End the turn, and the post that hands the thread back wakes you.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and hand it back to $CLAUDE_CODE_SESSION_ID."`, then hand it the thread.

IF the work waits on the Architect:
### Label it `needs=jordan`, and post the question in the thread
Ask it so the Architect answers from the question alone. His answer wakes the Owner. Remove the label with `cmod board label <thread id> --unset needs` once it arrives.

IF the work will ship after its `due`:
### Move `due`, and post why in the same turn

## 4. Close the thread when the work is released or dropped

Released: `cmod board tasks claim <thread id>`, then `cmod board tasks complete <thread id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.

IF the work came from a GitHub issue someone outside filed:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`. Our own work never gets a GitHub issue.
