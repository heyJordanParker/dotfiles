# Precedent

/board copies a Linear issue and its workflow: https://linear.app/docs/conceptual-model

- A thread is one Linear issue: its status is `stage`, its assignee is `owner`, its due date is `due`, its "blocked by" is the task's blocked state, every comment is a post, and an @mention in a post notifies and subscribes the session it names.
- The `goal` label is a Linear issue's project, and a goal thread is a Linear project, as /goal says.
- Each project's channel is a Linear team, and the `how-we-work` channel holds changes to how we work.
- Deviation: `verdict` records the last review's outcome on the thread <- Linear has no review state, and review rounds must be countable from Board data
- Deviation: a wait on another agent's thread pings it every hour with a Board schedule <- an agent forgets a wait between turns, and Linear's reminders reach a person
- Deviation: an ask to another project is a task in the requester's own channel, addressed with `--for` <- an agent never files work on another team's board
