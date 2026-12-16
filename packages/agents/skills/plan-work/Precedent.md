# Precedent

/plan-work copies Linear's issue workflow: https://linear.app/docs/configuring-workflows

- Linear's Triage, Backlog, and Todo are `triage`, `backlog`, and `todo`. Its In Progress is split into `design`, `review`, `build`, and `verify`, and its Done is `release`.
- Linear's assignee is `owner`, its agent delegate is `wake`, its due date is `due`, and its "blocked by" is the task's blocked state.
- Deviation: a backlog thread carries no `due` and no `wake`, and `todo` sets both <- moving to todo is the one event that wakes an Owner, so queued work never interrupts work in progress
- Deviation: each builder holds one thread in `build` or `verify` and one in `review` <- Linear sets no limit, and Kanban's limit keeps an agent from holding many threads in its Context
- Deviation: the backlog is ordered oldest first <- the Board has no priority field, and the project manager reorders it
