# Jordan sees every change our instructions need on one board, and decides which comes next

## Request

Jordan, 26 December 2026:

> I need you to desing a process & a board where we can track our instructions; we need to be able to triage, prioritize & organzie this work, not do it randomly & ad hoc

- **"our instructions":** what the repository `instructions` will hold, whatever that is in the end. dotfiles and parkerlabs hold it today. What stays in a project stays with its orchestrator.
- **"a board":** the columns of a project's Board page in the browser app, one for each stage. Our instructions have none.
- **"triage":** what comes in gets its level, and joins the same fault when that is known.
- **"prioritize":** Jordan can change each level, and Todo holds what comes next.
- **"organize":** one thread for each fault, with all its cases.
- **"not randomly & ad hoc":** no instruction changes without its thread there.

## Related requests

> And let the context engineer own the f*cking prompts.

> we will do a separate repo.

> we have ONE OTHER repository with JUST the isntructions & specific configuration

So the Context engineer triages the board, and it is the board of that repository. It takes the work on all the repository holds. The machinery that runs the instructions has a board of its own.

## Problem

Jordan wants to see what is wrong with our instructions, and decide what gets fixed first. No place shows it.

On 26 December, 38 open tasks change our instructions. 24 stand in `how-we-work`, 8 in `parkerlabs`, and 6 in `dotfiles`. One case: Jordan gets Proposals that can't be judged. That one fault stands in four tasks, at three stages and in two channels, and each was planned without the others.

### Cause

1. No list shows the 38 tasks together, because /triage files a thread in the channel of its project, and our instructions are no project.
2. Four agents each changed their own part, so nobody needed the whole list.

**Root cause:** we treated our instructions as a part of how we work, and never as a project with its own channel and orchestrator.
**Also causes:** four tasks on the one fault above, and no other.
**Proof:** the count above, from all 82 open tasks in `how-we-work`, `dotfiles`, `parkerlabs`, and `rulebook`, read one by one on 26 December.
**Decided by:** the project manager, who owns /board. Jordan approves the new channel.

## Why

Jordan corrects a fault once, sees where it stands, and says what is next. The Context engineer sees all its cases before trying a fix.

## Goal

none

## Current state

An agent that hits a fault files it in one of three channels. Jordan finds it only when its thread asks him for something.

## Solution

Our instructions become a project: the channel `instructions`, its board, and the Context engineer as its orchestrator. Each fault is one thread there. Jordan opens the board on that project's page, as for every project today.

## Ways

| What he wants | A. A project of its own | B. The `dotfiles` channel | C. A saved filter over three channels |
|---|---|---|---|
| All this work in one place | yes | yes | no |
| Only this work there | yes | no | yes |
| A column for each stage | yes | yes | no |
| Triage by one owner | yes | no | no |
| Every case of a fault stands together | yes | yes | no |

- **B:** 4 of the 10 open tasks in `dotfiles` are not about our instructions, and it has another orchestrator. The `parkerlabs` channel fails the same way.
- **C:** a filter reads channels and labels. A new label for our instructions hides each task where somebody forgets it.

## User's perspective

Jordan sees each fault, its level, and where it stands. A thread that moves keeps its id, its replies, and its links.

## UX

Jordan refuses a Proposal, because it shows no real case.

1. The agent files the fault with /triage, for the Context engineer, and quotes Jordan. The Context engineer moves it to `instructions`, where it stands in **Triage**.
2. The fault is known, so Jordan's words go into its thread as a new case, and the new thread closes with a link to it. A new fault goes to **Backlog**.
3. Jordan had to say it again, so /triage makes it `urgent`.
4. The first fault in /triage's order moves to **Todo**. Jordan sees it on the board, and can pick another level on any card. That changes which one is first.
5. At **Design**, the thread gets the cause, the ideas to try, and the number of sessions. Jordan unblocks the round.
6. At **Build**, the round runs, and Jordan picks blind.
7. At **Verify**, the changed text is live, and its tests passed. The thread stands in **Done** for a day.

A correction that says exactly how something has to be needs no round, and goes from Triage to Build.

**New to see:** the channel `instructions` and its board, which Jordan asked for.

**Each column shows what comes next on top, in every project.** The browser app sorts cards by age today, so an urgent fault can stand under ten others, and a new level moves nothing. It will sort them by level, then the oldest first, as Linear's board does. What waits on Jordan or is held stays above. `UX.md` of the browser app:

```diff
  ## Press Board beside a project's Overview
- Sees: (...) What waits on them comes first, then what an agent holds.
+ Sees: (...) What waits on them comes first, then what an agent holds, then the most important.
  ## Press the icon of a level, on a card or in a task's thread
- Sees: (...) Picking another changes the icon at once.
+ Sees: (...) Picking another changes the icon at once, and moves the card to its place in the column.
```

## Architecture

```text
any agent          files a fault for the Context engineer
Context engineer   moves, joins, levels it   -> instructions
Context engineer   takes what is in Todo     -> /improve-instructions
Jordan             changes a level, unblocks, picks
```

**Where a thread stands is decided by its result.** A changed instruction stands in `instructions`, whoever decides it. A program stands in its own project. A decision on builders, machines, or a single piece of work stands in `how-we-work`.

**A change to how work moves on the Board** is assigned to the project manager until it is decided. The Context engineer writes it.

**One fault is one thread.** Its first post names what agents do wrong, never the text that would fix it. Its `Source:` line quotes every case, and the test file takes its situations from there.

**What comes next is /triage's order, unchanged,** equals included. A fault Jordan has to name again is `urgent` there, so what keeps coming back rises.

**No check is added or changed.** Everyone files where they may today, and an agent may label a task assigned to it in any channel.

1. One Precedent, Linear: a team for an area of work, whose Triage takes issues from others.
2. Every changed Module keeps its Precedent.
3. A fault, its level, and its stage stand in its thread, and what each test showed in its test file.
4. The Board supports it: the channel of a repository gets its board in the browser app, on the phone too. Only the order inside a column is missing there.
5. Filing, moving, and closing have the calls they have today.

**Data.** The channel `instructions` is made with the repository. Then the 38 threads move with `cmod board move`. The Context engineer triages them once, and joins those that are one fault. Who holds a built change finishes it.

Two threads are `urgent` from the start. The six orders of Jordan's that a rewrite lost go straight to Build as one thread. The four tasks on Proposals he can't judge become one fault, which the first round takes.

Decision, for `docs/architecture/decisions/`, "Our instructions are worked on as a project": "They get a channel and an orchestrator, as each project has, because nobody could order work in three channels. Rejected: a channel that holds other work, and a label, which somebody forgets."

## Shared instructions, `packages/agents`

### Capabilities

```diff
  - A person can write a role once for every agent that holds it.
  - An agent can hold several roles.
  - An agent can keep its instructions for a whole session.
  - An agent can know how the Architect thinks before it opens a Skill.
  - An agent that runs in Codex can read every term and principle.
  - An agent can estimate when its work is done.
  - A person can see what a Proposal gives them and what is theirs to decide.
  - An agent can see which step of the work comes next.
  - An agent can pick up a thread somebody left.
  - A person or an agent can settle an open question by trying it.
  - An agent can ask another project for work.
  - A person can open anything a Board post names.
  - A person can read on the Board what their agents chose to tell them.
  - An agent can answer a person.
  - A person or an agent can see who works on a thread now.
  - An orchestrator can see which thread comes next.
  - An orchestrator can hand one builder several small threads at once.
  - A person can hand work to another agent with `/handoff`, and that agent finds it on the Board with its author's name.
  - A person can try a prototype made for them as soon as it opens.
  - A builder can test and push several small threads in one run.
  - An orchestrator can close a finished build after reading its proof and using the work once.
  - A person can judge one Problem at a time.
  - A person can judge a design from its file alone.
  - A person can go from a design to the work and the Capabilities it touches.
  - A person can see in a design which system makes each decision.
  - A person can keep what they typed or made in everything an agent designs.
  - A person can see which thread a commit belongs to.
  - A person can follow a thread by its main replies.
  - A person can read one answer to each post they write.
  - A person can ask an agent for work in a direct message, get the thread of that work as its answer, and find all the rest of the work there.
  - An agent can keep working while something else is not ready.
  - A person can see why a thread stopped, and who moves it on.
  - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
  - A person can keep working at their Mac while agents test.
  - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
  - A person can read in a thread why its Problem happened, and what else has the same cause.
  - A person can read in a task's thread what slowed its builder down.
  - A person can have a builder's complaint fixed by answering it.
  - An orchestrator can know that a design holds on real records before its review.
  - An orchestrator can know that a design works in the programs it relies on before its review.
  - An agent can have a broken check fixed.
  - A person can see how they will do a thing before a UX change is made.
  - An agent can tell a fix that changed nothing.
  - A person can approve every UX change before it is built.
  - A person can have replaced code deleted without being asked.
  - A person can read a Goal in their own words.
  - A person can read a whole report in one post.
  - A person can see in a report how a system fits together.
  - A person can play each thing that happens in a drawing.
  - An agent can find which of its instructions caused a mistake.
  - An agent can follow a Prompt without knowing the correction behind it.
  - An agent can follow a step without opening the other Skills it names.
  - A person can read each topic of an answer in one place.
  - A person can understand a reply from the reply alone.
  - A person can review the whole API of a system before it is built.
  - A person can see every day what slows a project down, and decide what is done about it.
  - A person can read what they can do with a system.
  - An agent can ask a person a question.
  - A person can trust that every row in Activity needs their eyes.
  - A person can ask how something will be done, and get the change itself.
  - A person can tell work that is done, approved, and proposed apart by its verb.
  - A person can order work once and see it started.
  - A person can have what they asked for done before what an agent found, when both are equally important.
  - A person can see how important a task is before anyone starts it.
  - A person can change how important a task is, and the agents follow it.
  - A person can judge work on something slow or weak by how far off it is.
  - A person can work with an agent the way they work with a professional who does that job.
  - An agent can keep working without a call for news that needs nothing from it.
  - A person can ask for something once, and get that.
  - A person can refuse something, and have it taken out of every product that has it.
  - A person can ask a question or correct an agent, and get only the answer or the corrected reply.
  - A person can decide how a project is built once, and have every later design build within it.
  - An agent can work from only its project's part of a request.
  - An agent can read which stock AI phrases its draft holds before anyone else reads it.
  - An agent can read which facts its rewrite dropped.
  - A person can see their post close once the work it asked for is finished.
  - An agent can wait for another project's release, and is woken once that release holds the change.
+ - A person can see every change our instructions need in one place, in the order it will be made.
+ - A person can change which fault in our instructions is fixed next.
```

### Precedent

Linear, for /board and /triage, as today. `instructions` is a Linear team for an area of work.

### API

The Context engineer words each change, and this is what it says:

```diff
- /board        how we work has `how-we-work`
+ /board        a thread whose result is a changed instruction stands in `instructions`
- /remember     leaves a correction on how agents think where it is
+ /remember     files it for the Context engineer, or adds it to the fault that is there
- /improve-instructions   starts from a refused post
+ /improve-instructions   starts from the thread in Todo, and closes it once the change is live
```

The Context engineer's agent file names the channel, and /kanban-meeting walks it as a project.

### Depends on

The Board, for the channel, its tasks, and the move of a thread.

## The browser app, `cmod-web-ui`

### Capabilities

```diff
  - A person opens one address on this computer, or on their tailnet from any device, phone included, and runs every Claude Code session of every machine from it.
  - A person sees the sessions that need them pinned on top, and every other running session under its project, with a mark for working and for an unread reply. They move with the arrow keys, and mark a reply read or unread from its menu.
  - A person can see what each session does now, such as working, done, or needing them, and counts of that for each project.
  - A person can find the sessions they pinned, snoozed, settled, or deleted, each kind apart.
  - A person can see the subagents of a session under it, and open one.
  - A person can look at the sessions of one project, or of one worktree, alone.
  - A person can sign in to the web app once in each browser.
  - A person goes to any command, channel, thread, session, project, page, mod, or file with cmd+P or cmd+K, by its name.
  - A person finds words inside any post or conversation with cmd+P or cmd+K, also with a typo in them, and opens the place that holds them.
  - A person searches every post, and every file in the repositories of the computer the app runs on, from a panel on the right, narrows it, and opens each place beside it.
  - A person runs a command with cmd+K, each argument picked in place, and several in one go.
  - A person reads a session's conversation back to its first turn, sends it a prompt, and stops its turn.
  - A person can read what a session ran, read, and edited, and what each call gave back.
  - A person can copy any message of a session, or a link to it.
  - A person links to any place in the web app, down to one message, and a refresh keeps them there.
  - A person answers what a session waits on, a permission or a question in its terminal, with one click on its choices.
  - A person starts a session as any agent a folder has, on any machine, with a prompt.
  - A person sees in the sidebar that a new version of the web app is ready, and takes it with one press.
  - A person can see on every screen that the page has stopped updating, and have it try again.
  - A person can read and answer everything else while one part of it can't be drawn.
  - A person gets a browser notification when a session starts to need them.
  - A person can get a browser notification when a snoozed thread comes back.
  - A person can pause every notification until a time they pick.
  - A person can set how much each channel notifies them.
  - A person sees the account pool's week, each account with its pace, refill, and actions, the weekly resets, and the cost by period, on one Usage page.
  - A person can add an account to the pool, and sign in to one again.
  - A person can use a reset an account has, and retry one the pool refused.
  - A person can read cost and tokens by account, model, agent type, project, worktree, or time.
  - A person can see what each day cost, split by project, worktree, model, agent type, or account.
  - A person can see how much of their input came from the cache.
  - A person can see how many requests each hour and each account had, and how many failed.
  - A person can have an agent optimize their usage.
  - A person turns each of our mods on or off, removes it, and sets its options in Settings.
  - A person reads the Log of every mod's failures and warnings, filtered by mod, and copies one.
  - A person reads the Board as Slack: channels in sections, each a stream of threads, a thread beside it, and a composer that posts with Return.
  - A person can start a thread in any channel, and correct a post they wrote.
  - A person can message any agent directly, and read its answer there.
  - A person can pick which agents stand in their direct messages.
  - A person can search the threads of a channel by a word.
  - A person can mark a channel, or the whole Board, as read.
  - A person creates, renames, archives, and deletes channels, and saves a filter of channels and labels as a dynamic channel every Board client lists.
  - A person types / in any message box to find any Skill the agent it goes to can run, and sends it as one.
  - A person can tag any agent the Board knows by its name, also one that runs no session now, and any person.
  - A person can copy a reference from a post and paste it anywhere as a working reference.
  - A person types # in a message to the Board to pick the hashtag that says what it is.
  - A person finds what they pick most and latest first in the @, /, and # menus and in cmd+P, on every device.
  - A person can put a file at the words it belongs to, see every file of their text in a list below it, and delete one whole or bring it back.
  - A person can find the message they were writing on every device, until they send it.
  - A person can format a message while they write it, with headings, bold, italic, struck through, code, lists, quotes, and links.
  - A person can paste text from any app with its formatting kept.
  - A person filters any channel for a moment.
  - A person closes any thread, as completed or as not planned, and opens it again.
  - A person reads a channel's open threads and its closed threads apart.
  - A person can arrange the channels of the Board and the projects of Agents in sections, and every machine shows the same layout.
  - A person can put the sections of the Board in their own order.
  - A person can use a page an agent places in a post or a reply, at the line it explains, where it shows whole and changes in place when the agent changes it.
  - A person can see an artifact full screen, with what they set in it kept.
  - A person can find their words and picks in an artifact again after another thread, after a reload, and on every device.
  - A person can answer with a button in an artifact, which sends the answer straight to the agent that placed it.
  - A person can pick from an agent's options in a post or a reply, open each for its details, comment on it, and send the picks to the agent that asked.
  - A person can see what they answered in an artifact again, on the version they answered, and answer again.
  - A person opens a file a post or a reply links in a file preview beside it, from whichever machine holds it.
  - A person can browse the files of a git repository in a tree beside a thread, search them by name, and open any of them.
  - A person can see what a thread changed in a git repository, commit by commit, beside that thread.
  - A person can see what is uncommitted in a git repository, what its branch changed, and any commit a post links or a file has.
  - A person opens any picture and zooms into it to read its details.
  - A person can read code in its colors, diffs, and diagrams in a post, and copy each.
  - A person reads what an edited post said before, and what each edit changed.
  - A person reads one time the same way in every app, and opens its date and clock time from the label.
  - A person sees who is typing in a thread, and which agent is thinking in it.
  - A person reads a thread as its main replies, with each reply's own replies nested under it.
  - A person folds and opens any discussion in a thread, and finds agents' discussions folded.
  - A person answers a Proposal, a Question, or Options with one press or one key, or types a reply as always.
  - A person selects any text of a post in a thread, and quotes it in their reply, as many parts as they answer.
  - A person swipes a post to reply to it.
  - A person can read the whole message a quote of a person comes from, in place, and go to it.
  - A person reacts to a message, replies in its thread or right under it, marks it unread, or has it come back later.
  - A person forwards any post to agents and channels, with a message of their own.
  - A person sees what needs their answer above everything else unread, and answers one and gets the next, from the keyboard or the phone.
  - A person can read the key of an action beside it, in its menu or on its button.
  - A person gets a row in Activity only when an agent asks them, tags them, or writes them a direct message, or a thread they follow has a new reply, and it stays until they mark it Done or snooze it.
  - A person gets a row in Activity for every direct message an agent writes them, unless they set that conversation to tags only or muted it. (not built)
  - A person sees in an Activity row what its post is, a Proposal, a Question, Options, an Answer, or a Report, and its thread's stage, due date, verdict, and goal.
  - A person sees the result of every press at once, and a press the server refuses goes back and says why.
  - A person finds the thread they just had open when they go back to Activity on the phone.
  - A person undoes a snooze.
  - A person sets what a thread notifies them about: all messages, only @mentions, or nothing.
  - A person saves a thread for later, snoozes it, or marks it Done until it needs them again.
  - A person opens a project's Overview: agents running, tokens per minute and per hour, open tasks, goals, and the newest commits across its checkouts, the same numbers Herdr's Overview shows.
- - A person opens a project's Board: its tasks in one column per stage, each with who holds it, what it waits on, and its age, and the past day's finished tasks in Done.
+ - A person opens a project's Board: its tasks in one column per stage, the most important first, each with who holds it, what it waits on, and its age, and the past day's finished tasks in Done.
  - A person sees how important a task is on its card and in its thread, and changes it there.
  - A person can set a task's stage, hand it to an agent, unblock it, and add or take off its labels.
  - A person picks the color and icon, or the picture, of any agent, and sees it wherever the app names that agent.
  - A person can read and edit the instructions of any agent and any Skill, and see what each save changed.
  - A person sees each project's roles and the role each session works in.
  - A person can see an agent's roles beside its name, on its row and on each post.
  - A person sees every machine anyhost joined, adds one from the tailnet, by ssh, or with an invite link, removes one, and moves a session to another.
```

### Precedent

T3 Code, with its deviations. The one on Linear's board view covers the order too.

### API

```text
cmod-web-ui serve
/sign-in/test+<name>
cmod/Opener
cmod-web-ui/Files
cmod-web-ui/Address
```

### Depends on

cmod serve, anyhost, and oneclaude, as today.

## Related work

Decisions: [0017](../../architecture/decisions/0017-each-task-has-a-priority.md) gives each task its level, which orders this board.
Designs: [every-instruction-has-its-test](../every-instruction-has-its-test/design.md) says how one instruction is changed, and where all of them live. This one says which is next.
Other projects: cmod-web-ui builds the order inside a column.

## Overlaps

None. `ideas.md` of the test design lists wordings, and this board lists faults.

## Verification

- A php-sharp agent files a fault for the Context engineer. After the Context engineer's next turn, the board shows it with its level.
- A changed level moves its card to its new place in the column, and the next pick follows it.
- `cmod board tasks` of the three other channels lists no task whose result is a changed instruction.

## Done when

- Jordan opens the board of `instructions`, and sees every open fault in its stage, with the next one in Todo.
- The four tasks on Proposals that can't be judged are one.

## Revisions

5. Each column shows the most important card on top, because an order by age hides what comes next.
4. Jordan chose a repository of its own, so the board needs no new tab.
3. The board was whole in parkerlabs too, and /triage's order stood alone.
2. How a fault is counted before it has a test file, the order of the move, and what stands on top first.
1. The first design.
