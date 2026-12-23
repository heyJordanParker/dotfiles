# Each piece of work shows how important it is

## Problem
Jordan can't see how important a piece of work is until an agent has started it (#th_femejrha2pkj). /triage ranks the 382 open threads from their prose. Each orchestrator works that out again at each pick, and it is written nowhere. A program that read who asked from the `Source:` text took a request of his for one an agent made.

The ranks know neither kind nor size. A fault, a new feature, and an improvement he asked for stand in one line. A test suite over 90 seconds went before every feature, at 2 minutes as at 20:

> If the tests take 2 minutes, I wouldn't pick "stop all otehr work & work on this exclusively" as an option because it's not sensible.
>
> But I need good proposals to do that – with the current state measured, target state, delta, historical research. And formal importance so I can see the assigned importance early in the process & be able to correct.
> <cite>Jordan, 12-23, #th_c4hdoanvrip3-4r2cpj</cite>

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
  A person can have what they asked for done before what an agent found.
+ A person can see how important a piece of work is, and who started it, before anyone builds it.
+ A person can have software that doesn't work fixed before the new features they asked for.
+ A person can change how important a piece of work is, and the agents follow it.
+ A person can judge work on something that is slow or weak by how far off it is.
```
### Precedent
Linear, which /triage copies already. Its priority was left out, because the Board had none. Now it is whole.
```diff title="packages/agents/skills/triage/Precedent.md"
- - Deviation: a thread takes its priority from its Goal and from the threads it holds up <- the Board has no priority field, and no person sets one by hand
+ - Linear's priority is the label `priority`. Its creator, which never changes, is the label `source`, because an agent files what a person asked for.
+ - Deviation: the first post says why the thread has its priority <- the Architect corrects it from that line, without opening the work
```
### API changes
The Board stores and filters any label today, and keeps who set it. So cmod needs no change.
```diff title="The labels of a thread"
+ cmod board label <thread id> priority=<urgent|high|medium|low>
+ cmod board label <thread id> source=<jordan|agent>
```
```diff title="skills/triage/SKILL.md, in place of today's three ranks and the two lines after them"
+ - `priority` is how important the work is, in Linear's four levels. It says what kind of work it is and how far off, and never who asked:
+   - `urgent`: a Critical Path is broken for Users or the Architect, the development branch's tests fail by chance or on every run, or he said "now", called it not optional, or asked again, with his new words added to its Source. An outage or his "now" stops a builder.
+   - `high`: the software fails to do what it should for someone who hit it, or is so slow that it stops people's work.
+   - `medium`: a new feature solves a problem, or what works looks wrong or is past its limit, such as tests of 2 minutes against 90 seconds, even when he set or repeated that limit.
+   - `low`: what works within its limit gets even better.
+ - A level he gave stands until he gives another. The `Priority:` line keeps the agent's reason, and quotes a level he gave in a post.
+ - `source` is who started the work, `jordan` or `agent`. His approval never changes it.
+ - `urgent` work goes straight to `todo`. The next thread is one `cmod board tasks list <your channel> --state ready` lists, those at `todo` before the backlog, in this order, which the project manager owns:
+   1. `urgent` work.
+   2. What he asked for or approved, and what he gave `high`: first `high`, then `medium`. `git grep -nE '\((not built|to remove)\)' -- '*Capabilities.md' '*UX.md'` lists each decision of his the product does not follow yet.
+   3. What an agent found: first `high`, then `medium`. A limit of his that an agent finds crossed belongs here.
+   4. `low` work, his first.
+   Threads that stand equal go by Goal, per /goal: `at-risk`, then `on-track`, then none. Then the one that holds up the most others, then the oldest. A thread that holds up others, which `cmod board tasks --blocked-by <thread id>` lists, takes the best place and Goal among them.
+   Threads from one message of his start in his order, from the first one's place. One he gave a level goes by it.
```
```diff title="skills/triage/SKILL.md, the template of a first post"
-     --label stage=triage --for $CLAUDE_CODE_SESSION_ID
+     --label stage=triage --label priority=<level> --label source=<jordan or agent> \
+     --for $CLAUDE_CODE_SESSION_ID
+   Priority: <its level>, because <what it stops, for whom, and how often>
+   Today: <the measured state and the run that shows it, the target and who set it, the distance, and what each earlier try gave>   <- only for slow or weak work
```
- /triage, step 2: accepting a thread also sets its `priority`, `source`, and `Priority:` line right. A suite past its limit gets a thread, and its `priority` says when it goes, in place of the line that weighs it.
- /triage, step 3, a design whose premise broke, moves whole into `skills/triage/retriage.md`. Only that case opens it, and /triage stays under its length limit.
- /board: a thread carries six labels, the four of today, `priority`, and `source`. The ask to another project carries both.
- /present: a Proposal's Problem holds every number of the thread's `Today:` line.
### Depends on
/goal for a Goal's status, and /optimize for the limits of speed, as today

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
+ An agent can have a task refused when it is filed without saying how important it is and who started it.
+ A person can trust that no agent changes a priority they gave.
```
### Precedent
ESLint, through rulebook, as today
### API changes
- `require-board-label-keys` accepts both labels, each with its values above.
- `require-stage-on-board-tasks` asks for both on every new task, and `require-sections-in-triage-bodies` for the `Priority:` line.
- `block-changes-of-jordans-priority` is new. A level is his when he set the label himself, or when the `Priority:` line quotes a post of his. An agent changes it only after that line quotes a post he wrote after the level last changed. So a later question of his opens nothing:

```diff title="A level he gives in a post, in the thread's first post"
- Priority: medium, because an export of 2 minutes still finishes
+ Priority: high, "<his words>" #<his post>. The agent's reason was: an export of 2 minutes still finishes
```
### Depends on
rulebook, and `cmod board read`, as today

## The project manager's /kanban-meeting, in parkerlabs
### Capabilities
None
### Precedent
The Kanban Method, as today
### API changes
It finds his requests by `source=jordan`, no longer by the text. It asks the owner of an open thread that lacks either label to set both.
### Depends on
/triage and /board, as today

## Overlaps
- The screen that shows and changes the priority is #th_mhdkmkgb7l6u. How an owner hears that he made something urgent is decided there.
- The level is no turn: his `medium` feature starts before an agent's `high` fault. So the screen's groups never say what is next.
- CLAUDE.md and the collaboration rules put what he asks for first, and that stays true. Only his `low` work waits, by his own words: "goals that we can chase all the rest of the time".

## UX changes
None here. He gets this and the screen in one Proposal.

## Architecture
**What goes first, against today:**
- **A Critical Path is broken, the development branch's tests fail, or he said "now" or asked again:** first, as today.
- **What he asked for or approved,** such as #th_dd5qjepn2x2h and #th_o5rqkjbfjl2x: before all an agent found, as today. A fault he reported now goes before his features, and no longer waits behind older ones.
- **Tests of 2 minutes against his 90 seconds, found by an agent:** after the faults agents found. Today they go with his features.
- **Making a good thing better, also when he asked:** last. Today what he asked for goes with his features.

**What it costs him:** a fault an agent found, on no Critical Path, still waits for his features, as today. He complained about the other order this morning, in #th_ewb6uya6ikmx-49d1pj. The Proposal shows him both.

**The wait:** two labels and one line on each new task. The new rule reads one thread, in 0.14 seconds, only when a command sets a `priority`.

**The build, in order:** the rules accept the labels and the Skills change, each orchestrator sets both on its open tasks, the rules ask for them on new tasks, then the screen goes out.

**The Decision it adds,** `0017-the-architect-sets-how-important-work-is.md`: Each piece of work has one of Linear's four priorities, and the Architect's word sets it. It says what kind of work it is and how far off, and who asked decides only the turn. Rejected: one level for all he asks for, a fixed rule for one kind of work, a score, and reading who asked from the text.

## Verification
- `rulebook check` gains no error in dotfiles or in any project with a Board channel.
- On a separate Board, a task with no `priority` or `source` is refused. A level he gave, by hand or in a post, is refused to an agent, also after a question of his, and passes once the line quotes his newer post.

## Done when
- Every open task has a priority, its reason, and who started it, before the screen goes out.
- The next task the cmod orchestrator takes is one he asked for or approved, unless an `urgent` one waits, and a fault he reported goes before his features.
- He changes a priority, and the next thread its orchestrator takes follows it.
- The next Proposal about something slow holds today's measure, the target, the distance, and what was tried.
