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
The Kanban Method's Operations Review, as today, now copied by its purpose. [Essential Kanban Condensed](https://www.thescrummaster.co.uk/wp-content/uploads/2019/09/Essential-Kanban-Condensed-v1.0.0.pdf) gives it as "to understand the balance between and across services, deploying resources to maximize the delivery of value aligned with customers' expectations". Finding work that is stuck is its Kanban Meeting. The same guide starts from what makes a service fit for its customer and from the "sources of dissatisfaction with the current system", which are steps 1, 2, and 5 here.
- Deviation: every 4 hours, where the guide suggests a slower rhythm for a review across services. Jordan set it. So one cause can stand in many reports, and it comes back with its growing cost instead of making room for a smaller one.
### API changes
The Skill is written new, from 3,200 to about 5,300 characters: [SKILL.md](SKILL.md).

| Today the retro is told | The new text |
| --- | --- |
| Which small faults to look for | Follow work from Jordan's request to what he can use, and find what all of it shares |
| Nothing about the backlogs | Read work that never started and work he never asked for: why it is there, what decided that it waits, and what kept each agent from ready work |
| Read /board and the project manager's file first | Read the instruction behind a cause last |
| Compare each number with the last report | Judge each number by what Jordan got for it |
| Bring the wording that fixes a Prompt | A cause that one more line would fix is a symptom, so ask why again |
| Nothing about what he already said | Search his words for each cause. One he named is his, and the retro reports only why it still happens |
| Report to the project manager | Report to Jarvis, correct it, then ask Jordan |

The schedule's command starts the session without our instructions:
```diff
- cmod sessions start '<prompt>' --title '4-hour retro' --cwd <parkerlabs>
+ cmod sessions start '<prompt>' --title '4-hour retro' --cwd <parkerlabs> -- --settings '{"claudeMdExcludes":
+   ["/Users/jordan/.claude/CLAUDE.md","/Users/jordan/.claude/rules/**",
+    "/Users/jordan/dotfiles/packages/claude/**","/Users/jordan/Developer/parkerlabs/CLAUDE.md"]}'
```
`claudeMdExcludes` is Claude Code's own setting. Two sessions started side by side on #time:2026-12-23T15:34Z were asked whether they hold the Pipeline, the table of who decides what, and this repository's roles. The one started as today answered yes three times, and the one with the setting no three times.

It names none of Jordan's points of 12-23.
### Depends on
/flow-numbers, `cmod telemetry sum`, and the Board, as today

## .claude/skills/service-delivery-review, in parkerlabs
### Capabilities
none
### Precedent
the Kanban Method's Service Delivery Review, as today: one service at a time, against its customer's expectations
### API changes
| | /service-delivery-review | /operations-review |
| --- | --- | --- |
| Asks | Does each project meet its Goals and dues? | Why does the way we work make this happen in every project? |
| Runs | each morning, with the flow numbers, and when Jordan asks | every 4 hours |
| Does | gets late work moving in its thread | changes nothing, and asks Jordan |

It no longer runs because the retro reported, and it judges a number by what Jordan waits for, never by the last review's.
### Depends on
/flow-numbers and /goal, as today

## .claude/skills/kanban-meeting and the project manager's file, in parkerlabs
### Capabilities
none
### Precedent
the Kanban Method, as today
### API changes
```diff
- When it reports, follow each fix its owner files until it ships.
+ File only the causes Jordan approves.
```
```diff
- - the newest 4-hour retro report's findings with no how-we-work thread. File each for its owner.
+ - a cause of a 4-hour retro Jordan approved, with no how-we-work thread. File it.
```
### Depends on
/operations-review

## Overlaps
- /service-delivery-review and the retro both held delivery against what Jordan expects. The table above splits them.
- The small faults stood in the retro and in /kanban-meeting. /kanban-meeting owns them. One was only in the retro, a post that asks nothing and changes nothing, and it goes: it is Evidence for a cause, never a finding.
- #th_6w3gk7hc3urn reviews each project's own product every 24 hours. This one reviews how all projects work.
- /retro in dotfiles is a postmortem of one project, run when Jordan says "retro". Its description also names "the project manager's scheduled retro", which has never run it. dotfiles owns that line.

## UX changes
Jordan gets the causes themselves, before anything is filed, designed, or fixed for them:
```text
Every 4 hours
├── 1. The retro reports at most three causes
├── 2. Jarvis checks them, and the retro corrects its report
├── 3. Jordan sees the causes Jarvis accepted, and approves or corrects them
└── 4. Only then is an approved cause filed at triage, as normal work
```
It is the order he gave the daily review of each project:
> And I should see the results of that & approve them personally (AFTER you ahve approved) before we act on them. I don't trust any retro process from you yet.
> <cite>Jordan, 12-23, #th_6w3gk7hc3urn-4gjypj</cite>

The project manager carries nothing between them. He has one open question from the retro at most: a newer one holds the causes he has not answered yet.

## Architecture
1. One Precedent, the Kanban Method.
2. It holds better than today, because each of its reviews has its own job again.
3. From first principles, a review needs what the customer expects, what he got, and what it cost. All three exist already, and the retro read none of them.
4. Today's text works against that, so it is written new and nothing is added beside it.
5. No call changes. It stays one session every 4 hours, and nobody waits on it.

The schedule, its thread, and its fresh session stay.

### Rejected
- **The list, plus "read Jordan's corrections".** It keeps telling the retro what to find.
- **/retro's five questions for every project.** Five fixed questions are a list again, and each covers one project alone.
- **A second review beside this one, or this one stopped.** Jordan refused both.

| Requirement, from his words | Longer list | /retro for all | New text |
| --- | :-: | :-: | :-: |
| The 4-hour retro stays, with none beside it | ✅ | ✅ | ✅ |
| It is not told what to find | ❌ | ❌ | ✅ |
| It questions how we work, and who wrote it | ❌ | ❌ | ✅ |
| It looks at the stats and the backlogs | ❌ | ❌ | ✅ |
| He approves the causes before we act on them | ❌ | ❌ | ✅ |
| It covers all projects | ✅ | ❌ | ✅ |

## Verification
Jordan judges a report, never only the text. Once this design is accepted, the next scheduled retro reads [SKILL.md](SKILL.md) from this folder, in place of today's text. Jarvis checks its report, and Jordan gets both in one Proposal. Until he answers, the retros after it read today's text.

It is the scheduled run, so no run is made up for a test. The report holds when at least one of its causes shows in several projects with what it cost, no post of Jordan's names it, and he says it is right.

## Done when
- Jordan approved the text and a cause that no post of his had named.
- The new text is on `master`, and the schedule starts the session without our instructions.

## Revisions
1. The first design.
2. After Jarvis's round 1:
   - Jordan sees the causes before any work on them, and the project manager no longer carries them.
   - The retro reads work that never started and work Jordan never asked for.
   - His general words come after the causes, and one he already named does not count as found.
   - He gets a real report with the text.
   - The session starts without our instructions.
   - /service-delivery-review has its own question and time.
