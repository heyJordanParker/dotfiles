# Remind Jordan of a question he left open

He gets one short reminder from the agent that asked, as a colleague sets a reminder on their own unanswered message in Slack.

## 1. Pick the time as you ask

Pick it by what stands still without his answer. A time in his night, in Europe/Sofia, moves to his morning.
`cmod board inbox snooze <thread id> --until <time>` starts your turn then. Run it after any `cmod board inbox done` on the thread, which ends a snooze.

IF another post on the thread wakes you first:
### Handle it, and set the time again while his answer is still open
That post ended the snooze.

## 2. When the time comes, check that the question still needs him

Read what he posted since, as /catch-up's first step says. When he answered it elsewhere, or it is no longer his to decide, delete it and go on with the work.

## 3. Remind him once, under the question

`cmod board reply <the question's id> "@[person] #question <one or two sentences: what waits for his answer>"`
Example: "@[person] #question The orders export stands still until you pick whether it keeps the address."
Never: the question or its Proposal repeated, or a second reminder.
