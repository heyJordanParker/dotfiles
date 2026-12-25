---
name: capabilities
description: Write or update a Module's Capabilities.md, the list of what the Module is to let its Users do, one Capability per line. Use when the Architect asks for, approves, or refuses a Capability, when a build makes a line true, and when a Module has no Capabilities.md.
---

# Capabilities

- `Capabilities.md` sits in the repository root, for the whole app, and in each Module's root folder. The CLAUDE.md in the same folder imports it with `@Capabilities.md`, so a deeper folder inherits every one above it.
- It holds what was decided, by the Architect or by the Owner roles.md names, and the product follows it. A decision changes the file first, and from then on whatever runs and differs is wrong, released work included.
- Agents read it before they choose a Solution, so a Capability missing from it gets rebuilt beside the one that exists.

## 1. Name the Module's Users

Name the people the Module serves in the project's own words: a Customer, a Buyer, or the developer who calls a library.
Example: `core/`, a library mods import, serves "a mod author".

## 2. List each Capability

IF the Module has no Capabilities.md:
### Record what its Users have today, from the code
Read the Module's entry points, and its routes, commands, and screens. Write one line for each thing a User can do through them. Several ways we do one action are one line, because the User does one thing.

### Write each line as the User doing one thing, with /principle-rule-of-one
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

## 4. Change it when a decision is made, before the work

### Write the Architect's decision into the file in the turn he makes it
The project's orchestrator commits it to the development branch, on its own, and the commit names his thread. A request writes its lines at triage, and his yes writes the diffs of the design he saw. A line that is another Owner's to decide is written when its design is accepted.
Template:
  ```markdown
  - A shop owner can export an invoice as a PDF.
  - A shop owner can pay from the invoice. (not built)
  - A shop owner can get each invoice by email. (to remove)
  ```
Every line stays what Users have, as /principle-dont-break-userspace says, and none is a reason to refuse his request. His newest words win over a line.

IF he refuses something:
### Mark it `(to remove)` in every project that has it
What an agent built without asking him often stands in no list, so search the code and the lists of every project, for each word the thing goes by:
`for p in ~/dotfiles/ $PROJECTS_FOLDER/*/; do [ -d "$p.git" ] && git -C "$p" grep -liE '<word>|<word>' -- ':!*CHANGELOG*' ':!*.lock' | sed "s|^|$p|"; done`
Open the matches, and give each project that has the thing an ask to take it out, as /triage says. Its orchestrator marks the line, and writes the line first when no list has it. A Proposal that removes a Capability names the line the same way.

### Take the mark away in the commit that makes the line true
One commit holds the code and the file, so every version of the product says itself what it still lacks. A `(to remove)` line goes whole.
