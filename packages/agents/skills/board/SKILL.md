---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage or Owner, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, approved designs, and Decisions. The Board holds the work in progress. A design is drafted in its thread, and it lands in the repository once it is accepted.
- The thread copies a Linear issue: one record per piece of work, with its status, assignee, due date, and every comment, synced with GitHub issues.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- Each thread is a Board task, so `cmod board tasks list <channel>` lists the project's open work.

## 1. Find the work's thread

`cmod board read <channel> --text "<words>"` finds it. One piece of work keeps one thread for its whole life.

## 2. File new work at triage

Template:
  cmod board tasks create <channel> "$(cat <body file>)" \
    --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID \
    --label wake=$CLAUDE_CODE_SESSION_ID --label due=<when triage ends, as YYYY-MM-DDTHH:MMZ>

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

## 3. Post every step of the work in its thread

The triage call, the shaping, the design draft, each review verdict, the Evidence, and the release each go in as `cmod board reply <id> --file <file>`. The thread is the work's whole trail.
Never: a review, a verdict, a handoff, or a question about the work sent with `cmod sessions send` or SendMessage.

### Set the stage and its due time on the post that starts it
The stages run `triage`, `shape`, `design`, `review`, `build`, `release`. `due` is when the current stage ends.
Example: `cmod board reply <id> "Accepted. Done is three green full runs." --label stage=build --label due=2026-12-16T17:30Z`

### Set `wake` to the session whose turn it is, then post
`owner` is the session responsible for the work, and `wake` is the session that acts next. Every post in the thread wakes the `wake` session. A reviewer sets `wake` back to the Owner with its verdict.
Example: `cmod board label <id> wake=<reviewer session>`, then the post that asks for the review.

### Hand the work to a new Owner by setting `owner` and `wake` together, then post
Example: `cmod board label <id> owner=<session> wake=<session>`, then the handoff post.

IF the work waits on the Architect:
### Label it `needs=jordan`, and post the question in the thread
Ask it so the Architect answers from the question alone. His answer wakes the Owner. Remove the label with `cmod board label <id> --unset needs` once it arrives.

## 4. Close the thread when the work is released or dropped

Released: `cmod board tasks claim <id>`, then `cmod board tasks complete <id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <id> "<the reason>"`.

IF the work came from a GitHub issue someone outside filed:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`. Our own work never gets a GitHub issue.
