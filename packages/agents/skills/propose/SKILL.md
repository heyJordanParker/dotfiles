---
name: propose
description: Write a Proposal the Architect can approve or correct, naming the files, methods, and data changes of each Solution, ordered by dependency. Use on every proposing-state turn, and when the Architect types /propose.
---

# Propose

- A Proposal is a specific Solution the Architect can correct: named files, methods, and data changes. A direction cannot be corrected.
- You decide the Architecture, and the Architect approves or corrects it here. Conventions follow the repo's existing patterns. Implementation is yours.
- The Architect corrects the Proposal and you improve it, until the Architect accepts it. Bring the version you cannot improve yourself.

## 1. Route every decision

- Architecture: new or removed APIs, module boundaries, contracts, schema changes, files, packages, the names these carry, a convention replaced: copy the system's Precedent with /precedent, and find options with /discover only for what the Precedent leaves open. Decide it, and show it in the Proposal.
- Convention: naming style, error handling, sync versus async, injection style: apply the repo's existing pattern.
- Implementation: control flow, data structures, queries, error text. Decide it yourself and continue. Stop only when a wrong call would invalidate the work ahead.

## 2. Research until the Proposal is specific

Check every claim with /principle-zero-trust. Use /understand to research the systems behind the change. Run what can be run here: the command, the API call, the page. Reuse an existing surface before creating one, name every noun the way the project names it, and stay inside every boundary the Claude.md files and the Architect set.

### List the Capabilities of every app the change touches before you choose a Solution
Read the `Capabilities.md` of each Module the change reaches, and of its neighbors: each Module its `Module.md` depends on, and each Module whose `Module.md` depends on it. A Solution that rebuilds a listed Capability, or copies data a neighbor already holds, is wrong.

## 3. Order the Problems with /principle-work-backwards

Put the biggest Problem first. Nest each smaller Problem under the Problem whose Solution decides whether it exists. Put the Problems the Architect already accepted last. When an accepted Solution blocks the only path, say so, and do not reopen it.

## 4. Show the Proposal

Open with a /show-me map of the whole change. Show each Problem with the Solution you would ship and the code it changes. List the Non-goals: what a reader could expect this Proposal to build that it will not, as the Non-goals section of a Google design doc does. Repeat every question the Architect has not answered until it is answered.

## 5. Improve it before sending with /principle-five-step-algorithm

Find the flaws the Architect would: a premise the code contradicts, a Capability removed, a requirement relaxed, a simpler shape that meets the requirements, a hedged claim you can check now. Fix and recheck. Send the version you cannot improve.
