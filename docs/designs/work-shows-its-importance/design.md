# Each task shows how important it is, and Jordan corrects it before the work starts

## Problem
Jordan can't see how important a task is until an agent has started it (#th_femejrha2pkj). An agent works that out from the text each time it picks its next task, and writes it nowhere.

- **Measured, 12-24:** 365 tasks are open, 276 of them wait to start, and none says how important it is.
- **Target:** every open task carries its importance, he can change it before the work starts, and the next pick follows it.
- **Tried before:** on 12-20 /triage copied Linear and left its priority out, because the Board had no such field. On 12-22 the order also counted how many tasks each one holds up. On 12-23 a list of every project's tasks was designed, and he refused it. None of them wrote the importance on the task.

So he finds out from what gets done. On 12-23 constructor's builder was making the new library, which he had ordered (#th_v6m5cujxkud4). The tests took 104 seconds against his limit of 90, and the order of work puts tests past their limit before everything else. So the project manager had the builder put the library down for the tests (#th_k6pnxuuj2mqp). Hours later he wrote:

> There is work that is non-negotiable – core functionality, bugs, etc. The software should work & work reasonably fast.
>
> There is new features – the software should solve problems better & solve more problems over time.
>
> There are aspirational goals – goals that we can chase all the rest of the time. Getting the software even faster, making it even better, etc.
>
> The problem is that there is nuance to achiving that (AIs are terrible at nuance) & we need a good way to get that information looked at from me.
>
> If the tests take 2 minutes, I wouldn't pick "stop all otehr work & work on this exclusively" as an option because it's not sensible.
>
> But I need good proposals to do that – with the current state measured, target state, delta, historical research. And formal importance so I can see the assigned importance early in the process & be able to correct.
> <cite>Jordan, 12-23, #th_c4hdoanvrip3-4r2cpj</cite>

### Each of his words, and what gives it
- **"non-negotiable", "new features", "aspirational goals":** the levels High, Medium, and Low.
- **"formal importance":** one level on every task.
- **"see the assigned importance early in the process":** the level is there when the task is filed, on its card in Triage, before anyone designs it.
- **"be able to correct":** he presses the level and picks another, and the next pick follows it.
- **"current state measured, target state, delta, historical research":** a task and a Proposal for something slow or weak hold all four.

Nothing else is in this design.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can see how important a task is before anyone starts it.
+ A person can change how important a task is, and the agents follow it.
+ A person can judge work on something slow or weak by how far off it is.
- A person can have what they asked for done before what an agent found.
+ A person can have what they asked for done before what an agent found, when both are equally important.
```
### Precedent
Linear, which /triage and the Board copy already. Its Triage is where a team reviews, updates, and prioritizes an issue before it enters the workflow, and a team can require a priority before an issue leaves it. The Board had no priority, so /triage left it out. Now it is whole.
```diff title="packages/agents/skills/triage/Precedent.md"
- - Deviation: a thread takes its priority from its Goal and from the threads it holds up <- the Board has no priority field, and no person sets one by hand
+ - Linear's priority is the label `priority`. An agent sets it when it files the thread, and the Architect corrects it.
```
### API changes
```diff title="The labels of a thread"
  stage, due, verdict, goal
+ priority=<urgent|high|medium|low>
```
The Board stores any label today, so cmod changes nothing.
```diff title="skills/triage/SKILL.md, in place of today's five ranks"
+ - `priority` is how important a thread is, in Linear's four levels. Whoever files it sets the level, by what kind of work it is and how far off it is, never by who asked:
+   - `urgent`: a Critical Path is broken in production, the development branch's tests fail, the Architect's posts reach no agent, or he said "now", called it not optional, or asked again, with his new words added to its Source.
+   - `high`: the software fails to do what it should for someone who hit it, or is so slow that it stops their work.
+   - `medium`: a new feature, or something that works and is past its limit, such as tests of 2 minutes against 90 seconds.
+   - `low`: something within its limit gets even better.
+   A level the Architect gave stands until he gives another.
+ - The next thread is one that can start now, those at `todo` before the backlog, in this order, which the project manager owns:
+   1. The level, highest first. An `urgent` thread goes straight to `todo`.
+   2. Within a level, what the Architect asked for or approved, before what an agent found.
+   Equal threads go by Goal, then by how many others they hold up, then the oldest, as today.
```
```diff title="skills/triage/SKILL.md, the template of a first post"
-     --label stage=triage --for $CLAUDE_CODE_SESSION_ID
+     --label stage=triage --label priority=<level> --for $CLAUDE_CODE_SESSION_ID
+   Today: <the measured state and the run that shows it, the target and who set it, the distance, and what each earlier try gave>   <- only for something slow or weak
```
```diff title="skills/present/SKILL.md, the Problem of a Proposal"
+ <every number of the thread's `Today:` line>   <- only for something slow or weak
```
- /triage, step 2: accepting a thread also corrects its `priority`. Its line on a suite past its limit goes, because the level says when that thread's turn comes.
- /board: a thread carries five labels.
### Depends on
/goal and /optimize, as today

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
+ An agent can have a task refused when it is filed without saying how important it is.
```
### Precedent
ESLint, as today
### API changes
`require-board-label-keys` accepts `priority` with its four values, and `require-stage-on-board-tasks` asks for it on every new task.
### Depends on
rulebook, as today

## cmod-web-ui
### Capabilities
```diff title="Capabilities.md"
+ A person sees how important a task is on its card and in its thread, and changes it there.
```
### Precedent
Linear, whose board view a project's Board copies already. A card and an open issue there show the priority as one icon, and pressing the icon opens the levels.
### API changes
One call sets the priority of a task. The project's Orchestrator builds this Module's part from #th_mhdkmkgb7l6u.
### Depends on
`cmod/Board`, as today

## Overlaps
The level is stored once, as the Board's label. /triage owns what each level means, and the web app only shows and sets it.

## UX changes
```diff title="cmod-web-ui, UX.md"
 ## Press Board beside a project's Overview
 Sees: the project's tasks in the columns Triage, Backlog, Todo, Design, Review, Build, Verify, and Done.
+Each card holds the icon of its level.
+
+## Press the icon of a level, on a card or in a task's thread
+Sees: Urgent, High, Medium, and Low, with a check on the one that is on. Picking another changes the icon at once.
+Goes to: stays
```
No other screen changes. The cards keep today's order, and Activity shows no level.

## Architecture
1. **One Precedent?** Yes, Linear.
2. **Does each Module's Precedent hold?** Yes. /triage loses the one deviation it had because the Board lacked a priority.
3. **First principles?** One fact is missing, how important a task is. It is needed before the work starts, by him to correct it and by the agent that picks its next task. So it is written once, on the task, by whoever files it. The order of work follows from it.
4. **Does today's Architecture support it?** Yes. The Board stores, lists, and filters labels, and keeps who set each.
5. **One simple call?** Yes, `cmod board label <thread id> priority=<level>`.

**What changes in the order of work:** work that makes a good thing even better goes last, also when he asked for it, because he calls it what "we can chase all the rest of the time". The level he sees decides, so a fault he raises to High goes before every Medium. Within a level, what he asked for goes before what an agent found. Tests past his limit no longer go first because of the limit alone.

**The wait:** one label on a new task. No screen or command gets slower.

**The parts, and what each does:**
```text
Whoever files a task     sets its level
Jordan, in the web app   changes it
        │
        ▼
The Board                keeps one level on each task, and who set it
        │
        ├──▶ the web app      draws the icon on the card and in the thread
        └──▶ an Orchestrator  takes the highest level first
The check on new tasks   refuses one that is filed without a level
```

**The build, in order:**
1. dotfiles: /triage, /board, and /present hold the four levels and the order, and the rules accept the label. The five ranks and the line on a suite past its limit go.
2. Each project's Orchestrator sets the level on its open tasks. Waits for 1.
3. dotfiles: the check refuses a new task without a level. Waits for 2.
4. cmod-web-ui: the icon on a card and in a thread, and its menu, on the Mac and the phone, in one release. Waits for 2, so he never sees a card without a level.

**The Decision it adds:** Each task has one of Linear's four priorities, set by what kind of work it is and how far off it is, and Jordan's correction holds. Rejected: an order each agent works out from the text, because he can't see or correct it. Rejected by him: a list of every project's tasks.

## Verification
- `rulebook check` gains no error in dotfiles or in any project with a Board channel.
- A task filed with no `priority` is refused, and one with a level is filed.
- In a headless browser, a press on a card's icon in Triage changes the level there, in the thread, and in `cmod board read`.

## Done when
- Every open task has a level before the icon goes out.
- He changes a level, and the next task its Orchestrator takes follows it.
- The next Proposal for something slow holds the measured state, the target, the distance, and what was tried.

## Revisions
- 9: the Proposal holds the whole of it: the measured state and what was tried, the case of 12-23, the parts, the build in order, and the Capability of his that changes.
- 8: the level decides the order of work, and who asked decides only within a level.
- 7: only what he asked for. The list of all tasks, its tabs, who asked, the reason in a row, and the new order of the cards are out.
