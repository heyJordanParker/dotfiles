# The build check reads Jordan's approval in the parent thread

## Problem
An orchestrator that splits work Jordan approved into one task per project cannot move those tasks to build. It happens on every split Proposal, until the check changes. Today it hit the tasks split from #th_an2i7ox2wbnh. The Board refused `stage=build` on #th_dj26xjjzq2bo, and three more open tasks would be refused the same way. Approved work then stands at `todo`, so the Board shows it as not started, and its owner spends a round asking whether the approval counts.

Today `require-accepted-verdicts-on-board-builds` reads one thread: the one being moved. Jordan answers in the thread that holds the Proposal, and the split tasks are other threads.

Source: #th_6htk6b2dcuht, from dent's report in #th_dj26xjjzq2bo-3505pj.

## packages/rulebook
### Capabilities
```diff
+ - An orchestrator can move a task to build when Jordan approved its work in the thread it was split from.
```
### Precedent
ServiceNow's change request: the approval sits on the change request, and its change tasks run under it with no approval of their own. Deviation: none.
### API changes
none. The rule keeps its name, and its description names the new case.
### Depends on
The Board's `read --json`, which already returns each thread's references, labels, and blocks.

## Overlaps
none

## UX changes
none

## Architecture
One rule file changes. No data, label, or command is added.

A thread moves to build when one of these is true. The first two are today's rule, unchanged:
1. Jarvis accepted its latest Plan.
2. Jordan answered in it since it last went to review.
3. New: it never went to review itself, and its first post names a parent thread that Jordan approved.

A thread is that parent only when all of these hold:
- It is at `stage=build`, so it passed this same check.
- It waits on the task, and its own assignee made it wait.
- Jordan answered in it since it last went to review.

The assignee's block is what links the two. Naming an approved thread in a first post is not enough, so a task cannot approve itself by a mention.

Jarvis's verdict on a parent does not carry over. /write-plan files each part of a big Plan as its own thread with its own design, and that stays.

A task that went to review follows its own verdict only, so a rejected task cannot pass through its parent.

## Verification
A read-only script with this logic already ran on the real Board. It passed the four open tasks split from #th_an2i7ox2wbnh. It refused #th_6htk6b2dcuht, which names that same thread without being split from it, and #th_byokqh67xmol, #th_wux5k4oezywp, and #th_orpjtoj6bqbh.

To run on the build:
- `packages/rulebook/tests/build-verdicts.sh` gains a run on a Board made for the test, because live threads change stage. It passes a split task. It refuses a task that only names the parent, a task linked by someone else's block, a task whose parent Jordan never answered, and a split task with its own rejected verdict.
- Every result the test prints today stays the same.

## Done when
- `rulebook check --command='cmod board label th_dj26xjjzq2bo stage=build'` reports no error while its parent is at build.
- The same command on #th_byokqh67xmol, which has no approval anywhere, is still refused.
