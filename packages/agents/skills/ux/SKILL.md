---
name: ux
description: Write or update a Module's UX.md, every interaction its Users have with it, one section per interaction, grouped by the screen or place it happens in. Use when a Module with a UI has no UX.md, and when a change adds, removes, or changes what a User sees or does.
---

# UX

- `UX.md` sits in the repository root, for the whole app, and in each Module's root folder that has a UI. The CLAUDE.md in the same folder imports it with `@UX.md`, so a deeper folder inherits every one above it.
- It copies Shape Up's breadboard: places, the affordances in each place, and where each one leads. https://basecamp.com/shapeup/1.3-chapter-04
- `Capabilities.md` says what a User can do. `UX.md` says how they do it, so neither repeats the other.

## 1. List the places from the running app

Open every screen, page, panel, menu, and command the Module shows. Each one is a place.

## 2. Write one section per User interaction

Template:
  ```markdown
  # <place>

  ## <the User's action, as a verb phrase>
  Sees: <what the User sees before and after the action>
  Goes to: <the place it leads to, or "stays">
  ```
A setting with several states lists every state under `Sees`, with where the User sees which one is on, and gives each way to change it a section.
Example: `## Right-click a session` / `Sees: a menu with Open, Move, and Delete` / `Goes to: stays`.
Never: a component name, a CSS class, how the code draws it, or two interactions in one section.

## 3. Import it in the CLAUDE.md beside it

Add `@UX.md` on its own line under the WHY, below `@Capabilities.md`.

## 4. Keep it current in the same change

A change that adds, removes, or changes an interaction updates its section in the same commit. A Proposal that removes an interaction names the section it deletes, and shows the one that takes its place. A control the work touches that has no section gets one first.
