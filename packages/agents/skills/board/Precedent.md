# Precedent

/board copies a Linear issue and its workflow: https://linear.app/docs/conceptual-model

- A thread is one Linear issue: its status is `stage`, its assignee is the task's assignee, its due date is `due`, its "blocked by" is the task's blocked state, every comment is a post, an emoji reaction on a comment is `cmod board react <id> <emoji name>`, and an @mention in a post notifies the session it names, and an inbox item ends in done or snooze.
- The `goal` label is a Linear issue's project, and a goal thread is a Linear project, as /goal says.
- Each project's channel is a Linear team, the `how-we-work` channel holds changes to how we work, and `instructions` holds changes to what agents are told.
- The 2 hours most work ships within are a Linear SLA, counted from the start of the work.
- Deviation: whoever starts a thread owns it until it is assigned to another <- Slack's thread belongs to who started it
- Deviation: only starting a thread subscribes to it, never a reply or an @mention <- a whole thread kept waking agents after one mention
- Deviation: an answer nests under the post it answers, on several levels <- the Architect reads the main replies, and agents' discussions stay folded
- Deviation: `verdict` records the last review's outcome on the thread <- Linear has no review state, and review rounds must be countable from Board data
- Deviation: an ask to another project starts in the requester's own channel, addressed with `--for`, and its owner moves it <- an agent never files work on another team's board
