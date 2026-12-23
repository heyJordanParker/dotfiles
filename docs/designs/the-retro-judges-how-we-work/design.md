# The retro judges how we work

## Problem
Jordan finds the flaws in how we work himself, and writes them down (#th_uz2t4m5zmotl). In the 24 hours before #time:2026-12-23T12:57Z he wrote 227 posts in 82 threads. The retro runs every 4 hours and brings back late threads and missing claims.

> our retro process is f\*cking retarded. you're biasing the agents stupidly and are holding ZERO f\*cking critical thinking about HOW WE ACTUALLY F\*CKING WORK
> <cite>Jordan, 12-23, #th_uz2t4m5zmotl-4egmpj</cite>

> We're not f\*cking stopping the 4-hour retro.
>
> FIX THE CORE F\*CKING ISSUES. STOP F\*CKING OFFERING HACKS.
> <cite>Jordan, 12-23, #th_uz2t4m5zmotl-4egmpj</cite>

Cause: the retro is a second walk of the Board. /kanban-meeting looks for late, idle, and unclaimed threads every 30 minutes, and the retro gets nearly the same list. It reads our Process first, so the Process is the standard it checks others against. It holds each number against the last report, so a bad number that stays bad reads "same".

What that cost, read from the 37 reports since 12-16:
- No report names what any work cost. In the 4 hours before #time:2026-12-23T15:12Z, the agents of this repository, Jarvis and the project manager, spent $834, and every other project together about $510.
- A word search of the 76 findings in the last 12 reports finds one that names an Architecture, a Precedent, or a redesign.

## .claude/skills/operations-review, in parkerlabs
### Capabilities
```diff
+ Jordan can read what is fundamentally wrong with how we work before he finds it himself.
```
This repository keeps no `Capabilities.md`, so the line stands here.
### Precedent
The Kanban Method's Operations Review, as today, now copied by its purpose. [Essential Kanban Condensed](https://www.thescrummaster.co.uk/wp-content/uploads/2019/09/Essential-Kanban-Condensed-v1.0.0.pdf) gives it as "to understand the balance between and across services, deploying resources to maximize the delivery of value aligned with customers' expectations". Finding work that is stuck is its Kanban Meeting. The same guide starts from what makes a service fit for its customer and from the "sources of dissatisfaction with the current system", which are steps 1 and 2 here.
- Deviation: every 4 hours, where the guide suggests a slower rhythm for a review across services. Jordan set it. So one cause can stand in many reports, and it comes back with its growing cost instead of making room for a smaller one.
### API changes
none. The Skill is written new, from 3,200 to about 4,100 characters: [SKILL.md](SKILL.md).

| Today the retro is told | The new text |
| --- | --- |
| Which small faults to look for | Follow work from Jordan's words to what he can use, and find what all of it shares |
| Read /board and the project manager's file first | Read the instruction behind a cause last, so it is no standard |
| Compare each number with the last report | Judge each number by what Jordan got for it |
| Bring the wording that fixes a Prompt | A cause that one more line would fix is a symptom, so ask why again |
| Write "on the Board" for a project with no fault | Say which work it followed, and how it tried to prove itself wrong |

It names none of Jordan's points of 12-23, so what it finds is its own.
### Depends on
/flow-numbers, `cmod telemetry sum`, and the Board, as today

## .claude/skills/kanban-meeting and the project manager's file, in parkerlabs
### Capabilities
none
### Precedent
the Kanban Method, as today
### API changes
```diff
- When it reports, follow each fix its owner files until it ships.
+ Act on a cause of it only once Jordan approves its Proposal.
```
```diff
- - the newest 4-hour retro report's findings with no how-we-work thread. File each for its owner.
+ - the newest 4-hour retro's causes with no how-we-work thread. File each, and follow it until it ships.
```
He wrote on 12-23, about another review: "I don't trust any retro process from you yet", and that he approves its results after Jarvis and before anyone acts. Every change to how we work is his in roles.md too.
### Depends on
/operations-review

## Overlaps
- The small faults stood in the retro and in /kanban-meeting. /kanban-meeting owns them. One was only in the retro, a post that asks nothing and changes nothing, and it goes: it is Evidence for a cause, never a finding.
- #th_6w3gk7hc3urn reviews each project's own product every 24 hours. This one reviews how all projects work.
- /retro in dotfiles is a postmortem of one project, run when Jordan says "retro". Its description also names "the project manager's scheduled retro", which has never run it. dotfiles owns that line.

## UX changes
A cause from the retro reaches Jordan as one Proposal in its own thread, after Jarvis accepted its design. The reports stay in the retro thread, with no tag for him.

## Architecture
1. One Precedent, the Kanban Method.
2. It holds better than today, because each of its reviews has its own job again.
3. From first principles, a review needs what the customer expects, what he got, and what it cost. All three exist already, and the retro read none of them.
4. Today's text works against that, so it is written new and nothing is added beside it.
5. No call changes.

The schedule, its thread, and its fresh session stay. That session runs as no agent of ours, so it does not carry the project manager's instructions.

### Rejected
- **The list, plus "read Jordan's corrections".** It keeps telling the retro what to find.
- **/retro's five questions for every project.** Five fixed questions are a list again, and each covers one project alone.
- **A second review beside this one, or this one stopped.** Jordan refused both.

| Requirement, from his words | Longer list | /retro for all | New text |
| --- | :-: | :-: | :-: |
| The 4-hour retro stays, with none beside it | ✅ | ✅ | ✅ |
| It is not told what to find | ❌ | ❌ | ✅ |
| It questions how we work, and who wrote it | ❌ | ❌ | ✅ |
| It looks at the stats and backlogs | ❌ | ❌ | ✅ |
| It covers all projects | ✅ | ❌ | ✅ |

## Verification
Its output is seen in the retro thread, so the scheduled runs after the push show whether it holds, and no run is made up for a test. It holds when a report names a cause that shows in several projects, with what it cost, and that cause is not a late thread or a missing claim. The project manager reads the first three reports against Jordan's posts of the same hours.

## Done when
- Jordan approved the Proposal, and the new text is on `master`.
- A scheduled retro reports the causes behind his points of 12-23 from its own reading.

## Revisions
1. The first design.
