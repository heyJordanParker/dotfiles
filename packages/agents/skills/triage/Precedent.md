# Precedent

/triage copies Linear's issue workflow: https://linear.app/docs/configuring-workflows

- Linear's Triage, Backlog, and Todo are `triage`, `backlog`, and `todo`. Its In Progress is split into `design`, `review`, `build`, and `verify`, and its Done is the completed task.
- Linear's assignee is the task's assignee, its due date is `due`, its "blocked by" is the task's blocked state, and an @mention in a comment notifies the session it names.
- Deviation: `due` is set when the Owner starts the thread, never in triage, backlog, or todo <- queued work carries no date its Owner never chose
- Linear's priority is the label `priority`. An agent sets it when it files the thread, and the Architect corrects it.

A batch of small threads copies the Rust project's rollups: https://forge.rust-lang.org/release/rollups.html

- Small approved pull requests are tested and merged together, and each stays a pull request of its own. A batch does the same with threads.
- The pull request that breaks a rollup is thrown out, and the rollup goes on without it. /build does the same with a thread.
