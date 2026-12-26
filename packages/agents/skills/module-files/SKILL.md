---
name: module-files
description: Write or change the files that say what a Module is, Module.md, Capabilities.md, UX.md, Precedent.md, and Domain.md. Use when the Architect asks for, approves, or refuses something a User can do or see, when a folder becomes a Module, and when a change adds or removes a call.
---

# The files beside a CLAUDE.md

- They say what a product is meant to be, and the product follows them.
- They stand in the repository's root for the whole product, and in each Module's root folder for that Module.
- The CLAUDE.md beside them imports each one with a line `@<file>`.

IF the Architect decides something a User can do or see:
### Write it into the file in the same turn, before any work, in every project it changes
Put `(not built)` or `(to remove)` behind the line, and commit it on its own. The commit that makes the line true takes the mark away.

IF he refuses something:
### Search every project for it, because it often stands in no list

## Capabilities.md

### Write one line for each thing a User can do, as that User would say it
Name the User, then the one thing, and stop. How it works stays in the design. Two ways to do one thing are one line.
Example:

  - A shop owner can export an invoice as a PDF.
  - A shop owner can pay from the invoice. (not built)
  - A shop owner can get each invoice by email. (to remove)

## UX.md

### Write one heading for each place, and one section for each interaction in it
Name each state the User can be in, how they see which one it is, and how they get to the others.
Example:

  # The invoice list
  ## Open an invoice
  Sees: the invoice in the panel on the right, its row marked in the list
  Goes to: stays

## Module.md

### Write what the Module is in one sentence, then `## Public API` and `## Depends on`
The first holds each call and what its caller gets. The second holds each Module it uses, and for what. One action has one call, and all calls take their input, name things, and fail in the same way. No two Modules use each other, directly or through others, because neither could then be changed alone.

IF a change touches a call:
### Change its line in the same commit

## Precedent.md

### Name the one System this Module copies, with a link to its docs, and each place where ours differs
Each difference has the Capability that needs it. A Precedent fits when agents know it already, it covers the whole System, and good software is built that way today. Take its Architecture, names, and life cycle.

## Domain.md

### Write one name for each thing of the product, with what the thing is
