---
name: capabilities
description: Write or update a Module's Capabilities.md, the list of what the Module lets its Users do, one Capability per line. Use when a Module has no Capabilities.md, and when a change adds, removes, or changes what a Module lets its Users do.
---

# Capabilities

- `Capabilities.md` sits in the repository root, for the whole app, and in each Module's root folder. The CLAUDE.md in the same folder imports it with `@Capabilities.md`, so a deeper folder inherits every one above it.
- Agents read it before they choose a Solution, so a Capability missing from it gets rebuilt beside the one that exists.

## 1. Name the Module's Users

Name the people the Module serves in the project's own words: a Customer, a Buyer, or the developer who calls a library.
Example: `core/`, a library mods import, serves "a mod author".

## 2. List each Capability from the code

Read the Module's entry points, and its routes, commands, and screens. Write one line for each thing a User can do through them.

### Write each line as the User doing one thing
Template:
  ```markdown
  # Capabilities

  - A <User> can <do one thing>.
  ```
Example: `- A mod author can keep a mod's secrets out of its files.`
Never: a method, route or entry point name, a line about how the code works, such as "Wraps the Stripe SDK", or two Capabilities joined in one line.

## 3. Import it in the CLAUDE.md beside it

Add `@Capabilities.md` on its own line under the WHY.

## 4. Keep it current in the same change

A change that adds, removes, or changes what a User can do updates its line in the same commit. A Proposal that removes a Capability names the line it deletes.
