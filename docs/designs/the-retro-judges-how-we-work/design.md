# The retro judges how we work

## Problem
Jordan finds the flaws in how we work himself, and writes them down (#th_uz2t4m5zmotl). In the 24 hours before #time:2026-12-23T12:57Z he wrote 227 posts in 82 threads. The retro runs every 4 hours and brings back late threads and missing claims.

> our retro process is f\*cking retarded. you're biasing the agents stupidly and are holding ZERO f\*cking critical thinking about HOW WE ACTUALLY F\*CKING WORK
> <cite>Jordan, 12-23, #th_uz2t4m5zmotl-4egmpj</cite>

Cause: the retro is a second walk of the Board. /kanban-meeting looks for late, idle, and unclaimed threads every 30 minutes, and the retro gets nearly the same list. It reads our Process first, so the Process is the standard it checks others against. It holds each number against the last report, so a bad number that stays bad reads "same".

What that cost, read from the 37 reports since 12-16:
- No report names what any work cost. In the 4 hours before #time:2026-12-23T15:12Z, the agents of this repository, Jarvis and the project manager, spent $834, and every other project together about $510.
- Of the 76 findings in the last 12 reports, a word search finds one that names an Architecture, a Precedent, or a redesign.

## .claude/skills/operations-review, in parkerlabs
### Capabilities
```diff
+ Jordan can read what is fundamentally wrong with how we work before he finds it himself.
```
This repository keeps no `Capabilities.md`, so the line stands here.
### Precedent
The Kanban Method's Operations Review, as today, now copied by its purpose. [Essential Kanban Condensed](https://www.thescrummaster.co.uk/wp-content/uploads/2019/09/Essential-Kanban-Condensed-v1.0.0.pdf) gives it as "to understand the balance between and across services, deploying resources to maximize the delivery of value aligned with customers' expectations". Finding work that is stuck is its Kanban Meeting.
- Deviation: every 4 hours, where the guide suggests a slower rhythm for a review across services. Jordan set it. So one cause can stand in many reports, and it comes back with its growing cost instead of making room for a smaller one.
### API changes
The Skill is written new, from 3,200 to about 7,300 characters: [SKILL.md](SKILL.md).

- **What to find:** <del>a list of small faults</del> what all the work shares, followed from Jordan's request to what he can use.
- **Backlogs:** <del>nothing</del> why work that never started waits, and why work he never asked for is there.
- **Our Process:** <del>read first</del> read last, once a cause leads to it.
- **A number:** <del>compared with the last report</del> judged by what Jordan got for it.
- **A finding:** <del>the wording that fixes a Prompt</del> the decision behind it. A cause that one more line would fix is a symptom.
- **Jordan's words:** <del>nothing</del> a cause he already named is his, and the retro says only why it still happens.
- **The report:** <del>a new one each time, for the project manager to act on</del> one list in one thread, which Jarvis checks and Jordan answers.

The schedule's command starts the session without our instructions:
```diff
- cmod sessions start '<prompt>' --title '4-hour retro' --cwd <parkerlabs>
+ cmod sessions start '<prompt>' --title '4-hour retro' --cwd <parkerlabs> -- --settings '{"claudeMdExcludes":
+   ["/Users/jordan/.claude/CLAUDE.md","/Users/jordan/.claude/rules/**",
+    "/Users/jordan/dotfiles/packages/claude/**","/Users/jordan/Developer/parkerlabs/CLAUDE.md"]}'
```
The list copies /architecture-review, which keeps one ranked list for each project, checked by Jarvis and approved by Jordan. The project manager creates its thread once, as a task, because a task's assignee may edit its first post. Each review assigns it to itself.

Jordan's replies in the thread are the record of what he decided. Only the review that runs now edits the list, from all of those replies, so no session can lose one of his answers:
- **He approves a cause:** the project manager files its fix and replies with that thread. He is not asked again while the fix is on the way. Once it closed, a review checks whether the cause is gone, and asks him again only when it stands.
- **He refuses it:** it reads Refused, with his words, and no review brings it again.
- **He corrects it:** it reads as he corrected it, and is asked once more unless he also approved it.
- **He asks about it:** the session whose post he answered wakes, and answers from the Evidence.

`claudeMdExcludes` is Claude Code's own setting. Of two sessions started side by side, the one with the setting held none of the Pipeline, the table of who decides what, and this repository's roles, and the one started as today held all three.
### Depends on
/flow-numbers, `cmod telemetry sum`, and the Board, as today

## .claude/skills/service-delivery-review, in parkerlabs
### Capabilities
none
### Precedent
the Kanban Method's Service Delivery Review, as today: one service at a time, against its customer's expectations
### API changes
It asks whether each project meets its Goals and dues, and gets late work moving. Why the way we work makes this happen everywhere is for /operations-review.

It runs each morning and when Jordan asks, no longer because the retro reported. It judges a number by what Jordan waits for, never by the last review's.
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
+ File only the causes Jordan approves on its list.
```
```diff
- - the newest 4-hour retro report's findings with no how-we-work thread. File each for its owner.
+ - an approved cause on "What is wrong with how we work" with no thread. File it and link it in reply.
```
### Depends on
/operations-review

## Overlaps
- The small faults stood in the retro and in /kanban-meeting, which owns them now.
- #th_6w3gk7hc3urn reviews each project's own product every 24 hours. This one reviews how all projects work.
- /retro in dotfiles is a postmortem of one project, run when Jordan says "retro". Its description also names "the project manager's scheduled retro", which has never run it. dotfiles owns that line.

## UX changes
Jordan gets the causes themselves, before anything is filed, designed, or fixed for them:
```text
Every 4 hours
├── 1. The retro brings its one list up to date, with at most three new causes
├── 2. Jarvis checks the list, and the retro corrects it
├── 3. When a cause waits that he was not asked about yet, Jordan is asked in the list's own thread
└── 4. Only then is an approved cause filed at triage, as normal work
```
It is the order he gave the daily review of each project:
> And I should see the results of that & approve them personally (AFTER you ahve approved) before we act on them. I don't trust any retro process from you yet.
> <cite>Jordan, 12-23, #th_6w3gk7hc3urn-4gjypj</cite>

He opens one thread, "What is wrong with how we work", and its first post holds every cause with where it stands. The newest question there names every cause that waits for him, and he is asked about each one once. These lines open the list:
```text
Every 4 hours a fresh agent looks for what is wrong with how all your projects work together,
and keeps the causes here. Jarvis checks each one first.
Nothing is changed for a cause before you approve it, and one you refuse does not come back.
```
The old retro thread keeps only its two schedules, and its first post will say so.

## Architecture
1. One Precedent, the Kanban Method, with one job for each review.
2. A review needs what the customer expects, what he got, and what it cost. All three exist already, and the retro read none of them.
3. It stays one session every 4 hours, and nobody waits on it.

The schedule, its thread, and its fresh session stay.

### Rejected
- **The list, plus "read Jordan's corrections".** It keeps telling the retro what to find.
- **/retro's five questions for every project.** They are a list again, one project at a time.
- **A second review beside this one, or this one stopped.** Jordan refused both.

## Verification
Jordan judges causes, never the text of a Skill. Once this design is accepted, the project manager creates the list, and the next scheduled retro reads [SKILL.md](SKILL.md) from this folder, in place of today's text. That one run's command adds a point of its own to its question, after the causes:
```text
This list comes from a new review. I propose it takes the place of the 4-hour report you get today.
Reply "Use the new review", or say what is wrong with it.
```
The text goes live only on that reply, never because he answered a cause. A cause he corrects is a flaw he found himself, so it counts against the review. When he approves no cause and does not ask for the review, this design is replanned. Until he answers, the later retros read today's text.

It is the scheduled run, so no run is made up for a test. The list holds when at least one of its causes shows in several projects with what it cost, no post of Jordan's names it, and he approves it.

## Done when
- Jordan approved a cause that no post of his had named, and approved the new review.
- The new text is on `master`, and the schedule starts the session without our instructions.

## Revisions
1. The first design.
2. After Jarvis's round 1: Jordan sees the causes before any work on them, the backlogs are read, his own words come last, and the session starts without our instructions.
3. After Jarvis's round 2: one list in one thread holds each of Jordan's answers, a refusal included. The retro writes to Jarvis under his own post.
4. After Jarvis's round 3: an approved cause rests until its fix closed. The first question asks him about the new review by itself. One session at a time edits the list, from his replies.
