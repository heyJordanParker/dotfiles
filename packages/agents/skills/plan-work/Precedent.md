# Precedent

/plan-work copies Linear's issue workflow: https://linear.app/docs/configuring-workflows

- Linear's Triage, Backlog, and Todo are `triage`, `backlog`, and `todo`. Its In Progress is split into `design`, `review`, `build`, and `verify`, and its Done is `release`.
- Linear's assignee is `owner`, its due date is `due`, its "blocked by" is the task's blocked state, and an @mention in a comment notifies the session it names.
- Deviation: `due` is set when the Owner starts the thread, never in triage, backlog, or todo <- queued work carries no date its Owner never chose
- Deviation: each builder holds one thread in `build` or `verify` and one in `review` <- Linear sets no limit, and Kanban's limit keeps an agent from holding many threads in its Context
- Deviation: the backlog is ordered oldest first <- the Board has no priority field, and the project manager reorders it
