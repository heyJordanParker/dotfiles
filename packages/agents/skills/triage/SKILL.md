---
name: triage
description: Take in new work, decide what becomes of it, and pick what is done next. Use when the Architect or an agent brings a request or a fault, when you find one, when a builder is free, and when a design turns out to rest on something false.
---

# Triage

Precedent: Linear. New work comes in at `triage`, and leaves it as `backlog` or canceled.

## 1. File it, and go on with your own work

### File each piece of work as its own thread, in the channel of the project whose User gets it
Look first whether a thread holds it already, and add his new words there. Fill in this Template:

  cmod board tasks create <channel> "<body>" --label stage=triage \
    --label priority=<level> --for <the orchestrator's session>

  <the Problem, in one line a stranger understands>

  Source: <the Architect's whole message as a quote, or who hit the fault and the run that shows it>
  Problem: <who tries to do what, what stops them, how often, and what it costs>
  Module: <the folder that owns it>
  Capability: <the line of its Capabilities.md it adds, changes, or lost>
  User: <the one who gets it>
  Done when: <what that User can do then, each with how you will see it>

IF one post holds several requests:
### File one thread for each, unless one cause or one System joins them

IF one request needs several projects:
### File it in each project he will use the result in, with only that project's part
What such a part needs from another project is a thread there, which blocks it.

IF the work is about something slow or weak:
### Add these four lines under the Problem
  Measured: <the state today, and the run that shows it>
  Target: <the limit, and who set it>
  Distance: <from the one to the other>
  Tried: <what each earlier try gave>

IF the Architect decided something:
### Write it into the Module files in the same turn, with /module-files

### Set the level by the kind of work and how far off it is, never by who asked
- `urgent`: Users are stopped in production, the tests of the development branch fail, the Architect's posts reach no agent, or he said now, called it not optional, or had to ask again.
- `high`: something fails for somebody who hit it, or is so slow that it stops their work.
- `medium`: a new feature, or something that works and is past its limit.
- `low`: something within its limit gets better.

IF a more important thread waits for this one:
### Give this one the same level

IF the Architect gave a level:
### Keep it until he gives another

## 2. Decide what becomes of it

IF you are an orchestrator:
### Go through both lists of what waits, each turn
`cmod board tasks list <your channel> --state ready --label stage=triage` holds your channel, and `cmod board tasks list --for $CLAUDE_CODE_SESSION_ID --state ready --label stage=triage` what others asked of you elsewhere.

IF you are Jarvis or the project manager, and it stands in `ideas`:
### Plan it with the Architect in its thread, or move it to its project once that is clear
`cmod board move <thread> <its channel>`, then mention that project's orchestrator there, who triages it.

IF it is a post the Architect wrote himself:
### Make it a task, so it can be claimed
Set its stage and priority, then `cmod board tasks create <thread> --for $CLAUDE_CODE_SESSION_ID`.

IF the Architect asked for it, or a User hit the fault:
### Move it to `backlog`

IF another thread has it:
### Move what is new there, and cancel this one with the link
A fault that a larger change would also remove is no duplicate of it. It stays open until it is gone, so it can be fixed before that change ships.

IF nobody asked for it and nobody hit it:
### Cancel it

IF it needs a Capability he didn't ask for:
### Bring him a Proposal, through a design like any other

## 3. Pick what is next

IF the owner of a started thread is gone, as `cmod sessions list` shows:
### Take that thread first
Read all of it, and find out with step 1 of /write-design what still holds. Then go on from its last finished step, or cancel it.

### Take the first thread that can start, in this order
1. The highest level.
2. Within a level, what the Architect asked for, in his order, before what an agent found.
3. Between equals, what serves a Goal, then what holds up the most other threads, then the oldest.

### See that it is still needed, with step 1 of /write-design
Work that is done, replaced, or whose Problem is gone is canceled with the reason. What the Architect asked for closes only when it is done, or by his word.

IF a builder is free:
### Move the next thread to `todo` at once, and run /write-design
Hand the accepted design over with /orchestrate.
A small one, such as a bug, goes to the builder together with other small ones that can start now, those of the same Module first. Each keeps its own thread and design, and an `urgent` one never waits for the rest.
Never: an idle builder beside a full backlog.

IF a design rests on something false:
### Take the whole design back to `design`, and run /write-design from its first step
Clear its verdict, and hold what builds on it. Changing only the lines around the false one keeps the wrong idea.
