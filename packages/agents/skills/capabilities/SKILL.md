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

Read the Module's entry points, and its routes, commands, and screens. Write one line for each thing a User can do through them. Several ways we do one action are one line, because the User does one thing.

### Write each line as the User doing one thing
Template:
  ```markdown
  # Capabilities

  - A <User> can <do one thing>.
  ```
Example: `- A mod author can keep a mod's secrets out of its files.`
### Say what the User gets, and stop there
Read the line as the User saying "I can ...". Cut every word after the action that they would not say, and join two lines that then say the same. How it works, and what happens when a part of ours fails, stays in the design.
Example: "A person can move a session." It also covers a session whose computer is off, because they move it either way.
Never: a state or a part of ours, such as a computer that is off, a backup, or a network, a condition, a "with no ..." or "by ..." clause, a method, route or entry point name, a line about how the code works, such as "Wraps the Stripe SDK", or two Capabilities joined in one line.

## 3. Import it in the CLAUDE.md beside it

Add `@Capabilities.md` on its own line under the WHY.

## 4. Keep it current in the same change

A change that adds, removes, or changes what a User can do updates its line in the same commit. A Proposal that removes a Capability names the line it deletes.
