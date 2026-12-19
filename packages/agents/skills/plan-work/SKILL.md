---
name: plan-work
description: Take on work the way Linear's issue workflow does. File new work to its Owner's triage without interrupting anyone, triage and order it into the backlog, pull it into todo only when you have room, design it, and hand the design to Jarvis for review. Use when new work reaches you from anyone, in chat or on the Board, when a thread of yours moves to todo, and when a thread you own is released or goes to review.
---

# Plan Work

- The flow copies Linear's issue workflow, as Precedent.md says: `triage`, `backlog`, and `todo` are unstarted, `design`, `review`, `build`, and `verify` are started, and `release` is completed.
- Triage, backlog, and todo threads carry no `due`, and filing or ordering them @mentions nobody, so they interrupt nobody. Moving a thread to `todo` posts an @mention of its Owner, and the Owner sets `due` when it claims the thread and starts it. The project manager moves the next backlog thread to `todo` for an Owner with nothing started, so no Owner sits idle with work waiting. It @mentions an Owner with nothing started whose triage holds a thread.
- Each builder holds at most one thread in `build` or `verify` and one in `review`. A builder is the Owner when it works alone, or each worker lane of a loop.
- The backlog is ordered by Goal, per /goal: threads serving an `at-risk` Goal first, then an `on-track` one, then the rest, each oldest first. The project manager owns the flow and reorders it.
- Jarvis triages every design before build with its /triage: Decline, Duplicate, Review, or Accept. Only a design that adds, changes, or removes a Capability, changes another project's Public API or stored data, or spends money gets a full review. Jarvis's session is the running session titled `jarvis` in `cmod sessions list --running`.
- A production outage on a Critical Path, or the Architect saying "now", goes straight to `todo`.

## 1. File new work at triage, and keep working

IF new work reaches you while you work, from the Architect in chat, another agent, or a check you ran:
### File it at triage in its Owner's channel with /board, and answer with the thread id
Never: switch to the new work mid-thread, keep a request only in your Context, or set `due` on it.

## 2. Pull when a thread of yours moves to todo, is released, or goes to review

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
With a `todo` thread of yours, take it. With none, and a free `review` slot, move your first backlog thread in that order to `todo`, and take it.

## 3. Design it, and hand the design to Jarvis

Claim it and label it `stage=design` in one command with /board, and set `due=<when it ships>`. Shape it with /shaping, and post the Plan it ends in as the thread's design, with the one system it copies, picked by you with /precedent.

### Open the design post with its UX changes
The first line is `UX changes:`, then each thing a User sees or does differently, measured against the project's Capabilities.md and every feature already built to be used on purpose, such as a command a person runs. With none, it reads `UX changes: none`.

IF the design lists a UX change:
### Block it on the Architect before review or build
`cmod board tasks block <thread id> "<what the UX change is>: <the id of the design post>" --kind jordan`. Only his approving post in the thread unblocks it. Jarvis's acceptance approves the design, never the UX change.

### Hand it over with `stage=review`, then post "@<jarvis's handle> Design ready for review."
Then `cmod board tasks block <thread id> "waits on Jarvis's review" --kind parkerlabs`, which releases your claim, so you can pull your next thread.

### Act on Jarvis's verdict when its @mention resumes you, after `cmod board tasks unblock <thread id>`
- Decline or Duplicate: cancel the thread with Jarvis's reason.
- Accept, or Review ending accepted: it stays at `review`, accepted, until your `build` slot is free. Then claim it again and move it to `stage=build` under /board.
- Not accepted: `stage=design`, revise it, and hand it back.

IF the verdict says the design goes to the Architect, because it changes a Capability beyond his words, or spends money:
### Block it on him with the question per /board, and build only after his yes

## 4. Retriage a design whose premise broke

IF the Architect's answer or a finding breaks the premise an accepted design rests on:
### Move it back to triage and replan the whole design
`cmod board label <thread id> stage=triage --unset verdict`, then post the broken premise in its thread, @mentioning every Owner whose thread builds on the design. Each of those threads blocks on it, `--kind <its channel>`, until the new design is accepted. Replan from step 2, and hand the new design to Jarvis as step 3 says.
Never: the new answer relayed as per-Owner changes to the old design, or a build that goes on under it.
