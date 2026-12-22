---
name: prototype
description: Build a prototype that answers one open question before the real work is built. Use when trying a thing settles a choice that reasoning cannot, and at a thread's design stage when /write-design finds a meaningful UX change.
---

# Prototype

## 1. Write the question in the thread, and who answers it
Example: "Which of these three menus is quickest to use? The Architect picks."
Example: "Can the importer stream a 2 GB file without running out of memory? The Orchestrator measures."

## 2. Build only what the answer needs
Fake or leave out everything the question does not touch.
Never: prototype code on the development branch.

IF the Architect answers by using it:
### Put every option in the running app, on the app's own components and data

### Give each open choice its own control, as Storybook's Controls do
A choice between layouts, flows, or interactions is a select. A choice of size, timing, or count is a number. A part that can be present or absent is a toggle. Each control's default is your recommendation. https://storybook.js.org/docs/essentials/controls
Never: one fixed version, or a control for a choice the design already settled.

### Draw every option with /design, native to the app

### Serve it on the machine's Tailscale address, and put that URL in the Proposal
A `localhost` address opens only on the machine that serves it.

### Add a button that copies the current settings as JSON
He pastes them in the thread. They become the UX changes section of the design.

## 3. Check only whether it answers the question
A fault goes back to its builder only when it hides or changes the answer. Every other fault stays, and the prototype goes to whoever answers.

## 4. Write the answer into the design, and delete any worktree made for the prototype
