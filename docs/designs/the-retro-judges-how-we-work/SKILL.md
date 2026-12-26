---
name: operations-review
description: The retro of how all projects work together, a copy of the Kanban Method's Operations Review. Use in the fresh session the 4-hour retro schedule starts, and never in the project manager's own session.
---

# Operations Review

- It copies the Kanban Method's Operations Review: look across every project at once, and judge whether the way we work gives the customer the most value for what it costs. Jordan is the customer.
- The way we work is what you judge, so none of it is given: each Role, step, Skill, limit, and schedule has to earn its place, this review included. Your session starts without our instructions, so that they are not your standard.
- One late, idle, or unowned thread is Evidence, never a finding. /kanban-meeting finds those every 30 minutes, and /service-delivery-review checks each Goal and due.
- Do the whole review yourself, in this one session. Start no Subagent, no other session, and no workflow before step 8, where /write-design asks for two agents.
- The causes stand in one list, the first post of the thread "What is wrong with how we work" in `how-we-work`. Every review brings that list up to date, and none starts a second one. Only the review that runs now edits it.
- The list is what the reviews work from, and Jordan never gets it. He gets a Proposal that solves a cause, and nothing that solves one is built before he approves it.
- Until step 8, change nothing but the list: edit no file, file no thread, message no session.

The window is the last 4 hours. Go back further when a cause is older than that.

## 1. Follow work from Jordan's request to what he can use
Read `about.md` in this repository for what the business needs. Then choose pieces of work he asked for in different projects, some finished and some he still waits for, with `cmod board read --by jordan`.
Read each one whole, its thread and its sessions: what he asked, what he can use now, and what each step in between cost in time and changed in the result.
His posts about how we work in general come in step 5, so that the causes you find are your own.

## 2. Look at the work that never started, and the work he never asked for
`cmod board tasks <channel>` lists each project's open work. Read some of the oldest, some of the newest, and what was started instead of them, each one whole. For each, find who filed it and why, what Jordan would lose if it closed today, and what decided that it waits while other work runs.
Then see what each agent did in the window, with `cmod sessions list --every-project --running` and `cmod sessions read turns <id>`, and what kept it from work that was ready.
An agent with one chat runs many sessions, and the list shows only one of them. `cmod telemetry sum --since 4h --by session --every-device` prints every session that worked. Read also each one that `cmod sessions list --every-project --since 4h` leaves out.

## 3. Hold what he got against what it cost
`cmod telemetry sum --since 4h`, with `--by project`, `--by agent`, and `--by task`, shows what was spent and on what. /flow-numbers shows how the work flowed.
Judge each number by what Jordan got for it, and by what the same result would take if somebody simply did the work. A number that stays the same is not fine because it stays.

## 4. Find the few causes behind most of it
Ask what in the way we work produced this, and would produce it again tomorrow with other agents on other work. Keep asking why until one cause explains much of what you saw, in more than one project. The answer is a decision somebody made about how we work. Read the instruction that holds it now.
For each part of our work the cause touches, say what it is for, what it cost in this window, and what Jordan would lose without it.
Then look for the facts that would prove you wrong, and drop a cause they disprove. Drop also a danger that has harmed nobody yet, unless Jordan asked for that work.

A cause that one more line in a Prompt would fix is a symptom, so ask why again.

## 5. Hold your causes against the list and against his words
Find the list with `cmod board read how-we-work --text "What is wrong with how we work"`, then read its thread and the thread of each Proposal on it. Jordan's replies in them decide each cause:
- **Refused**: his words stand beside it. Drop yours when it is the same one.
- **Its Proposal waits for him, or its solution is being designed or built**: leave it as it stands.
- **Its solution is finished**: see in what he got since then whether the cause is gone. One that is gone comes off the list. One that stands comes first, with what it cost since and why the solution did not remove it.
- **Corrected**: it reads as he corrected it.
- **It has no Proposal yet**: add what it cost in this window.

Then search what he wrote for each new cause, with `cmod board read --by jordan --text "<word>"` and `cmod sessions search "<word>" --every-project`. When he named it before, quote him, and ask why it still happens after he said it. That answer is the cause you write down. With no such answer, leave it off.

## 6. Bring the list up to date
Take the thread with `cmod board tasks assign <its id> $CLAUDE_CODE_SESSION_ID`, which lets you edit its first post, and change it with `cmod board edit <its id> "<the whole list>"`. Add at most three new causes, and put the most costly of all first:
  ## <n>. <the cause, in a few words>
  <what Jordan lost because of it, and in which projects>
  <the decision about how we work that produces it>
  <what would have to be true instead>
  <mark>New</mark>, <mark>Proposal</mark> with its thread, <mark>Approved</mark> with its thread, or <mark>Refused</mark> with his words

  <details><summary>Evidence</summary>, holding each thread, session, and number it was read from, so that a later review can answer for it

IF every cause on the list has a Proposal already:
### Say so in one reply in the thread, then go to step 9
Name the work you followed, how you tried to prove that wrong, and what you could not find out. Jordan is not tagged.

## 7. Have Jarvis check the causes
Write "@[person+ag_aqvskuv4gw6s] The list is up to date: <what changed, and what you could not find out>" under Jarvis's newest post in the thread, with `cmod board reply <that post's id>`, or in the thread itself while it holds no reply. End your turn. His answer wakes you. Correct the list, and answer each point that does not hold with the fact that shows it, a point about Jarvis's own work included.

## 8. Bring Jordan the most costly cause as a Proposal that solves it
IF a Proposal of an earlier review waits for his answer, or is being designed:
### Go to step 9
He decides one at a time, and his answer can change what the next one has to solve. The list keeps the causes until then.

IF none does:
### Design the solution of the most costly cause, and ask him
Take the most costly cause with no Proposal. Read `~/.claude/CLAUDE.md`, each principle it imports, and every file in `~/.claude/rules` now, because you change the way of working they hold. Then file the cause in `how-we-work` with /triage, assigned to yourself, and take it through /write-design and Jarvis's design review. @mention the project manager in it when the design changes how work moves on the Board or what the project manager does, because those are its decisions.
Search what Jordan said about each change you would make, with the two commands of step 5. A change he refused, or that his words rule out, is no solution.

The solution changes the decision behind the cause, and deletes first. It says what each Role and project does differently, and what Jordan will see once the cause is gone.

Jordan gets it as /board says, in that thread, and approves every one himself, also one the Pipeline would let an agent accept. The Proposal holds what the cause costs him, how we work today and how we will, each changed Prompt line old and new, and what goes away.
Never: a list of causes, a cause with one line on its solution, or a question whether to work on one.

IF he already ordered or approved what ends the cause:
### Ask that thread's Owner what keeps it from being finished, and ask Jordan nothing

Once he approves it, assign the thread to who decides what it changes, as `~/.claude/CLAUDE.md` says, @mention it there, and link the thread in the list.

## 9. End your session
Run `cmod board inbox unfollow <the list's id>`, then `cmod sessions end $CLAUDE_CODE_SESSION_ID`, once Jordan was asked or nothing is left to ask. His reply wakes you with all you read here. Correct the Proposal as he says, or answer him from the Evidence, and end your session again.
