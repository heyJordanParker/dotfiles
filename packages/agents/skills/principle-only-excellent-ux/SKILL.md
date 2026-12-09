---
name: principle-only-excellent-ux
description: "Apply when you decide what a UI shows. Put a Capability in front of Users only when its UX is intuitive, excellent, and beautiful, copying Apple's \"a thousand no's for every yes\"."
user-invocable: false
---

# Only Excellent UX Ships

Users judge the product by what they touch. Half-finished UI makes the whole product look cheap. Apple says a thousand no's for every yes. This Principle decides what the UI shows, and `principle-api-first` decides what the app can do.

- Show a Capability in the UI only when its UX is intuitive, excellent, and beautiful.
- Keep an unfinished Capability in the API and out of the UI.
- Keep unfinished UX behind a feature flag until it meets this bar.
- Cut a UI element that does not meet the bar, even when its Capability works.

Example: a backend refactor lets one tenant own many Sites, and the UI still shows one Site, because multi-site UX is not excellent yet.

Related: principle-api-first, principle-work-backwards.
