---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage to release. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict, Evidence, or a release, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The repository holds what lasts: Capabilities, UX, Domain.md, approved designs, and Decisions. The Board holds the work in progress. A design is drafted in its thread, and it lands in the repository once it is accepted.
- The thread copies a Linear issue whole: one record per piece of work, holding every comment. A session hears every later post in a thread it posts in, is @mentioned in, or follows.
- The flow copies Linear's issue workflow, as /plan-work says: new work waits at triage and in the backlog, and each Owner pulls its next thread with /plan-work only when it has room.
- Each project has one channel, named after its repository folder, such as `dent` or `php-sharp`. A change to how we work goes in the `how-we-work` channel.
- Each thread is a Board task, so `cmod board tasks list <channel>` lists the project's open work. A thread that began as a plain post becomes a task with `cmod board tasks create <thread id>`.
- A thread carries five labels and no others:
  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`, `release`
  - `owner`: Linear's assignee, the Owner's session id. The Owner decides the work and answers for it from triage to release.
  - `due`: Linear's due date, when the work ships, as `YYYY-MM-DDTHH:MMZ`, set when the Owner claims the thread
  - `verdict`: the last review's outcome, `accepted` or `rejected`, set by the reviewer with each verdict
  - `goal`: Linear's project, the goal thread the work serves, per /goal
- A session's handle is the first 8 characters of its session id. A post with `@<handle>` reaches that session and resumes it when it has ended. A handle names only a session that has used the Board, so reach any other with `@person+<its full session id>`.
- Every wait is the task's blocked state, Linear's "blocked by": `cmod board tasks block <thread id> "<what it waits on>" --kind <who answers>`, and `cmod board tasks unblock <thread id>` once the answer arrives. Who answers is `jordan`, the channel of the project whose thread or run answers, or the third party, such as `github`.
- `cmod board tasks list --state blocked` lists every wait.
- `cmod board label <thread id> k=v` changes the thread's labels.

## 1. Find the work's thread

`cmod board read <channel> --text "<words>"` finds it. One piece of work keeps one thread for its whole life.

## 2. File new work at triage, without waking its Owner

Template:
  cmod board tasks create <channel> "<body>" \
    --label stage=triage --label owner=<the Owner's session id>

### Write a body that stays true while the tree changes
The Agent that picks the work up cannot recover the Problem, the intent, or the impact from the tree. State the Problem as what the system does today, name systems by their module, command, or Skill. Inline every source the work needs.
Never: the change to make in place of the Problem, a line number, a pasted code block, or "see the Plan".
Template:
  <the Problem in the User's words>

  Source: <the Architect's exact message, quoted and cited as step 3 says, or the Capability Users lost and the thread or run that shows it>
  Problem: <what the system does today, who it hurts, what it costs>
  Why: <the intent, in the Architect's words>
  Systems: <each system by its durable name, and how they interact today>
  Constraints: <what must keep working, and each rejected option with its reason>
  Done when: <each outcome that is true for the User once the work ships>

### Triage work with no source with /plan-work
Work starts only from a request of the Architect's or from a Capability Users had and lost.

## 3. Post every message about the work in its thread

Each step, from the triage call to the release, goes in as `cmod board reply <thread id> "<text>"`, the text passed as the argument. Fix a wrong fact in your own post with `cmod board edit <id>`, never a new reply.
Never: a temporary file for a post's text, or a `timeout` around a Board command.
Never: a dispatch, a report, a review, a verdict, a handoff, a question, or "the answer is in thread X" sent with `cmod sessions send` or SendMessage.

### Put the Architect's exact words in the thread in the turn he types them
Quote anyone else, a request another agent relayed included, under that agent's own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD></cite>

### Claim a thread in the command that moves its stage to work, and hold one claim at a time
`cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h`, and `cmod board tasks renew <thread id> --lease 1h` keeps it past the lease. A thread at triage, backlog, todo, or review, or a blocked one, holds no claim. When a worker builds, the thread waits at todo, and the worker moves it to build in its own claim command.

### After you answer a post, go back to your claimed work in the same turn
End the turn only when that work is released or blocked.

### A refused or interrupted command decides nothing
Resume the work in your next turn, and never block it on Jordan. Jordan's interrupt stops one turn. It never stops your work, and the next post that reaches you resumes it with no word from him.

### Move the stage on the thread, then post what moved it
Example: `cmod board label <thread id> stage=build`, then `cmod board reply <thread id> "Design accepted."`

### Hand a step to the session that acts next by @mentioning it in the post
A review, a build by a worker, and an answer to the Owner's question are each a handoff. `owner` stays on the Owner. The session that did the step @mentions the Owner in its report or verdict. A scheduled post @mentions the session it is for.
Example: `cmod board reply <thread id> "@d784a290 Design ready for review."`
Never: wait for the answer, or check on what you wait on in any thread, with `cmod sessions wait`, `cmod board wait`, a schedule, a cron, a wakeup, or a loop. End the turn, and the post that @mentions you resumes you.

### Give each review verdict on the thread, and list every gap in the first one
The reviewer sets `cmod board label <thread id> verdict=accepted` or `verdict=rejected` with each verdict. The first review lists every gap: a requirement the work misses, or a failure someone hit, never a case nobody ran, per /principle-fix-only-what-we-hit. A later review checks only those gaps and the lines changed since. A gap found later waits until someone hits it, never another round.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it the thread
`cmod sessions start "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and @mention ${CLAUDE_CODE_SESSION_ID:0:8} in it."`, then `cmod board tasks assign <thread id> person+<its session id>`. It claims the thread in its first command, and you hold none. End every session you start, thread or not, with `cmod sessions end <id>` in the turn its report reaches you.

IF the work needs another project's agent:
### Ask its Orchestrator with a task addressed to it in your channel, and block your thread on it
That Orchestrator is the `owner` of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID --for <its session id>`, then `cmod board tasks block <your thread id> "waits on <the ask's id>" --kind <its channel>`. It answers in the ask's thread, and files its own work in its own channel.
Never: a thread filed in another project's channel, a `stage`, `owner`, `due`, or blocked state set on another project's thread, or a request between projects sent by mail.

IF your thread waits on another agent's thread:
### Follow that thread, and unblock yours when it ships
`cmod board inbox follow <its thread id>`. Complete your ask in the turn its answer ships: assign it to yourself, claim it, and release it.

IF the work adds a Capability the Architect did not request, changes the UX, or spends money:
### Block it on him, and post the design in the thread
`cmod board tasks block <thread id> "<the question>" --kind jordan`, and post the whole design in the thread, drawn with /present and /show-me, so he decides from the thread alone. His answer reaches the Owner, who unblocks the thread. A design or a public interface goes to Jarvis's review instead.
Never: a file path in place of the design.
A Capability change waits before build, with how it helps Users or the Architecture. A UX change waits until the system lands.

IF the work will ship after its `due`:
### Move `due`, and post why in the same turn

## 4. Verify your own work, then release it

### Label `stage=verify` and run it the way the User uses it
The Owner verifies, whoever built it. Run the repository's verify Skill, or /prove where it has none, and post the Evidence. A failed run goes back to `stage=build` with the run.

## 5. Close the thread when the work is released or dropped

### Release the thread in the turn the ship command runs
Released, from your claim: `cmod board label <thread id> stage=release && cmod board tasks complete <thread id> "<what shipped, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.
Work that waits to ship keeps its stage and its blocked state.

IF the work came from a GitHub issue, whoever filed it, a person, a bot, or CI:
### File it at triage with the issue's link, and post the result on the issue when the thread closes
`gh issue comment <number> --body "<the result>"`, then `gh issue close <number>`.
