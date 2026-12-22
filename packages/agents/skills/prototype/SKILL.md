---
name: prototype
description: Build a working prototype of a meaningful UX change on a throwaway copy of the app, with a control panel of options, toggles, and values the Architect tunes, so he decides the UX by using it and hands his settings back. Use at a thread's design stage when /write-design finds a meaningful UX change.
---

# Prototype

- The prototype runs the real app from a throwaway git worktree, so the Architect judges the UX on real data, never on a mockup. It is never merged into the development branch.
- Its control panel copies Storybook's Controls: every open UX choice is one control, and the values he picks are the settings the build runs from. https://storybook.js.org/docs/essentials/controls

## 1. Build each option the design's UX changes leave open

### Give each open choice its own control
A choice between layouts, flows, or interactions is a select. A choice of size, timing, or count is a number. A part that can be present or absent is a toggle. Each control's default is your recommendation.
Never: one fixed version, or a control for a choice the design already settled.

### Draw every option with /design

## 2. Serve it where the Architect opens it

### Serve it on the machine's Tailscale address, and put that URL in the Proposal
A `localhost` address opens only on the machine that serves it.

### Add a button that copies the current settings as JSON
He pastes them in the thread. They become the UX changes section of the design.

## 3. Delete the worktree once the design carries his settings
