---
name: triage
description: Take on work the way Linear does. File new work to its Owner's triage, give each triaged thread one outcome, order the backlog, and pull the next thread into todo only when you have room. Use when new work reaches you from anyone, in chat or on the Board, when a thread of yours moves to todo or is filed from Jordan's request, when a thread you own is closed or goes to review, and when a design's premise breaks.
---

# Triage

- As in Linear, per Precedent.md, `triage`, `backlog`, and `todo` are unstarted, and `design`, `review`, `build`, and `verify` are started.
- Unstarted threads carry no `due`, and ordering them @mentions nobody. Moving one to `todo` @mentions its Owner, who sets `due` when it starts the thread. For an Owner with nothing started, the project manager moves its next backlog thread to `todo`, and @mentions it when its triage holds a thread.
- A builder owns only the threads assigned to it. Its orchestrator owns every thread at triage, backlog, and todo, and triages them itself, never through a Subagent.
- `priority` holds one of Linear's four levels. Whoever files a thread sets it, by the kind of work and how far off it is, never by who asked:
  - `urgent`: a Critical Path is broken in production, the development branch's tests fail, also by chance, the Architect's posts reach no agent, or he said "now", called it not optional, or asked again, with his new words added to its Source.
  - `high`: the software fails to do what it should for someone who hit it, or is so slow that it stops their work.
  - `medium`: a new feature, or something that works and is past its limit, such as tests of 2 minutes against 90 seconds.
  - `low`: something within its limit gets even better.
  A level the Architect gave stands until he gives another. Any other thread takes the highest level among its own and those of every thread it holds up, through each block between them. Its Owner raises the label when the block is made. `cmod board tasks --blocked-by <thread id>` lists one block at a time.
- The next thread is the first in this order that can start now, from `todo` before the backlog. `cmod board tasks list <your channel> --state ready` lists them. The project manager owns the order. Work it out each time, never from a written list:
  1. The level, highest first. An `urgent` thread goes straight to `todo`.
  2. Within a level, what the Architect asked for or approved, in his order, before what an agent found. `git grep -nE '\((not built|to remove)\)' -- '*Capabilities.md' '*UX.md'` lists his decisions the product does not follow yet.
  Equal threads go by Goal, per /goal: `at-risk`, then `on-track`, then none. A thread takes the best Goal the same way as its level. Then the one that holds up the most others, then the oldest.
- A time you give the Architect is a `due`, so give one only for a thread you start in that turn. For work that waits, tell him what it waits for, and block the thread `--by` that.

## 1. File new work at triage, and keep working

IF new work reaches you while you work, from anyone or from a check you ran:
### File each task as its own thread at triage in its Owner's channel, per /principle-rule-of-one, and answer with its id
`--for <its Owner's session id>` reaches the Owner, who triages a thread whose source is Jordan in that turn. The body @mentions no one.
Never: switch to the new work mid-thread or keep a request only in your Context.

IF you are Jarvis or the project manager, and a thread starts in @channel:ideas:
### Answer it in its thread: plan it with Jordan there, or move it to its owner
Once its owning project is clear, run `cmod board move <id> <its channel>`, and @mention its orchestrator in the thread, who files it at triage.

### Name the Module, the Capability, and the User before anything else
The Capability is the line the work adds to its Module's `Capabilities.md`, or changes there, and the User is that line's subject.
Example: Dent's tools Module has "An agent can have a commit refused when a file the commit holds breaks a Dent rule." Its User is "an agent".

IF the Architect asks for, approves, or refuses something:
### Write it into its home in this turn, as the Pipeline in CLAUDE.md says
Every project whose product it changes gets its own lines, from its own Orchestrator. A refusal also covers what already runs. A request that decides none of the three, such as faster tests, stands in its Source alone.

IF the work needs more than one project:
### File one request for each thing the Architect will use, in the project he uses it in, and one ask for each part behind it
His words on that thing stand whole in its request. An ask says what the other project delivers and why the person needs it, and quotes him only where he asks for that thing itself.
Example: "export my invoices from the app and from the command line" is two requests. The file format both need is one ask that blocks both.

### State the Problem as the business has it, before the code
Say who needs the thing, how often it happens, until when it matters, and what the business loses without it. Look each answer up in usage, logs, orders, or Jordan's own words, and put its Evidence beside it, or write that it is unknown, never a guess. The answers size the work, and never decide whether to do what Jordan asked for.
Example: "A shop owner opens an invoice older than a year about twice a year, by the access log, and until the tax office can no longer ask for it. Without it they pay an accountant to rebuild it."

### Write a body that stays true while the tree changes
Inline every source the work needs.
Never: the change to make in place of the Problem, a line number, a pasted code block, or "see the design".
Template:
  cmod board tasks create <channel> "<body>" \
    --label stage=triage --label priority=<level> --for $CLAUDE_CODE_SESSION_ID

  <the Problem in the User's words>

  Source: <the Architect's whole message, quoted and cited as /board says, with "..." for a part another thread does and that thread's id, or the Capability Users lost, who hit it, and the run that shows it>
  Problem: <each answer from the step above with its Evidence, then what the system does today>
  Measured: <the state today, and the run that shows it>   <- this and the next three only for something slow or weak
  Target: <the limit, and who set it>
  Distance: <from the measured state to the target>
  Tried: <what each earlier try gave, or "nothing yet">
  Module: <the Module that owns the change, by its folder>
  Capability: <only the Capabilities.md line the Source asks for>
  User: <the subject of that line>
  Why: <the intent, in the Architect's words>
  Constraints: <what must keep working, and each rejected option with its reason>
  Done when: <each outcome the Source asks for, as a check that passes before the release. A limit on what the Architect feels starts from the thing he felt, and is never his Goal, as /goal says>

## 2. Pull when a thread of yours moves to todo, is filed from Jordan's request, is closed, or goes to review

### Triage every thread at triage first
`cmod board tasks list <your channel> --label stage=triage --json` lists them, and `cmod board tasks list --for $CLAUDE_CODE_SESSION_ID --json` adds the asks from other projects. Each ends in one outcome, posted in its thread:
- No source: `cmod board tasks cancel <id> "no source"`. Work starts only from the Architect's request or a Capability Users had and lost.
- A Capability change found inside other work: its Owner in roles.md decides it. When that is the Architect, ask him as /board says how it improves Users' lives or the Architecture. That answer gives it a source, or cancels it.
- A duplicate: an open thread of yours has the same Problem, or delivers what the ask needs. Post what it adds there, then `cmod board tasks cancel <id> "duplicate of <thread id>"`. A fault that a larger change would also remove is no duplicate. It stays open until its own Done when passes, so its Owner can fix it before that change ships.
- An ask from another project that you take: `cmod board move <id> <your channel>`, then triage it as your own.
- Accepted: `cmod board label <id> stage=backlog priority=<level>`, its level corrected, plus `goal=<goal thread id>` when it serves an open Goal.
Never: work an Agent found worth doing, a redesign nobody asked for, or a paraphrased source.

### Run /catch-up on a backlog thread before it moves to `todo`
It cancels a thread whose source no longer holds.

IF you are your channel's orchestrator, and `cmod sessions list` shows the Owner of a started thread in your channel ended:
### Take that thread first, and run /catch-up on it
Assign it to yourself and follow it, as /board says.

### Take the next thread when a builder is free
Take your first `todo` thread, or with none, move your first backlog thread there. Then run /shaping on it.

IF that thread is small, such as a bug:
### Give the builder a batch of small threads
Add the other small ones that can start now, those in the same Module first, because the builder knows that code. You judge how many. Each keeps its own design, and an `urgent` one never waits for the rest. Assign the builder all of them, then name them in one @mention, in the first thread.

## 3. Retriage a design whose premise broke

IF the Architect corrects an accepted design, or his answer or a finding breaks its premise:
### Take the whole design back, and hold every build on it
`cmod board label <thread id> stage=design --unset verdict`, and keep your claim on it. Post the broken premise in its thread, @mentioning every Owner whose thread builds on the design. Each of those threads blocks `--by <thread id>` until the new design ships. The reply to him names only that premise, and no new Solution. Restart at /shaping, and run every step after it.
Never: the old design edited, the new answer relayed as per-Owner changes to the old design, or a build that goes on under it.
