---
name: triage
description: Take on work the way Linear's triage and issue workflow do. File new work to its Owner's triage with the Module, Capability, and User it concerns, give each triaged thread one outcome, order the backlog, and pull the next thread into todo only when you have room. Use when new work reaches you from anyone, in chat or on the Board, when a thread of yours moves to todo or is filed from Jordan's request, when a thread you own is closed or goes to review, and when a design's premise breaks.
---

# Triage

- The flow copies Linear's issue workflow, as Precedent.md says: `triage`, `backlog`, and `todo` are unstarted, `design`, `review`, `build`, and `verify` are started, and a completed task is its Done. The Pipeline in CLAUDE.md names each step after triage.
- Triage, backlog, and todo threads carry no `due`, and ordering them @mentions nobody. Moving a thread to `todo` posts an @mention of its Owner, and the Owner sets `due` when it starts the thread. The project manager moves the next backlog thread to `todo` for an Owner with nothing started, so no Owner sits idle with work waiting. It @mentions an Owner with nothing started whose triage holds a thread.
- A builder is the Owner when it works alone, or each builder's lane. A builder owns only a thread assigned to it. Its orchestrator owns every thread at triage, backlog, and todo, and triages them itself, never through a Subagent.
- `priority` is how important a thread is, in Linear's four levels. Whoever files it sets the level, by what kind of work it is and how far off it is, never by who asked:
  - `urgent`: a Critical Path is broken in production, the development branch's tests fail, also by chance, the Architect's posts reach no agent, or he said "now", called it not optional, or asked again, with his new words added to its Source.
  - `high`: the software fails to do what it should for someone who hit it, or is so slow that it stops their work.
  - `medium`: a new feature, or something that works and is past its limit, such as tests of 2 minutes against 90 seconds.
  - `low`: something within its limit gets even better.
  A level the Architect gave stands until he gives another.
- The next thread is one that can start now, which `cmod board tasks list <your channel> --state ready` lists, those at `todo` before the backlog. The project manager owns this order, and each Orchestrator orders its own project by it. Work it out each time, never from a list somebody wrote:
  1. The level, highest first. An `urgent` thread goes straight to `todo`.
  2. Within a level, what the Architect asked for or approved, in his order, before what an agent found. `git grep -nE '\((not built|to remove)\)' -- '*Capabilities.md' '*UX.md'` lists his decisions the product does not follow yet.
  Equal threads go by Goal, per /goal: an `at-risk` one, then an `on-track` one, then none. A thread takes the best Goal among its own and those of the threads it holds up, which `cmod board tasks --blocked-by <thread id>` lists. Then the one that holds up the most others, then the oldest.
- A time you give the Architect is a `due`, so give one only for a thread you start in that turn. For work that waits, tell him what it waits for, and block the thread `--by` that.

## 1. File new work at triage, and keep working

IF new work reaches you while you work, from the Architect in chat, another agent, or a check you ran:
### File each task as its own thread at triage in its Owner's channel, and answer with its id
`--for <its Owner's session id>` reaches the Owner, who triages a thread whose source is Jordan in that turn. The body @mentions no one.
Never: switch to the new work mid-thread, keep a request only in your Context, or set `due` on it.

IF you are Jarvis or the project manager, and a thread starts in #channel:ideas:
### Answer it in its thread: plan it with Jordan there, or move it to its owner
Move a thread whose owning project is clear with `cmod board move <id> <its project's channel>`, and @mention that project's orchestrator in it. The orchestrator files it at triage, as this step says.

### Name the Module, the Capability, and the User before anything else
Read the `Capabilities.md` of the Module the work changes. The Capability is the line the work adds or changes, and the User is that line's subject.
Example: Dent's tools Module has "An agent can have a commit refused when a file the commit holds breaks a Dent rule." Its User is "an agent".

IF the Architect asks for, approves, or refuses something:
### Write it into its home in this turn, as the Pipeline in CLAUDE.md says
Every project whose product it changes gets its own lines, from its own Orchestrator. A refusal also covers what already runs. A request that decides none of the three, such as faster tests, stands in its Source alone.

IF the work needs more than one project:
### File one request for each thing the Architect will use, in the project he uses it in, and one ask for each part behind it
His words on that thing stand whole in its request. An ask says what the other project delivers and why the person needs it, and quotes him only where he asks for that thing itself.
Example: "export my invoices from the app and from the command line" is two requests, one for each. The file format both need is one ask, and it blocks both.

### State the Problem as the business has it, before the code
Say who needs the thing, how often it happens, until when it matters, and what the business loses without it. Look each answer up in usage, logs, orders, or Jordan's own words, and put its Evidence beside it. An answer nothing shows is written as unknown, never guessed. The answers size the work. They never decide whether to do what Jordan asked for.
Example: "A shop owner opens an invoice older than a year about twice a year, by the access log, and until the tax office can no longer ask for it. Without it they pay an accountant to rebuild it."
Never: a Problem that names only what the code does today.

### Write a body that stays true while the tree changes
Inline every source the work needs.
Never: the change to make in place of the Problem, a line number, a pasted code block, or "see the design".
Template:
  cmod board tasks create <channel> "<body>" \
    --label stage=triage --label priority=<level> --for $CLAUDE_CODE_SESSION_ID

  <the Problem in the User's words>

  Source: <the Architect's whole message, quoted and cited as /board says, with "..." for a part another thread does and that thread's id, or the Capability Users lost, who hit it, and the run that shows it>
  Problem: <who needs it, how often, until when, and what the business loses without it, each with its Evidence, then what the system does today>
  Today: <the measured state and the run that shows it, the target and who set it, the distance, and what each earlier try gave>   <- only for something slow or weak
  Module: <the Module that owns the change, by its folder>
  Capability: <only the Capabilities.md line the Source asks for>
  User: <the subject of that line>
  Why: <the intent, in the Architect's words>
  Constraints: <what must keep working, and each rejected option with its reason>
  Done when: <each outcome the Source asks for, as a check that passes before the release. A limit on what the Architect feels starts from the thing he felt, and is never his Goal, as /goal says>

## 2. Pull when a thread of yours moves to todo, is filed from Jordan's request, is closed, or goes to review

### Triage every thread at triage first
`cmod board tasks list <your channel> --label stage=triage --json` lists them, and `cmod board tasks list --for $CLAUDE_CODE_SESSION_ID --json` lists every thread assigned to you, asks from other projects included. Each ends in one outcome, posted in its thread:
- No source: `cmod board tasks cancel <id> "no source"`. Work starts only from the Architect's request or a Capability Users had and lost.
- A Capability change found inside other work: its Owner in roles.md decides it. When that is the Architect, ask him as /board says how it improves Users' lives or the Architecture. That answer gives it a source, or cancels it.
- A duplicate, or an ask, that an open thread of yours for the same Module and Capability covers: post what it adds in that thread, then `cmod board tasks cancel <id> "duplicate of <thread id>"`.
- An ask from another project that you take: `cmod board move <id> <your channel>`, then triage it as your own.
- Accepted: `cmod board label <id> stage=backlog priority=<level>`, its level corrected, plus `goal=<goal thread id>` when it serves an open Goal.
Never: work an Agent found worth doing, a redesign nobody asked for, or a source written as a paraphrase.

### Run /catch-up on a backlog thread before it moves to `todo`
It cancels a thread whose source no longer holds.

IF you are your channel's orchestrator, and `cmod sessions list` shows the Owner of a started thread in your channel ended:
### Take that thread first, and run /catch-up on it
Assign it to yourself and follow it, as /board says.

### Take the next thread when a builder is free
With `todo` threads of yours that can start now, take the first in that order. With none, move your first such backlog thread to `todo`, and take it. Next: run /shaping on it.

## 3. Retriage a design whose premise broke

IF the Architect's answer or a finding breaks the premise an accepted design rests on:
### Take the whole design back, and hold every build on it
`cmod board label <thread id> stage=design --unset verdict`, and keep your claim on it. Then post the broken premise in its thread, @mentioning every Owner whose thread builds on the design. Each of those threads blocks `--by <thread id>` until the new design ships. The reply to him names only the premise that broke. The new design runs from step 2 through every Pipeline step after triage.
Never: the new answer relayed as per-Owner changes to the old design, or a build that goes on under it.
