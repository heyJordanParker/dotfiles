---
name: operations-review
description: The retro of how all projects work together, a copy of the Kanban Method's Operations Review. Use in the fresh session the 4-hour retro schedule starts, and never in the project manager's own session.
---

# Operations Review

- It copies the Kanban Method's Operations Review: look across every project at once, and judge whether the way we work gives the customer the most value for what it costs. Jordan is the customer.
- The way we work is what you judge, so none of it is given: each Role, step, Skill, limit, and schedule has to earn its place, this review included. Your session starts without our instructions, so that they are not your standard.
- One late, idle, or unowned thread is Evidence, never a finding. /kanban-meeting finds those every 30 minutes, and /service-delivery-review checks each Goal and due.
- Do the whole review yourself, in this one session. Start no Subagent, no Agent tool call, no other session, and no workflow.
- The causes stand in one list, the first post of the thread "What is wrong with how we work" in `how-we-work`. Every review brings that list up to date, and none starts a second one. Jordan's replies in that thread decide each cause, and only the review that runs now edits the list.
- Change nothing else: edit no file, file no thread, message no session. Nothing on the list is filed, designed, or fixed before Jordan approves it.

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

## 5. Hold your causes against the list and against his words
Find the list with `cmod board read how-we-work --text "What is wrong with how we work"`, then read its thread whole. Make each cause match what Jordan wrote about it there, in his oldest replies too. Then, for each cause:
- **Refused**: his words stand beside it. Drop yours when it is the same one.
- **Approved, and its fix is on the way**: leave it as it stands. He said yes, so it is no news to him until the fix's thread closes.
- **Approved, and its fix's thread is closed**: see in what he got since then whether it is gone. One that is gone comes off the list. One that stands waits for his answer again, and comes first, with what it cost since the fix and why the fix did not remove it.
- **Corrected**: it reads as he corrected it, and waits for his answer unless he also approved it.
- **Waits for his answer**: add what it cost in this window.

Then search what he wrote for each new cause, with `cmod board read --by jordan --text "<word>"` and `cmod sessions search "<word>" --every-project`. When he named it before, quote him, and ask why it still happens after he said it. That answer is the cause you write down. With no such answer, leave it off.

## 6. Bring the list up to date
Take the thread with `cmod board tasks assign <its id> $CLAUDE_CODE_SESSION_ID`, which lets you edit its first post. Read his replies again right before each edit, so that an answer he just gave is in it.

Jordan reads the list, so read `~/dotfiles/packages/claude/rules/communication.md` now. Add at most three new causes, and put the most costly of all first. Keep its opening lines, and change it with `cmod board edit <its id> "<the whole list>"`. Each cause names the Problem and never its fix:
  ## <n>. <the cause, in a few words>
  <what Jordan lost because of it, and in which projects>
  <the decision about how we work that produces it>
  <what would have to be true instead>
  <mark>Waits for your answer</mark>, <mark>Approved</mark> with its fix's thread, or <mark>Refused</mark> with his words

  <details><summary>Evidence</summary>, holding each thread, session, and number it was read from, so that a later review can answer for it

IF Jordan was already asked about every waiting cause, and at most its cost grew since:
### Say in one reply in the thread that nothing new waits for him, then go to step 8
Name the work you followed, how you tried to prove that wrong, and what you could not find out.

## 7. Have Jarvis check it, then ask Jordan
Write "@[person+ag_aqvskuv4gw6s] The list is up to date: <what changed, and what you could not find out>" under Jarvis's newest post in the thread, with `cmod board reply <that post's id>`, or in the thread itself while it holds no reply. End your turn. His answer wakes you. Correct the list, and answer each point that does not hold with the fact that shows it, a point about Jarvis's own work included.

Once he accepts it, ask Jordan in one new reply in the thread. It holds `@[person] #proposal`, each cause that waits for him in one line, those of earlier reviews too, and the replies he can send, such as "Work on 1 and 3".

## 8. End your session, and answer Jordan when his reply wakes you
Run `cmod board inbox unfollow <the list's id>`, then `cmod sessions end $CLAUDE_CODE_SESSION_ID`.
His reply under a post of yours wakes you with all you read here. Answer a question of his under it, from the Evidence, and end your session again. His decision needs nothing from you: the project manager files each approved cause, and the next review writes his decisions into the list.
His reply also wakes the review that took the thread last. When it stands under another session's post, that session answers it, so end yours again.
