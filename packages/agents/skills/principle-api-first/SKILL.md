---
name: principle-api-first
description: "Apply when you add a Capability. Build it into the API first, and treat the UI as one client of many, copying Bezos's 2002 API mandate and Stripe."
user-invocable: false
---

# API First

Agents reach every Capability through MCP and REST clients, so the app can do more than its UI shows. Bezos's 2002 mandate made every team expose its data through APIs, and Stripe ships every Capability as an API before any dashboard. A Capability built only into the UI is out of reach for every other client.

- Build each Capability into the API first.
- Expose a few simple actions and primitives, one call for each thing a caller wants done. The call decides inside how to do it, so no caller guesses between versions or checks a state first.
- Treat the UI as one client of the API, with no private path around it.
- Ship a Capability in the API even when the UI does not show it yet. `principle-only-excellent-ux` decides what the UI shows.
- Give MCP and REST clients the same Capabilities.

Example: a backend refactor lets one tenant own many Sites through the API, while the UI still shows one Site.

Related: principle-only-excellent-ux, principle-work-backwards.
