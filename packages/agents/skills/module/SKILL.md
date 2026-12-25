---
name: module
description: Write or update a Module's Module.md, its Public API and the Modules it depends on, copying Backstage's catalog-info.yaml. Use when a folder becomes a Module, and when a change adds, removes, or renames a Module's entry point or dependency.
---

# Module

- `Module.md` sits in a Module's root folder, and the root CLAUDE.md imports it with `@Module.md`.
- It copies Backstage's `catalog-info.yaml`: one descriptor per component, beside its code, with what it provides and what it depends on.
- A Module solves one Problem and solves it perfectly, per /principle-rule-of-one. When the sentence that opens its `Module.md` needs an "and" between two results, split the Module.
- Dependencies point one way. A Module lists the Modules it uses, never the Modules that use it, so each edge has one home. No two Modules depend on each other, directly or through others, because neither could then be built, changed, or replaced alone.

## 1. List the Public API

Search the code outside the folder for what it imports and calls from inside it. Each entry point code outside the folder calls is one line, with what a caller gets from it.

### Give the whole Public API one consistent shape with /principle-rule-of-one
Every entry point uses the same names for the same things, takes its input the same way, and returns the same kind of result.
Example: `findOrder(id)` throws when no order has that id, so `findRefund(id)` throws too, and neither returns null.

### Give each action one entry point that finds out by itself how to do it
Example: `move(session, computer)` moves the session. Whether it copies from the running computer or from a backup is decided inside.
Never: two entry points for one action, one for each way or state, one entry point whose fields pick between several actions, such as an `update` that also closes, or a check the caller has to make first.

## 2. List the Modules it depends on

Read the folder's imports. Each Module it imports from is one line, linked to that Module's `Module.md`, with what this Module uses from it.

### Follow each line to the end, and break a circle where you find one
Open the `Module.md` of each Module you list, then of each one that names. When you reach this Module again, change the design, so one of the two stops calling the other.
Example: `orders` tells `reports` about each sale, and `reports` reads `orders`. `orders` publishes each sale without knowing who listens, and only `reports` depends on `orders`.

IF the Module it depends on has no Module.md:
### Write that Module's Module.md first
The link needs a target.

## 3. Fill the Template

Template:
  ```markdown
  # <the Module's name, in plain words>

  <the Module> <is what, in one sentence>.

  ## Public API

  - `<entry point>`: <what a caller gets from it>

  ## Depends on

  - [<Module>](<relative path>/Module.md): <what this Module uses from it>
  ```
Never: the Modules that use this one, a file tree, or how an entry point works inside.

### Find the Modules that use it from their Module.md
Search every `Module.md` for `<folder>/Module.md`. Each match is a Module that depends on this one.

## 4. Import it in the Module's root CLAUDE.md

Add `@Module.md` on its own line under the WHY, above `@Capabilities.md`.

## 5. Keep it current in the same change

A change that adds, removes, or renames an entry point or a dependency updates its line in the same commit.
