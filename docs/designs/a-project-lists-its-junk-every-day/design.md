# A project lists its junk every day, and Jordan decides what is done about it

## Problem
Jordan is the only one who finds that a whole project has filled up with patches (#th_6w3gk7hc3urn). The same faults come back, because each gets its own thread and nobody looks at the system they share. cmod's main branch took 269 fixes in 7 days, and about 140 of them are about sessions or messages.

> make the review every 24h, not every monday. And I should see the results of that & approve them personally (AFTER you ahve approved) before we act on them.
> <cite>Jordan, 12-23, #th_6w3gk7hc3urn-4gjypj</cite>

Cause: /architecture-review starts from measures of the code, and nothing starts it. It ran on two projects, both on 12-17.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ - A person can see every day what slows a project down, and decide what is done about it.
```
### Precedent
How Google's engineers manage technical debt: ask the engineers what slows them down, keep one list, pay it off by cost. Deviation: every 24 hours in place of every quarter, and Jordan approves each problem first. Both are his words.
### API changes
/architecture-review keeps its name and its measures, and becomes six steps:
```diff title="skills/architecture-review/SKILL.md"
- 1. Install, 2. Map, 3. Measure every check, 4. Turn leads into findings, 5. Report
+ 1. Find what slowed the project's agents down since the last review
+ 2. Look at the whole project
+ 3. Measure a problem whose cost or place is not clear yet
+ 4. Bring the list up to date
+ 5. Have Jarvis check it, then ask Jordan
+ 6. File each problem he approved with /triage
```
### Depends on
/board, /triage, /present

## Overlaps
/retro judges how the work ran, and this one the code. The project manager owns the schedule that starts it, and Jarvis his check of each list.

## UX changes
Jordan gets one question per project when its list has something new, and none on a day when nothing changed. While he has not answered, that question is kept current, so he never has two.

## Architecture
1. One Precedent, Google's.
2. It holds for the whole review.
3. The list is one fact with one home, one thread in the project's channel.
4. The Skill exists, so it changes in place. No new Skill, file, or label.
5. No call changes.

A full measurement clones the repository, so it runs only for a problem whose cost is not clear, and no longer on every review.

## Verification
`rulebook check` finds no error in the Skill. Its output is seen every day, in the list Jarvis checks and Jordan answers, as /remember step 5 says.

## Done when
- The Skill is on `master`, and the project manager's schedule starts it in every project.
- Every project has had a review within one 24 hour span, and each list reached Jordan after Jarvis accepted it.
- No work on a list started before his approval.

## Revisions
1. The first design, from the Process he approved.
