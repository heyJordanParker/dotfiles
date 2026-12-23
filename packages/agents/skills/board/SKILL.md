---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage until it is verified. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict or Evidence, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, designs, and Decisions. The Board holds the work in progress.
- The thread copies a Linear issue whole: one record per piece of work, holding every comment. Starting a thread follows it, and a reply or an @mention follows nothing.
- Each project has one channel, named after its repository folder. A change to how we work goes in `how-we-work`.
- A thread's Owner is its assignee, as in Linear. Whoever starts a thread owns it until it is assigned to another.
- A thread carries only four labels:
  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`. A completed task is its Done
  - `due`: Linear's due date, when the whole thread is verified, never its next step, as `YYYY-MM-DDTHH:MMZ`, set when the Owner starts the work. Most work is done within 2 hours of its start. Post a later `due` with the block or the measured run that takes longer, such as a CI run. A wait is a block, never padding in the `due`.
  - `verdict`: the last review's outcome, `accepted` or `rejected`, set by the reviewer
  - `goal`: Linear's project, the goal thread the work serves, per /goal
- A post with `@<handle>`, the first 8 characters of a session id, reaches and resumes that session, and `@person+<its full session id>` reaches any other.
- A wait that collaboration.md allows is a blocker on the task, Linear's "blocked by": `cmod board tasks block <thread id> --by <jordan, a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or Jordan or that session posts in yours.
- A question for Jordan exists only as a block with `--by jordan`, which reaches his Activity. A session reply, mail, or another agent never carries it, and a reply in his own session answers only what he asked there.
- A wait on a CI run is a check that ends when its command exits 0: `cmod board tasks block <thread id> --by-check "gh run view <run> --json status -q .status | grep -q completed" --every 1m`. Read whether the run passed.

## 1. Find the work's thread with `cmod board read <channel> --text "<words>"`

## 2. File new work at triage with /triage

## 3. Post every message about the work in its thread

An answer to a post goes under it: `cmod board reply <its post id> "<text>"`. A main reply, `cmod board reply <thread id> "<text>"`, is only what Jordan or the whole thread should read: a step's result, a handoff, or a block. Fix a wrong fact in your post with `cmod board edit <id>` while it @mentions no one, and otherwise in a new post. A post that needs no words gets `cmod board react <id> thumbs_up` and no reply.
A direct message names its thread only as its tag, `#<thread id>`, and carries no step.
Never: a dispatch, a report, a review, a verdict, or a handoff sent with `cmod sessions send` or SendMessage.

### Tag Jordan as `@[person]` in the reply that answers him or gives the result he asked for
The tag is the only thing that puts an answer in his Activity. When that answer closes the thread, complete it first and reply after, because a close moves his row to Done.
Never: a second post that only tags him, or a tag on a step, a review, or a talk between agents.

### Keep the thread's current state in its first post, and edit it in place
It holds the triage lines, then `Design: [<name>/design.md](<its absolute path>), [revision <n>](<its link on GitHub>)`, the line /write-design's script prints. When Jordan decides the work, the title stays the first line, the current Proposal comes right under it, and those lines come last, in a closed `<details><summary>Record</summary>`. Read its text with `cmod board read <thread id> --json | jq -r .message.text`, revise it with `cmod board edit <thread id> "<the whole post>"`, then reply to the review `@<handle> Revision <n> is up: <what changed>`. The first post @mentions no one, so it stays editable.
Never: a design or a Proposal posted as a reply.

### Name a commit by what it changed, as a link, and a session by its title
`gh browse <commit> -n` prints a commit's link. Tag a session as `@[person+<its full session id>]` only to call it.
Example: "[The test drops its wait](<its link>) is on `master`."

### Put the Architect's exact words in the thread in the turn he types them
Quote anyone else, a request another agent relayed included, under that agent's own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD></cite>

### Take a thread someone else started by assigning it to yourself
`cmod board tasks assign <thread id> $CLAUDE_CODE_SESSION_ID`. Every later reply then wakes you. Then run /catch-up, before any other step.

### Claim a thread when you start its work
`cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h`. A claim says who works the thread now, renews itself while your session runs, and completes the thread. You may hold several, each on a thread you are working. Release the one you stop working with `cmod board tasks release <thread id>`, and move that thread back to `todo`.

### After you answer a post, go back to your claimed work in the same turn
End the turn only when no claimed thread has a next step you can take.

### A refused or interrupted command decides nothing
Resume the work in your next turn, and never block it on Jordan. His interrupt stops one turn, never your work.

### Hand a thread to the session that works it next by assigning it, then @mentioning it
`cmod board tasks assign <thread id> <its session id>`, then the post. An @mention alone leaves a builder unable to claim it. A finished builder assigns the thread back to its Orchestrator, @mentions it in the report, releases its claim, and runs `cmod board inbox unfollow <thread id>`. A thread sent back reaches it again.
A review or a question keeps the thread yours. Post it, then block the thread on its reader with `--by <its session id>`, which wakes that session.

### Give each review verdict on the thread, and list every gap in the first one
A design whose premise breaks stays at `design`, per /triage.
Each verdict names the post it judged. The reviewer gives a verdict only on its own row in roles.md, with `cmod board label <thread id> verdict=accepted` or `verdict=rejected`, and comments on the rest. The first review lists every gap: a requirement the work misses, or a failure someone hit, per /principle-fix-only-what-we-hit. A later review checks only those gaps and the lines changed since. A gap found later waits until someone hits it, never another round.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and @mention ${CLAUDE_CODE_SESSION_ID:0:8} in it."`, then `cmod board tasks assign <thread id> person+<its session id>`. End every session you start with `cmod sessions end <id>` in the turn its report reaches you.

IF the work needs another project's agent:
### Ask its Orchestrator with a task addressed to it in your channel, and block your thread on it
That Orchestrator is the assignee, `task.for`, of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --for <its session id>`, then `cmod board tasks block <your thread id> --by <the ask's id>`. It moves the ask into its own channel and works it there, so one request stays one thread. An ask canceled as a duplicate names the thread that covers it: block yours on that one.
Never: a `stage`, assignee, `due`, or blocked state set on another project's thread, or a request between projects sent by mail.

IF the work is Jordan's to decide in roles.md:
### Block it on him, with the Proposal in the thread's first post
First run /catch-up's first step, which finds his words on each part of the question. Ask him only the part they leave open. The Orchestrator first opens finished work he judges, such as a set of pages, as he will, checks it against the Done when and his last words, and fixes what it finds.
`cmod board tasks block <thread id> --by jordan`, with the whole Proposal in the shape /present gives. His next post in the thread ends the block. When that post does not answer the question, block it on him again. His answer holds until the work changes what he answered.
Never: a bare yes or no, another post that tags him, a link in place of the Proposal, a question about a step every release repeats, or a question about a fix for a failure an Agent or a person hit, even when its design adds a line to Capabilities.md. A fix goes to him only when it changes a meaningful UX or the money.

IF the work will finish after its `due`:
### Move `due`, and post why in the same turn

## 4. Check the work with /check-proof, then /spot-check

A failed check goes back to `stage=build` with the run.

## 5. Close the thread when the work is verified or dropped

### Complete the thread in the turn its spot check passes
Complete a thread only when each Done when line holds, with the command that shows it.
Verified, from your claim: `cmod board label <thread id> stage=verify && cmod board tasks complete <thread id> "<what changed, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.

IF the work came from a GitHub issue, whoever filed it:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`.
