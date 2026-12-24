---
name: principle-work-backwards
description: "Apply before you propose, plan, or build anything. Name the concrete User and what they get, then decide everything else from there, copying Amazon's Working Backwards."
user-invocable: false
---

# Work Backwards from the User

Software lives only while Users value it enough to pay for it. Work that starts from the code serves no one by accident. So every Proposal, design, and build starts from a concrete User and what they get, as Amazon's Working Backwards does.

- Name a concrete User, such as "a coach who sells a course through Dent". "The user" names no one.
- Answer what their Problem or opportunity is.
- Answer what the most important benefit is.
- Answer how you know what they need, with Evidence, never a guess.
- Answer what the experience looks like, as the User sees it.
- Then take each screen, and each thing on it, and stand where the User stands when they meet it: what they are in the middle of doing, what they need there, and what they do next. Show them that. Leave out what only the system needs, such as its own name for a thing.
- Decide the Capabilities, the UX, and the Architecture from those answers.

Example: a shop owner who writes an invoice reads it as the buyer will, so a line shows $1,200, and the formula behind it opens only when they press it.
Example: a backend refactor lets one tenant own many Sites through the API, the UI still shows one Site, and every tenant keeps the Site created for them automatically.

Related: principle-api-first, principle-only-excellent-ux, principle-dont-break-userspace.
