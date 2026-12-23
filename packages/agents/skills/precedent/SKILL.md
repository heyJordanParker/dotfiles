---
name: precedent
description: Copy a whole system from one established, modern system Agents already know, instead of designing it. Use before designing, adding, or reshaping a system, before a Proposal picks an Architecture, and on /precedent, which realigns the current work to its Precedent.
---

# Precedent

- Copy one system whole with /principle-one-system-precedent.
- A Precedent covers a system, such as a job queue, an auth flow, a plugin API, or how a homeowner works with an architect. It never covers one feature, or one Problem inside a system.

## 1. Name the system the work belongs to

Name the system, never the feature.
Example: "the job queue", never "retrying a failed upload".

### Give each decision to one system
List what the work has to decide, such as which computer holds a session. Problems connect when the answer to one changes the answer to another. Connected ones are one system with one Precedent, in whatever Modules or projects their code lives. A system that only uses another stays its own.
Example: the Board posts over the transport between computers, and neither changes what the other decides, so they are two systems with two Precedents.
Example: sync and moving a session both decide what happens when two computers change one session, so they are one system.

IF the Architect asks for the work broken down by system:
### List the decisions each system makes beside its owner and its Precedent

### List what the system and its neighbors already do
Read the `Capabilities.md` of the system's Module and of its neighbors: each Module its `Module.md` depends on, and each Module whose `Module.md` depends on it. The Precedent covers only the Capabilities none of them has.

### Find where our own projects already do it, and copy that shape
Search this project and its sibling projects for the same thing done before. Copy its names, folders, and Process, unless the work exists to change that shape, and then say so in the thread. Name both Precedents in the Proposal: the system's, and ours, or the search that found none.
Example: a mod that publishes an npm package copies rulebook's `engine/` folder, its `@cmodjs/` name, and its `.github/workflows/release.yml`.
Never: a second way beside the one our code already has.

## 2. Use the Module's Precedent.md

The Module's root folder holds `Precedent.md`, and its root CLAUDE.md imports it. A recorded Precedent governs its system. When one system's code lives in two Modules, both files name the same Precedent.

IF the Module has no Precedent.md:
### Pick the one Precedent that passes all three tests
1. Agents already know it, so it needs no research.
2. It covers the whole system with minimal adjustment.
3. It is modern and established. Software solves the Problem the way current software does. A Process, run by people or agents, is how its profession does that work today.
Example: Stripe's API for a public API, Git's object model for versioned content, Temporal's workflows for long-running jobs, React's component model for UI, VS Code's extension API for plugins.
Never: PHP, WordPress, Django, jQuery, or another architecture of an earlier era.
Never: two Precedents mixed in one system, or a Precedent picked for one Problem, such as Dagger's compile-time check for a test runner's access rule. A case the Precedent does not answer is a deviation line, never a second Precedent.

### Write the Module's Precedent.md in the Proposal that introduces it
Put it in the Module's root folder, beside `Module.md` and `Capabilities.md`, and add `@Precedent.md` to the Module's root CLAUDE.md.
Template:
  ```markdown
  # Precedent

  <Module> copies <Precedent>: <link to its docs>.

  - Deviation: <what differs> <- <the Capability it serves>
  ```

## 3. Copy the Precedent whole

Take its names, data shapes, Public API, boundaries, and lifecycle. Each deviation gets one line with the Capability our product needs it for.
Never: an invented mechanism where the Precedent has one, or a part taken from another system.

### Build each feature from the Precedent's generic parts
Separate mechanism from policy, as Unix does. A feature the Precedent lacks is a use of the parts it already has: a channel, a thread, a general rule, a line of Process. New code is only a mechanism the Precedent has and we lack, built once for every caller.
Example: Slack has no ideas feature. Ideas are an ordinary channel, and Slack's general rule "you follow threads you start or reply to" is built once in the Board for every thread.
Never: a command, screen, setting, or code path that serves one channel, one thread, or one feature.

## 4. Show the mapping

Draw with /show-me each part of the Precedent and the part of ours that copies it, then every deviation.
Template:
  ```text
  Jobs                           <- Precedent: Temporal workflows
  ├── Workflow  -> FunnelRun     <- same lifecycle and retry policy
  ├── Activity  -> Step          <- one side effect, retried alone
  ├── Signal    -> VisitorEvent  <- resumes a waiting run
  └── deviation: no child runs   <- a funnel never nests
  ```

IF invoked as /precedent:
### Realign the current work to its Precedent
Name the system the current work belongs to and its Precedent. List every part of the work that departs from it, then bring each part back to the Precedent and show the mapping.
