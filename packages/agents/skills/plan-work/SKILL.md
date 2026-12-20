---
name: plan-work
description: Take on work the way Linear's issue workflow does. File new work to its Owner's triage, triage and order it into the backlog, pull it into todo only when you have room, design it, and hand the design to Jarvis for review. Use when new work reaches you from anyone, in chat or on the Board, when a thread of yours moves to todo or is filed from Jordan's request, and when a thread you own is released or goes to review.
---

# Plan Work

- The flow copies Linear's issue workflow, as Precedent.md says: `triage`, `backlog`, and `todo` are unstarted, `design`, `review`, `build`, and `verify` are started, and `release` is completed.
- Triage, backlog, and todo threads carry no `due`, and ordering them @mentions nobody. Moving a thread to `todo` posts an @mention of its Owner, and the Owner sets `due` when it claims the thread and starts it. The project manager moves the next backlog thread to `todo` for an Owner with nothing started, so no Owner sits idle with work waiting. It @mentions an Owner with nothing started whose triage holds a thread.
- A project's limit is its builder count: it works at most as many started threads, `design` through `verify`, as its orchestrator's INSTRUCTIONS.md lists builders, and 1 when the orchestrator builds alone. Each builder holds one thread in `build`. A builder is the Owner when it works alone, or each worker lane of a loop. A builder owns only the thread it claims. Its orchestrator owns every thread at triage, backlog, and todo.
- The backlog is ordered by Goal, per /goal: threads serving an `at-risk` Goal first, then an `on-track` one, then the rest, each oldest first. The project manager owns the flow and reorders it.
- Who decides each part of a design is in roles.md. Jarvis's session is the running session titled `jarvis` in `cmod sessions list --running`.
- A production outage on a Critical Path, or the Architect saying "now", goes straight to `todo`.

## 1. File new work at triage, and keep working

IF new work reaches you while you work, from the Architect in chat, another agent, or a check you ran:
### File it at triage in its Owner's channel with /board, and answer with the thread id
Filing a thread whose source is Jordan mentions its Owner, who triages it in that turn.
Never: switch to the new work mid-thread, keep a request only in your Context, or set `due` on it.

## 2. Pull when a thread of yours moves to todo, is filed from Jordan's request, is released, or goes to review

### Triage every thread at triage first
`cmod board tasks list <your channel> --label stage=triage --json` lists them, and `cmod board tasks list --for $CLAUDE_CODE_SESSION_ID --json` lists every ask another project addressed to you. Each ends in one outcome, posted in its thread:
- No source: `cmod board tasks cancel <id> "no source"`. Work starts only from the Architect's request or a Capability Users had and lost.
- A Capability change found inside other work: it goes to the Architect, blocked with kind `jordan` and a question that says how it improves Users' lives or the Architecture. His answer gives it a source, or cancels it.
- A duplicate: post what it adds in the thread it duplicates, then `cmod board tasks cancel <id> "duplicate of <thread id>"`.
- An ask from another project that you take: file your own thread for it at triage in your channel, and post that thread's id in the ask.
- Accepted: `cmod board label <id> stage=backlog`, plus `goal=<goal thread id>` when it serves an open Goal.
Never: work an Agent found worth doing, a redesign nobody asked for, or a source written as a paraphrase.

### Cancel each backlog thread whose source no longer holds

### Take the next thread when you have room
With a `todo` thread of yours, take it. With none, and fewer started threads than your project's limit, move your first backlog thread in that order to `todo`, and take it.

## 3. Design it, with one section per kind of change

Claim it and label it `stage=design` in one command with /board, and set `due=<when it ships>`. Shape it with /shaping, and post the Plan it ends in as the thread's design, with the one system it copies, picked by you with /precedent.

### Give the design post its four sections, in this order
Each section holds every change of its kind, or `none`, so each decision's Owner finds its part, as roles.md names them. A hand-off to `stage=review` without all four is refused.
Template:
  UX changes: <each thing a User sees or does differently, measured against Capabilities.md and every feature already built to be used on purpose, or none>
  Capability changes: <each Capability added, changed, or removed, or none>
  API changes: <each Public API, table, or stored data that changes, with the project that owns it, or none>
  Architecture: <the files, Modules, and data the change adds, moves, or removes>

IF the design lists a UX change or a Capability change:
### Block it on Jordan before review or build
`cmod board tasks block <thread id> "Your question is in <the id of the design post>" --kind jordan`, as /board says. Only his approving post in the thread unblocks it.

### Hand it to review with `stage=review`, then post "@<jarvis's handle> Design ready for review."
Jarvis's comments are input you take or drop, except one that names a UX or Capability change the design missed: add it to its section, and block on Jordan as above.

IF the design changes which project owns a Capability, or another project's Public API or stored data:
### Block it on Jarvis's verdict, and build only after his approval
`cmod board tasks block <thread id> "waits on Jarvis's review" --kind parkerlabs` releases your claim. His approval or his request for changes decides only that part. A request for changes sends the thread back to `stage=design`.

### Move it to build once nothing blocks it and a builder is free
Claim it again and move it to `stage=build` under /board.

## 4. Retriage a design whose premise broke

IF the Architect's answer or a finding breaks the premise an accepted design rests on:
### Move it back to triage and replan the whole design
`cmod board label <thread id> stage=triage --unset verdict`, then post the broken premise in its thread, @mentioning every Owner whose thread builds on the design. Each of those threads blocks on it, `--kind <its channel>`, until the new design is accepted. Replan from step 2, and hand the new design to Jarvis as step 3 says.
Never: the new answer relayed as per-Owner changes to the old design, or a build that goes on under it.
