# Each piece of work shows how important it is

## Problem
Jordan can't see how important a piece of work is until an agent has started it (#th_femejrha2pkj). 372 threads are open in 17 channels, and 277 of them wait to start. /triage ranks them by who asked, then by Goal, then by what they hold up. Every orchestrator works that out again for each pick, and it is written nowhere. Who asked stands only in the `Source:` text, in as many wordings as there are threads. A program that read it took a request of his for one an agent made.

The ranks also know no size. A test suite over 90 seconds went before every feature, at 2 minutes as at 20, until he refused that:

> If the tests take 2 minutes, I wouldn't pick "stop all otehr work & work on this exclusively" as an option because it's not sensible.
>
> But I need good proposals to do that – with the current state measured, target state, delta, historical research. And formal importance so I can see the assigned importance early in the process & be able to correct.
> <cite>Jordan, 12-23, #th_c4hdoanvrip3-4r2cpj</cite>

## packages/agents
### Capabilities
Every other line of the file stays.
```diff title="packages/agents/Capabilities.md"
- A person can have what they asked for done before what an agent found.
+ A person can have what they asked for done before equally important work an agent found.
+ A person can see how important a piece of work is, and who asked for it, before anyone starts it.
+ A person can change how important a piece of work is, and the agents follow it.
+ A person can judge work on something that is slow or weak by how far off it is.
```
The first line changes because of his own words: software that works comes first, then new features. So a fault that holds people up goes before a new feature he asked for, whoever found the fault. That is his to decide.
### Precedent
Linear, which /triage copies already. The Board had no priority, so its Precedent.md left that part out. Now it is copied whole: the same four levels, set when a thread is filed, corrected at triage, and first in the order of every list.
```diff title="packages/agents/skills/triage/Precedent.md"
- - Deviation: a thread takes its priority from its Goal and from the threads it holds up <- the Board has no priority field, and no person sets one by hand
+ - Linear's priority is the label `priority`: `urgent`, `high`, `medium`, or `low`. Its creator is the label `source`, because an agent files what a person asked for.
+ - Deviation: the first post says why the thread has its priority <- the Architect corrects it from that line, without opening the work
```
### API changes
```diff title="The labels of a thread"
  cmod board label <thread id> stage=<stage> | due=<time> | verdict=<accepted|rejected> | goal=<goal thread id>
+ cmod board label <thread id> priority=<urgent|high|medium|low>
+ cmod board label <thread id> source=<jordan|agent>
```
The Board stores, lists, and filters any label today, and keeps who set each one. So `cmod board tasks list <channel> --label priority=high` works with no change in cmod.

```diff title="skills/triage/SKILL.md, the levels and the order"
-- The flow copies Linear's issue workflow, as Precedent.md says: `triage`, `backlog`, and `todo` are unstarted, `design`, `review`, `build`, and `verify` are started, and a completed task is its Done. The Pipeline in CLAUDE.md names each step after triage.
+- The flow copies Linear's issue workflow, as Precedent.md says: `triage`, `backlog`, and `todo` are unstarted, `design`, `review`, `build`, and `verify` are started, and a completed task is its Done.
-- The next thread is one that can start now, which `cmod board tasks list <your channel> --state ready` lists. Those at `todo`, and then those in the backlog, stand in the order of the ranks below. The project manager owns the ranks, and each Orchestrator orders its own project by them. Work the order out each time, never from a list somebody wrote:
-  1. In `todo`, a production outage on a Critical Path, a development branch whose tests fail by chance or on every run, a fault that keeps the Architect's posts from reaching an agent, and work he marked "now", called not optional, or had to ask for again.
-  2. Work the Architect asked for or approved, with his words in its Source, before anything an agent found. `git grep -nE '\((not built|to remove)\)' -- '*Capabilities.md' '*UX.md'` lists each decision of his the product does not follow yet.
-  3. Within a rank, by Goal, per /goal: an `at-risk` Goal, then an `on-track` one, then no Goal. A thread takes the best Goal among its own and those of the threads it holds up, which `cmod board tasks --blocked-by <thread id>` lists.
+- `priority` is how important the work is, in Linear's four levels. What the work is gives its level, and how far off it is moves it. A level the Architect gave stands until he changes it, and the `Priority:` line keeps the agent's reason:
+  - `urgent`: what has to work is down for Users or for him, or he said "now". A builder stops for it.
+  - `high`: what has to work fails, or is slow enough to hold people up, such as a test that fails by chance. So is work he called not optional or asked for again, with his new words added to its Source.
+  - `medium`: a problem gets solved better, or a new one gets solved.
+  - `low`: what works well gets even better, such as a test suite of 2 minutes against a limit of 90 seconds.
+- `source` is `jordan` when his words in the Source ask for or approve the work, and `agent` when an agent found it.
+- `urgent` and `high` work goes straight to `todo`. The next thread is one that `cmod board tasks list <your channel> --state ready` lists, those at `todo` before the backlog, in this order. The project manager owns the order, and each Orchestrator applies it to its own project:
+  1. By `priority`. A thread that holds up a more important one goes with that one.
+  2. `source=jordan` first. `git grep -nE '\((not built|to remove)\)' -- '*Capabilities.md' '*UX.md'` lists each decision of his the product does not follow yet.
+  3. By Goal, per /goal: `at-risk`, then `on-track`, then none. A thread takes the best Goal among its own and those of the threads `cmod board tasks --blocked-by <thread id>` lists.
-  5. The oldest.
-  Threads from one message of the Architect take the rank of the highest one among them, and start in his order.
-- Work of the first rank goes straight to `todo`, from the backlog too. A request he repeats is already late, so its Owner adds his new words to its Source.
+  5. The oldest, and threads from one message of the Architect in his order.
```
```diff title="skills/triage/SKILL.md, the template of a first post"
-    --label stage=triage --for $CLAUDE_CODE_SESSION_ID
+    --label stage=triage --label priority=<level> --label source=<jordan or agent> \
+    --for $CLAUDE_CODE_SESSION_ID
+  Priority: <its level>, because <what it stops, for whom, and how often>
+  Today: <the measured state and the run that shows it, the target and who set it, the distance between them, and what each earlier try gave>   <- only for work that makes something faster or better
```
```diff title="skills/triage/SKILL.md, step 2"
-- Accepted: `cmod board label <id> stage=backlog`, plus `goal=<goal thread id>` when it serves an open Goal.
+- Accepted: `cmod board label <id> stage=backlog`, plus `goal=<goal thread id>` when it serves an open Goal, with its `priority`, `source`, and `Priority:` line right.
-### Weigh the thread that fixes its cause against your other work
-File it when none holds it. How far the suite is past the limit, and what each run costs the work that waits on it, decide when it goes. Say why in its thread.
+### File the thread that fixes its cause, when none holds it
+How far the suite is past the limit, and what each run costs the work that waits on it, give its `priority`.
-With `todo` threads of yours that can start now, take the first in that order. With none, move your first such backlog thread to `todo`, and take it. Next: run /shaping on it.
+Take the first in the order above. One from the backlog moves to `todo` first. Next: run /shaping on it.
```
```diff title="skills/board/SKILL.md"
-- A thread carries only four labels:
-  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`. A completed task is its Done
+- A thread carries only six labels:
+  - `stage`: Linear's status, one of `triage`, `backlog`, `todo`, `design`, `review`, `build`, `verify`, then a completed task
+  - `priority` and `source`: how important the work is and who asked, per /triage
-It is the assignee, `task.for`, of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --for <its session id>`, then `cmod board tasks block <your thread id> --by <the ask's id>`. It moves the ask into its own channel and works it there. One canceled as a duplicate names the thread that covers it: block yours on that.
+It is the assignee, `task.for`, of the open threads `cmod board tasks list <its channel> --json` lists. `cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label priority=<level> --label source=<jordan or agent> --for <its session id>`, then `cmod board tasks block <your thread id> --by <the ask's id>`. It moves the ask into its own channel and works it there. One canceled as a duplicate names the thread that covers it: block yours on that.
-Until he answers, correct it in place. His next post wakes you. When it does not answer, ask again. Delete one you no longer need. His answer approves only what the question showed him, and holds until the work changes that.
+When his next post does not answer, ask again. Delete one you no longer need. His answer approves only what the question showed him, and holds until the work changes that.
```
```diff title="skills/present/SKILL.md, the template of a Proposal"
-  <who is stopped today, at which step of their work, how often, and what it costs them, from the thread's Problem line>
+  <who is stopped today, at which step of their work, how often, and what it costs them, from the thread's Problem line, with every number of its Today line>
-The Architect reads headings first, and a path or a word such as "Modules" tells him neither what changes nor why two folders share a section.
+He reads headings first, and a path or a word such as "Modules" tells him neither what changes nor why.
```
All three Skills are at their length limit. So step 3 of /triage, a design whose premise broke, moves whole into `skills/triage/retriage.md`, which only that case opens. /board loses one sentence it says twice, that a question to him is corrected in place until he answers.
### Depends on
/goal for a Goal's status, and /optimize for the limits of speed, as today

## packages/rulebook
### Capabilities
Every other line of the file stays.
```diff title="packages/rulebook/Capabilities.md"
+ An agent can have a task refused when it is filed without saying how important it is and who asked for it.
+ A person can trust that no agent changes a priority they set.
```
### Precedent
ESLint, through rulebook, as today
### API changes
- `require-board-label-keys` accepts `priority` with its four levels, and `source` with `jordan` or `agent`.
- `require-stage-on-board-tasks` asks for `priority` and `source` beside `stage`, on every new task.
- `require-sections-in-triage-bodies` asks for the `Priority:` line.
- `block-changes-of-jordans-priority` is new. It reads the thread's `labelChanges`, and refuses to change or unset a `priority` he set last, unless he posted in the thread since. So when he names another level in a post, the agent can set it.
### Depends on
rulebook, and `cmod board read`, as today

## The project manager's /kanban-meeting, in parkerlabs
### Capabilities
None. It keeps the two labels on every open thread.
### Precedent
The Kanban Method, as today
### API changes
```diff title=".claude/skills/kanban-meeting/SKILL.md, step 1, how it finds his requests"
-   asked:($m.text|test("Source: Jordan|cite>Jordan")), text:($m.text[:60]|gsub("\n";" ")),
+   asked:($m.labels.source=="jordan"), text:($m.text[:60]|gsub("\n";" ")),
```
```diff title=".claude/skills/kanban-meeting/SKILL.md, step 4"
+ - an open thread with no `priority` or no `source`, such as one Jordan wrote himself. Ask its owner to set both.
```
### Depends on
/triage and /board, as today

## Overlaps
- What he sees and presses is cmod-web-ui's: #th_mhdkmkgb7l6u. It reads both labels and the `Priority:` line, and how an owner hears that he made something urgent is decided there.
- Who asked for a task is the label `source`, and it belongs here. The `Source:` line keeps his words, and no program works out from it who asked.
- How long a suite may take stays in /optimize. How soon a slow one is fixed is its priority.

## UX changes
None here. The screen that shows the work and changes its priority is designed in #th_mhdkmkgb7l6u, and he gets both in one Proposal.

## Architecture
1. It copies one Precedent, Linear.
2. The Precedent holds for all of /triage once this ships, and the deviation on priority goes.
3. From first principles, the order of work needs two stored facts, how important it is and who asked. Its reason is a line of the first post. The order, the lists, and the counts are worked out from them.
4. Today the order is worked out from prose, by each agent, at each pick. This stores both facts, and the Board already keeps who set them.
5. One call sets a level, for him and for agents.

**The wait:** an agent writes one more line and two labels when it files a task. The new rule reads one thread, which takes 0.14 seconds, and only when a command sets a `priority`.

**The build, in order:**
1. The rules accept the two labels, and /triage, /board, /present, and /kanban-meeting change.
2. Each orchestrator sets both labels on its open tasks, 382 across all channels, with the reason in each first post.
3. The rules ask for them on every new task.
4. The screen of #th_mhdkmkgb7l6u goes out, so he never opens a list that says "No priority" on every row.

The Decision it adds, `0017-the-architect-sets-how-important-work-is.md`:

**Each piece of work has one of Linear's four priorities, and the Architect's word sets it.** Agents ordered work by who asked for it, and one fixed rule put a slow test suite before everything. Each task now carries its priority, the reason, and who asked from the moment it is filed, and he can change the priority at any time. Rejected: a fixed rule for one kind of work, a number or a score, a label for the kind of work, and reading who asked from the text.

## Verification
- `rulebook check` in dotfiles reports 0 errors, and no project with a Board channel gains one.
- On a separate Board: a task filed with no `priority` or no `source` is refused, and passes with both. A `priority` he set is refused to an agent, and passes after a new post of his.
- `cmod board tasks list <channel> --label '!priority'`, and the same for `source`, print no task in any channel before the screen goes out.

## Done when
- Every open task in every channel has a priority, its reason, and who asked for it.
- He changes a priority, and the next thread its orchestrator takes follows it.
- The next Proposal about something slow holds today's measure, the target, the distance, and what was tried.

## Revisions
1. The first design.
2. Who asked for the work is a label too. Both labels are set when a task is filed, not when it leaves triage. No agent can change a level he set. The Capability on work he asked for changes openly. Every Prompt line stands here finished.
3. When he changes a level, the `Priority:` line keeps the agent's reason, so he can read what it was.
