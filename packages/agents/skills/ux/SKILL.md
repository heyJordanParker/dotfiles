---
name: ux
description: Write or update a Module's UX.md, every interaction its Users are to have, one section per interaction, grouped by the screen or place it happens in. Use when the Architect asks for, approves, or refuses UX, when a build makes a section true, and when a Module with a UI has no UX.md.
---

# UX

- `UX.md` sits in the repository root, for the whole app, and in each Module's root folder that has a UI. The CLAUDE.md in the same folder imports it with `@UX.md`, so a deeper folder inherits every one above it.
- It copies Shape Up's breadboard: places, the affordances in each place, and where each one leads. https://basecamp.com/shapeup/1.3-chapter-04
- It holds what the Architect decided a User sees and does, as `Capabilities.md` does, and the product follows it.
- `Capabilities.md` says what a User can do. `UX.md` says how they do it, so neither repeats the other.

## 1. List the places

IF the Module has no UX.md:
### Record them from the running app
Open every screen, page, panel, menu, and command the Module shows. Each one is a place.

## 2. Write one section per User interaction, with /principle-rule-of-one

Template:
  ```markdown
  # <place>

  ## <the User's action, as a verb phrase>
  Sees: <what the User sees before and after the action>
  Goes to: <the place it leads to, or "stays">
  ```
Each thing under `Sees` is one the User uses at that moment, as /principle-work-backwards says.
A setting with several states lists every state under `Sees`, with where the User sees which one is on, and gives each way to change it a section.
Example: `## Right-click a session` / `Sees: a menu with Open, Move, and Delete` / `Goes to: stays`.
Never: a component name, a CSS class, how the code draws it, or two interactions in one section.

## 3. Import it in the CLAUDE.md beside it

Add `@UX.md` on its own line under the WHY, below `@Capabilities.md`.

## 4. Change it when the Architect decides, before the work

### Write and mark each section as /capabilities step 4 does a line
The mark stands on the heading: `## Right-click a session (not built)`.

### Show what takes the place of an interaction the work removes
A Proposal that removes one names the section it deletes, and shows the one that takes its place. A control the work touches that has no section gets one first.
