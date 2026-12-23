# Each piece of work shows how important it is

## Problem
Jordan can't see how important a piece of work is until an agent has started it (#th_femejrha2pkj). 372 threads are open in 17 channels, and 277 of them wait to start. /triage ranks them by who asked, then by Goal, then by what they hold up. Every orchestrator works that out again for each pick, and it is written nowhere.

The ranks also know no size. A test suite over 90 seconds went before every feature, at 2 minutes as at 20, until he refused that:

> If the tests take 2 minutes, I wouldn't pick "stop all otehr work & work on this exclusively" as an option because it's not sensible.
>
> But I need good proposals to do that – with the current state measured, target state, delta, historical research. And formal importance so I can see the assigned importance early in the process & be able to correct.
> <cite>Jordan, 12-23, #th_c4hdoanvrip3-4r2cpj</cite>

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can see how important a piece of work is before anyone starts it.
+ A person can change how important a piece of work is, and the agents follow it.
+ A person can judge work on something that is slow or weak by how far off it is.
```
### Precedent
Linear, which /triage copies already. The Board had no priority, so its Precedent.md left that part out. Now it is copied whole: the same four levels, set before a thread leaves triage, and the one order every list follows.
```diff title="packages/agents/skills/triage/Precedent.md"
- - Deviation: a thread takes its priority from its Goal and from the threads it holds up <- the Board has no priority field, and no person sets one by hand
+ - Linear's priority is the label `priority`: `urgent`, `high`, `medium`, or `low`. A thread gets it before it leaves triage, as Linear can require.
+ - Deviation: the first post says why the thread has its priority <- the Architect corrects it from that line, without opening the work
```
### API changes
**The label.** `cmod board label <thread id> priority=<urgent|high|medium|low>`. The Board stores and lists any label today, so `cmod board tasks list <channel> --label priority=high` works with no change in cmod.

**What each level means**, from his three kinds of work:

| Level | The work | When it starts |
| --- | --- | --- |
| `urgent` | Something that has to work is down, for Users or for him, or he said "now" | A builder stops for it |
| `high` | Something that has to work fails, or is so slow that it holds people up | Next |
| `medium` | A new feature: a problem solved better, or a new one solved | After `high` |
| `low` | Something that works well gets even better | When a builder has nothing above it |

The kind of work gives the level, and how far off it is moves it. A suite of 2 minutes against 90 seconds is `low`. One of an hour is `high`. A test that fails by chance is `high`, so it goes before new features and stops no builder.

His word on a thread is its level, in the web app or in a post, and no agent changes it after him.

**The order in /triage** changes in its first line alone:
```diff title="skills/triage/SKILL.md, the ranks"
- 1. In `todo`, a production outage on a Critical Path, a development branch whose tests fail ..., and work he marked "now" ...
+ 1. By `priority`. A thread that holds up a more important one takes that one's level.
  2. Work the Architect asked for or approved ... before anything an agent found.
  3. Within a rank, by Goal ...
  4. The thread that holds up the most others.
  5. The oldest.
```
Only `urgent` goes straight to `todo` and stops running work.

**Two lines in the first post of a thread:**
```diff title="skills/triage/SKILL.md, the template"
  Problem: ...
+ Priority: <level>, because <what it stops, for whom, and how often>
+ Today: <the measured state, the run that shows it, the target and who set it, the distance between them,
+   and each earlier try with what it gave>   <- only for work on something that is slow, fails, or could be better
```
/present shows both at the top of a Proposal for such work, before its Solution.
### Depends on
/goal for a Goal's status, and /optimize for the limits of speed, as today

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
+ An orchestrator can have a thread refused when it leaves triage with no priority.
```
### Precedent
ESLint, through rulebook, as today
### API changes
`require-board-label-keys` accepts `priority`. The rule that asks for a thread's lines at triage asks for the `priority` label once the thread moves to `backlog` or `todo`.
### Depends on
rulebook, as today

## Overlaps
- What he sees and presses is cmod-web-ui's: #th_mhdkmkgb7l6u.
- How long a suite may take stays in /optimize. How soon a slow one is fixed is its priority.

## UX changes
None here. The screen that shows the work and changes its priority is designed in #th_mhdkmkgb7l6u, and he gets both in one Proposal.

## Architecture
1. It copies one Precedent, Linear.
2. The Precedent holds for all of /triage once this ships, and one deviation goes.
3. From first principles, the order of work needs one stored fact, its importance, and a person who can change it. The rest of the order is worked out from what the Board holds.
4. Today the order is worked out with that fact missing. This stores it.
5. One call sets it, for him and for agents.

One wait changes: an orchestrator writes two more lines at triage. No program runs longer.

The Decision it adds:

**Each piece of work has one of four priorities, and the Architect's word sets it.** Agents ordered work by who asked for it, and one fixed rule put a slow test suite before everything. Each thread carries Linear's priority before it leaves triage, with its reason, and he can change it at any time. Rejected: a fixed rule for one kind of work, a number or a score, and a second label for the kind of work.

## Verification
- `rulebook check` in dotfiles reports 0 errors, and no project with a Board channel gains one.
- A move from triage to `backlog` with no priority is refused, and passes with one.
- `cmod board tasks list <channel> --state ready` against the `priority` label shows that no thread waits without one, a day after it ships.

## Done when
- Every thread that waits to start has a priority and its reason, in every channel.
- He changes a priority, and the next thread its orchestrator takes follows it.
- The next Proposal about something slow holds today's measure, the target, the distance, and what was tried.

## Revisions
1. The first design.
