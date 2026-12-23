---
name: principle-dont-break-userspace
description: "Apply when a change touches something Users already rely on. Keep every Capability they have and every way they reach it, copying the Linux kernel's \"we do not break userspace\"."
user-invocable: false
---

# Don't Break Userspace

Users pay for the Capabilities they rely on. A change that removes one loses Users, however clean the code gets. The Linux kernel's rule is "we do not break userspace", and it holds here.

- Before you change anything, find every Capability it touches and every way Users reach it today: each screen, control, filter, shortcut, and state in UX.md and in the running app.
- Keep each one working, with the data Users already have.
- Migrate existing data into the new shape instead of dropping it.
- Treat a regression in a Capability Users rely on as a failed change, never as a tradeoff.
- A Capability or a piece of UX goes only when the Architect ordered it gone, or saw what takes its place and approved it. That holds for a fix, an optimization, and a rebuild too.

Example: a backend refactor lets one tenant own many Sites, and every tenant keeps the Site created for them automatically.

Related: principle-good-architecture-deletes, principle-work-backwards.
