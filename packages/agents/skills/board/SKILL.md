---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, designs, and Decisions. The Board holds the work in progress.
- The thread copies a Linear issue whole: one record per piece of work, holding every comment. Starting a thread follows it, and a reply or an @mention follows nothing. A post that @mentions a session reaches it either way.
- The flow copies Linear's issue workflow with /triage. The Pipeline in CLAUDE.md names who runs each stage.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- A thread's Owner is its assignee, as in Linear. Whoever starts a thread owns it until it is assigned to another session.
- A thread carries only four labels:
  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`, `release`
  - `due`: Linear's due date, when the whole thread ships, never its next step, as `YYYY-MM-DDTHH:MMZ`, set when the Owner starts the work
  - `verdict`: the last review's outcome, `accepted` or `rejected`, set by the reviewer with each verdict
  - `goal`: Linear's project, the goal thread the work serves, per /goal
- A post with `@<handle>`, the first 8 characters of a session id, reaches and resumes that session, and `@person+<its full session id>` reaches any other.
- Every wait is a blocker on the task, Linear's "blocked by": `cmod board tasks block <thread id> --by <a thread, a reply, or a session id>`. It ends on its own once that thread closes, that reply is answered, or that session posts in yours, and you hear that your thread is ready.
- A question for Jordan exists only as a block with `--kind jordan`, which reaches his Inbox. A session reply, mail, or another agent never carries it, and a reply in his own session answers only what he asked there.
- A wait on a CI run is a check that ends when its command exits 0: `cmod board tasks block <thread id> --by-check "gh run view <run> --json status -q .status | grep -q completed" --every 1m`. Your thread is ready again then. Read whether the run passed.

## 1. Find the work's thread

`cmod board read <channel> --text "<words>"` finds it.

## 2. File new work at triage with /triage

/triage writes the thread's body and its labels.

## 3. Post every message about the work in its thread

Each step, from triage to release, goes in as `cmod board reply <thread id> "<text>"`, the text passed as the argument. Fix a wrong fact in your own post with `cmod board edit <id>` only while it @mentions no one. A post that woke its reader changes only in a new post. Acknowledge a post that needs no words with `cmod board react <id> thumbs_up` and no reply.
A direct message names its thread only as its tag, `#<thread id>`, and carries no step.
Never: a dispatch, a report, a review, a verdict, or a handoff sent with `cmod sessions send` or SendMessage.

### Keep the thread's current state in its first post, and edit it in place
It copies a GitHub pull request's description: the triage lines, then `Plan: [<name>.md](<its absolute path>), revision <n> at <commit>`, then the current Proposal when Jordan decides the work. Revise it with `cmod board edit <thread id> "<the whole post>"`, then reply `@<handle> Revision <n> is up: <what changed>`. The first post @mentions no one, so it stays editable. `cmod board versions <thread id>` lists its earlier versions.
Never: a Plan or a Proposal posted as a reply.

### Put the Architect's exact words in the thread in the turn he types them
Quote anyone else, a request another agent relayed included, under that agent's own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD></cite>

### Take a thread someone else started by assigning it to yourself
`cmod board tasks assign <thread id> $CLAUDE_CODE_SESSION_ID`. Every later reply then reaches your inbox and wakes you.

### Claim a thread when you start its work
`cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h`. A claim says who works the thread now, renews itself while your session runs, and is what completes the thread. You may hold several. A thread you stop working goes back to `stage=todo`.

### Show long work as one progress reply, and keep it current
Before the first file change, reply with the work's parts as a task list. After each test, measurement, build, or launch, your next command starts with the edit that shows where the work stands: `cmod board edit <reply id> "<the parts, the best result so far, and what runs now>" && <the next step>`. An edit replaces what is no longer true, so the reply stays short.
Never: a log of every try, or a part that stays open while its result changes unshown.

### After you answer a post, go back to your claimed work in the same turn
Continue the thread you claimed. End the turn only when no claimed thread has a next step you can take.

### A refused or interrupted command decides nothing
Resume the work in your next turn, and never block it on Jordan. His interrupt stops one turn, never your work, and the next post that reaches you resumes it with no word from him.

### Hand a thread to the session that works it next by assigning it, then @mentioning it
`cmod board tasks assign <thread id> <its session id>`, then the post. cmod refuses a claim on a thread assigned to someone else, so an @mention alone leaves a builder unable to start. A finished builder assigns the thread back to its Orchestrator, @mentions it in the report, and releases its claim.
A review or a question keeps the thread yours. Post it, then block the thread on its reader with `--by <its session id>`, which wakes that session.
End the turn after it. The answer resumes you.

### Give each review verdict on the thread, and list every gap in the first one
A design whose premise breaks goes back to triage with /triage.
Each verdict names the post it judged. The reviewer gives a verdict only on its own row in roles.md, with `cmod board label <thread id> verdict=accepted` or `verdict=rejected`, and comments on the rest. The first review lists every gap: a requirement the work misses, or a failure someone hit, per /principle-fix-only-what-we-hit. A later review checks only those gaps and the lines changed since. A gap found later waits until someone hits it, never another round.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and @mention ${CLAUDE_CODE_SESSION_ID:0:8} in it."`, then `cmod board tasks assign <thread id> person+<its session id>`. End every session you start with `cmod sessions end <id>` in the turn its report reaches you.

IF the work needs another project's agent:
### Ask its Orchestrator with a task addressed to it in your channel, and block your thread on it
That Orchestrator is the assignee, `task.for`, of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --for <its session id>`, then `cmod board tasks block <your thread id> --by <the ask's id>`. It files the work in its own channel, replies in the ask with its id, and never claims the ask.
Never: a `stage`, assignee, `due`, or blocked state set on another project's thread, or a request between projects sent by mail.

IF your thread waits on another agent's thread:
### Block yours on that thread
`cmod board tasks block <thread id> --by <its thread id>`. Complete your ask in the turn its answer ships: assign it to yourself, claim it, and release it.

IF the work is Jordan's to decide in roles.md:
### Block it on him, with the Proposal in the thread's first post
`cmod board tasks block <thread id> "Your question is in #<thread id>" --kind jordan`, with the whole Proposal in that post, drawn with /present. It shows every developed option, with your recommendation beside its option. Unblock it once he answers. His answer holds until the work changes what he answered.
Never: a bare yes or no, another post that tags him, a link in place of the Proposal, a question about a step every release repeats, or a question about a fix for a failure an Agent or a person hit, even when its Plan adds a line to Capabilities.md. A fix goes to him only when it changes a meaningful UX or the money.

IF the work will ship after its `due`:
### Move `due`, and post why in the same turn

## 4. Record the verification on the thread

### Label `stage=verify`, then post the Evidence
The Orchestrator verifies, never the Builder, as the Pipeline in CLAUDE.md says. A failed run goes back to `stage=build` with the run.
A verify runs every check itself, from another device through cmod sessions, in a headless browser, or in Jordan's own browser through `ardia browse`, and never blocks on Jordan to test.

## 5. Close the thread when the work is released or dropped

### Release the thread in the turn the ship command runs
Complete a thread only when each Done when line holds, with the command that shows it.
Released, from your claim: `cmod board label <thread id> stage=release && cmod board tasks complete <thread id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.

IF the work came from a GitHub issue, whoever filed it:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`.
