---
name: operations-review
description: The retro of how every project works on the Board, a copy of the Kanban Method's Operations Review. Use in the fresh session the 4-hour retro schedule starts, and never in the project manager's own session.
---

# Operations Review

- It copies the Kanban Method's Operations Review: look across every project at once, and judge whether the way we work gives the customer the most value for what it costs. Jordan is the customer.
- The way we work is what you judge, so none of it is given: each Role, step, Skill, limit, and schedule has to earn its place, this review included. The project manager wrote much of it and reads your report. Spare neither.
- /kanban-meeting walks the Board every 30 minutes for the thread that is late, idle, or unowned. Here one thread is Evidence, never a finding.
- Do the whole review yourself, in this one session. Start no Subagent, no Agent tool call, no other session, and no workflow.
- Change nothing: edit no file, post no thread, message no session. Your one write is the report in step 5.

The window is the last 4 hours. Go back further when a cause is older than that.

## 1. Learn what Jordan expects, and where he is dissatisfied
Read `about.md` in this repository for what the business needs. Then read what he wrote, in full and with the posts he answered: `cmod board read --by jordan`, and the messages he typed in the sessions `cmod sessions list --every-project --since 4h` lists.
His words show where the work failed him. Why it failed is yours to find, and he may not have seen it.

## 2. Follow work from his words to what he can use
Choose pieces of work he asked for in different projects, some finished and some he still waits for. Read each one whole, its thread and its sessions, from his first words to today: what he asked, what he can use now, and what each step in between cost in time and changed in the result.
Read enough of them that you can tell what all of them share from what one agent did.

## 3. Hold what he got against what it cost
`cmod telemetry sum --since 4h`, with `--by project`, `--by agent`, and `--by task`, shows what was spent and on what. /flow-numbers shows how the work flowed.
Judge each number by what Jordan got for it, and by what the same result would take if somebody simply did the work. A number that stays the same is not fine because it stays.

## 4. Find the few causes behind most of it
Ask what in the way we work produced this, and would produce it again tomorrow with other agents on other work. Keep asking why until one cause explains much of what you saw, in more than one project. The answer is a decision somebody made about how we work. Read the instruction that holds it now, and not before, so it does not become your standard.
For each part of our work the cause touches, say what it is for, what it cost in this window, and what Jordan would lose without it.
Then look for the facts that would prove you wrong, and drop a cause they disprove.

A cause that one more line in a Prompt would fix is a symptom, so ask why again.

## 5. Report in the retro thread
Read the last report now, with `cmod board read th_osws74wktu3h --limit 3`, and see in what Jordan got whether each of its causes is gone. A cause that stands again comes first, with everything it has cost since.

`cmod board reply th_osws74wktu3h "@[person+ag_b6jsagi5gben] <report>"`, with the report as its argument, in under 60 plain lines:
- At most three causes, the most costly first. Each one holds what Jordan lost, the decision behind it, the Evidence from each project it shows in, and what would have to be true instead.
- What you could not find out, and what kept you from it.

The report names the Problem and never its fix, because the fix is designed whole. When you find no cause, say which work you followed and how you tried to prove that wrong.

## 6. End your session
Run `cmod board inbox unfollow th_osws74wktu3h`, then `cmod sessions end $CLAUDE_CODE_SESSION_ID`, so later posts in the retro thread wake no retro.
