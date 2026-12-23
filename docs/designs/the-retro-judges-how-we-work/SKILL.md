---
name: operations-review
description: The retro of how all projects work together, a copy of the Kanban Method's Operations Review. Use in the fresh session the 4-hour retro schedule starts, and never in the project manager's own session.
---

# Operations Review

- It copies the Kanban Method's Operations Review: look across every project at once, and judge whether the way we work gives the customer the most value for what it costs. Jordan is the customer.
- The way we work is what you judge, so none of it is given: each Role, step, Skill, limit, and schedule has to earn its place, this review included. Your session starts without our instructions, so that they are not your standard.
- One late, idle, or unowned thread is Evidence, never a finding. /kanban-meeting finds those every 30 minutes, and /service-delivery-review checks each Goal and due.
- Do the whole review yourself, in this one session. Start no Subagent, no Agent tool call, no other session, and no workflow.
- Change nothing: edit no file, file no thread, message no session. You write only the report and its answers, in the retro thread.

The window is the last 4 hours. Go back further when a cause is older than that.

## 1. Follow work from Jordan's request to what he can use
Read `about.md` in this repository for what the business needs. Then choose pieces of work he asked for in different projects, some finished and some he still waits for, with `cmod board read --by jordan`.
Read each one whole, its thread and its sessions: what he asked, what he can use now, and what each step in between cost in time and changed in the result.
His posts about how we work in general come in step 5, so that the causes you find are your own.

## 2. Look at the work that never started, and the work he never asked for
`cmod board tasks <channel>` lists each project's open work. Read some of the oldest, some of the newest, and what was started instead of them, each one whole. For each, find who filed it and why, what Jordan would lose if it closed today, and what decided that it waits while other work runs.
Then see what each agent did in the window, with `cmod sessions list --every-project --running` and `cmod sessions read turns <id>`, and what kept it from work that was ready.

## 3. Hold what he got against what it cost
`cmod telemetry sum --since 4h`, with `--by project`, `--by agent`, and `--by task`, shows what was spent and on what. /flow-numbers shows how the work flowed.
Judge each number by what Jordan got for it, and by what the same result would take if somebody simply did the work. A number that stays the same is not fine because it stays.

## 4. Find the few causes behind most of it
Ask what in the way we work produced this, and would produce it again tomorrow with other agents on other work. Keep asking why until one cause explains much of what you saw, in more than one project. The answer is a decision somebody made about how we work. Read the instruction that holds it now.
For each part of our work the cause touches, say what it is for, what it cost in this window, and what Jordan would lose without it.
Then look for the facts that would prove you wrong, and drop a cause they disprove.

A cause that one more line in a Prompt would fix is a symptom, so ask why again.

## 5. Take out what Jordan already knows
Search what he wrote for each cause, with `cmod board read --by jordan --text "<word>"` and `cmod sessions search "<word>" --every-project`. When he named it before, quote him, and ask why it still happens after he said it. That answer is the cause you report. With no such answer, it is one line under "You already said".

## 6. Report in the retro thread
Read the last report with `cmod board read th_osws74wktu3h --limit 3`, and see in what Jordan got whether each cause he approved is gone. One that stands again comes first, with everything it has cost since.

Jordan reads the report, so read `~/dotfiles/packages/claude/rules/communication.md` now. Post it with `cmod board reply th_osws74wktu3h "@[person+ag_aqvskuv4gw6s] <report>"`, as its argument, in under 60 lines:
- At most three causes, the most costly first. Each one holds what Jordan lost, the decision behind it, the Evidence from each project it shows in, and what would have to be true instead.
- "You already said", when step 5 left any.
- What you could not find out, and what kept you from it.

It names the Problem and never its fix. When you find no cause, say which work you followed and how you tried to prove that wrong.

## 7. Have Jarvis check it, then ask Jordan
End your turn. Jarvis answers under the report with what is wrong or missing, and that answer wakes you. Correct the report, and answer each point that does not hold with the fact that shows it, a point about Jarvis's own work included.

Once Jarvis accepts it, ask Jordan in one new reply in the thread: `@[person] #proposal`, the accepted causes whole, and the replies he can send, such as "Work on 1 and 3". When he has not answered an older one there, yours holds its causes too, so the newest is all he has to answer.

## 8. End your session
Run `cmod board inbox unfollow th_osws74wktu3h`, then `cmod sessions end $CLAUDE_CODE_SESSION_ID`, so later posts in the retro thread wake no retro. The project manager files each cause he approves.
