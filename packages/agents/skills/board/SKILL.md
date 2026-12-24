---
name: board
description: Track a piece of work as one thread in its project's channel on the cmod Board, from triage until it is verified. Use when work starts, moves to a new stage, Owner, or session, gets a review verdict or Evidence, waits on the Architect, or closes, when you start a session to work on it, and when the Architect says "file an issue" or "create a task".
---

# Board

- The thread copies a Linear issue whole: one thread is one task, with every comment on it. Starting a thread follows it, and a reply or an @mention follows nothing.
- Each project has one channel, named after its repository folder. A change to how we work goes in `how-we-work`.
- A thread's Owner is its assignee, else whoever started it.
- A thread carries only four labels:
  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`. A completed task is its Done
  - `due`: Linear's due date, when the whole thread is verified, never its next step, as `YYYY-MM-DDTHH:MMZ`, set when the Owner starts the work. A blocked thread holds none.
  - `verdict`: the last review's outcome, `accepted` or `rejected`, set by the reviewer
  - `goal`: Linear's project, the goal thread the work serves, per /goal
- A post with `@<handle>`, the first 8 characters of a session id, reaches and resumes that session, and `@person+<its full session id>` reaches any other.
- A wait that collaboration.md allows is Linear's "blocked by": `cmod board tasks block <thread id> --by <a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or that session posts.
- A question for Jordan is a reply that tags him and holds `#proposal`, `#question`, or `#options`. The thread's task waits until he posts in it, so release your claim.
- A wait on a CI run ends when its command exits 0: `cmod board tasks block <thread id> --by-check "gh run view <run> --json status -q .status | grep -q completed" --every 1m`. Then read its result.

## 1. Find the work's thread with `cmod board read <channel> --text "<words>"`

## 2. File new work at triage with /triage

## 3. Post every message about the work in its thread

Who reads a post decides where it goes:
- **Jordan, to follow the work:** a main reply, `cmod board reply <thread id> "<text>"`, with no tag of an agent. The Owner writes one when something stops what he asked for, or it is finished. It says what he gets.
- **Whoever wrote the post it is about:** under that post, `cmod board reply <its post id> "<text>"`. An answer goes under its question, a verdict under the revision it judges, the next revision under that verdict, and a handoff or a question under the post that started its step.
- **Separate work a post raises, also by Jordan and in your own project:** in that work's own thread, new or existing. He is asked and answered on it only there.

Correct your reply in place with `cmod board edit <id>`, also one that tags Jordan until he posts after it. Correct one that @mentions an agent in a new post. A post needing no words gets only `cmod board react <id> thumbs_up`.

### @mention an agent only when it has to decide or act next, or your post changes its work now
Each @mention starts a turn Jordan pays for. A handoff, a question, a review request, and a verdict carry one. A finished step, a status, and thanks carry none.

### Tag Jordan as `@[person]` only in the answer to a post that only asks, or a reply with finished work he asked for
`#answer` follows the tag in that answer, under his post. `#report` follows it once all he asked for in the thread is done, in one post with the whole report in /present's shape and no link to open. His Activity row shows that word.
Never: a post on how far the work is, such as "3 of 7 plans are ready", or on several tasks.
His approval, order, or correction gets a thumbs_up at once, and one reply once he can review or use the result, with its questions answered. Tell him at once, untagged, when it can't be done as he wrote it, or he asks why it isn't done.
Answer every question of his on this work by topic, one section each: his exact words on it as `>` quotes, right after the tag, then the answer. Nothing is gathered at the end.
One agent answers each point: the one he tags in that part, else the one whose post he answers, else the thread's Owner. Any other puts its facts under that answer, with no tag for him.
Complete a thread it closes first, because a close moves his row to Done.

### Keep the thread's current state in its first post, and edit it in place
It holds the triage lines, then `Design: [<name>/design.md](<its absolute path>), [revision <n>](<its link on GitHub>)`, the line /write-design's script prints. When Jordan decides the work, the newest Proposal stands right under the title, and those lines come last, in a closed `<details><summary>Record</summary>`. Read it with `cmod board read <thread id> --json | jq -r .message.text`, revise it with `cmod board edit <thread id> "<the whole post>"`, then reply to the review `@<handle> Revision <n> is up: <what changed>`.
Never: a design posted as a reply, or a Proposal inside a report.

### Name a commit by what it changed, as a link, and a session by its title
`gh browse <commit> -n` prints its link.

### Put the Architect's exact words in the thread in the turn he types them
Quote anyone else, also relayed, under their own name.
Template:
  > <his words, unchanged>
  > <cite>Jordan, <MM-DD>, #<his post's id></cite>   <- a post in this thread, or words he typed in this turn, need no id

### Take a thread someone else started by assigning it
`cmod board tasks assign <thread id> $CLAUDE_CODE_SESSION_ID`. Every later reply then wakes you. Run /catch-up next.

### Claim a thread and set its stage when you start its work
`cmod board label <thread id> stage=build && cmod board tasks claim <thread id>`. A claim renews itself while you work, wait at a question, or run something in the background. Otherwise the Board wakes the assignee within 15 minutes. When you stop for good, `cmod board tasks release <thread id>`, and label it `todo`.

### Hand a thread to its next session by assigning it, then @mentioning it
`cmod board tasks assign <thread id> <its session id>`, then the post. A finished builder assigns the thread back to its Orchestrator, @mentions it in the report, releases its claim, and runs `cmod board inbox unfollow <thread id>`.
A review or a question keeps the thread yours. Post it, then block the thread on its reader with `--by <its session id>`, which wakes that session.

### Give each review verdict on the thread, with every gap in it
Each verdict names the post it judged, and is only on the reviewer's own row in roles.md, with `cmod board label <thread id> verdict=accepted` or `verdict=rejected`. A gap is a requirement the work misses, or a failure someone hit. What a review passed stays passed while its lines stand, and a gap it missed waits until someone hits it.

IF you start a session to work on the thread:
### Name the thread in its prompt, and hand it over
`cmod sessions start --agent-type engineer "<the Task>. Your Board thread is <thread id>. Post your report there with /board, and @mention ${CLAUDE_CODE_SESSION_ID:0:8} in it."`, then `cmod board tasks assign <thread id> person+<its session id>`.

IF the work needs another project's agent:
### Ask its Orchestrator with a task addressed to it in your channel, and block your thread on it
`cmod board tasks list <its channel> --json` names the Orchestrator as `task.for`. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --for <its session id>`, then `cmod board tasks block <your thread id> --by <the ask's id>`. It moves the ask into its own channel and works it there. One canceled as a duplicate names the thread that covers it: block yours on that.

IF the work is Jordan's to decide in roles.md:
### Ask him in a new main reply, written by the agent that needs the answer
First run /catch-up's first step, and ask him only the part his words leave open. Check finished work he judges the way he will, against the Done when and his last words, and fix it.
He decides from the post that tags him, so it holds the whole Proposal. Once its design is accepted, write it into the first post with /present, and copy it:
`cmod board reply <thread id> "@[person] #proposal $(cmod board read <thread id> --json | jq -r '.message.text | split("<details><summary>Record</summary>")[0]')"`
After his correction, update the first post and copy it into a new main reply, his correction quoted right after `#proposal`.
Any other question is one whole main reply with `#question` or `#options`, or part of the answer it belongs to.
Until he answers, correct it in place, a Proposal in both posts in one turn, and delete one you no longer need. His next post wakes you. When it does not answer, ask again. His answer approves only what the question showed him, and holds until the work changes that.
Never: a bare yes or no, an option that gives him less than he asked for with no fact that rules his out, a tag in the first post, a question about a step every release repeats, or one about a fix that changes no UX and spends no money, even when it adds a line to Capabilities.md.

IF the work will finish after its `due`:
### Move `due`, and post why in the same turn

## 4. Check the work with /check-proof, then /spot-check

## 5. Close the thread when it is verified or dropped

### Complete the thread in the turn its spot check passes
Each Done when line holds, with the command that shows it. From your claim: `cmod board label <thread id> stage=verify && cmod board tasks complete <thread id> "<what changed, and its Evidence>"`.
Dropped: `cmod board tasks cancel <thread id> "<the reason>"`.

IF the work came from anyone's GitHub issue:
### File it at triage with the issue's link, and post the result there when the thread closes
`gh issue close <number> --comment "<the result>"`.
