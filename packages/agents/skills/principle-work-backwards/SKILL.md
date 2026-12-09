---
name: principle-work-backwards
description: "Apply before you propose, plan, or build anything. Name the concrete User and what they get, then decide everything else from there, copying Amazon's Working Backwards."
user-invocable: false
---

# Work Backwards from the User

Software lives only while Users value it enough to pay for it. Work that starts from the code serves no one by accident. So every Proposal, Plan, and build starts from a concrete User and what they get, as Amazon's Working Backwards does.

- Name a concrete User, such as "a coach who sells a course through Dent". "The user" names no one.
- Answer who the customer is.
- Answer what their Problem or opportunity is.
- Answer what the most important benefit is.
- Answer how you know what they need, with Evidence, never a guess.
- Answer what the experience looks like, as the User sees it.
- Decide the Capabilities, the UX, and the Architecture from those answers.

Example: a backend refactor lets one tenant own many Sites. The API lets one tenant own many Sites, the UI still shows one Site, and every tenant keeps the Site created for them automatically.

Related: principle-api-first, principle-only-excellent-ux, principle-dont-break-userspace.
