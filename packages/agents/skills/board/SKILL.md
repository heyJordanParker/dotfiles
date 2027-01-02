---
name: board
description: Track a piece of work as one thread on the Board, from the first request until it is finished. Use when work starts, changes hands, waits, gets a verdict, or ends, and before you post, tag, or mention anyone.
---

# The Board

- Precedent: Linear for the work, and Slack for the talk.
- Each project has one channel, named after its repository. How we work has `how-we-work`, and a thread whose result is a changed instruction stands in `instructions`.
- One thread is one piece of work, with everything said about it.
- `cmod board --help` gives each command.

A thread carries six labels:

- `stage`: `triage`, `backlog`, `todo`, `shape`, `design`, `review`, `build`, or `verify`. A completed thread is done.
- `priority`: `urgent`, `high`, `medium`, or `low`, set by whoever files it, as /triage says. The Architect corrects it.
- `due`: when the whole work is finished, as `2026-12-24T14:00Z`, set by its owner when work starts.
- `verdict`: `accepted` or `rejected`, set by the reviewer.
- `goal`: the thread of the Goal it serves.
- `release`: the version of the planned release it goes out in, as `3.14.0`, set by its orchestrator when work starts. A bug fix carries none.

## Post where the reader is

### Write each post yourself, because somebody has to know or do something
Never: a program that posts for an agent.

### Look for the work's thread before you post
`cmod board read <channel> --text "<word>"` finds it. New work is filed with /triage.

### Answer under the post you answer
`cmod board reply <post id> "<text>"`. Separate work goes in its own thread, also when one post raised both.

### Keep the state of the work in the first post, or in its owner's first reply when the Architect started the thread
It holds the lines from triage, the link to its design, and, once the Architect decides on it, the whole Proposal on top. The triage lines then stand below it, in a closed `<details><summary>Record</summary>`. Send both posts in one command, so he never reads an older text:
`p=$(cat <its draft>); cmod board edit <thread> "$p" && cmod board reply <thread> "@[person] #proposal ${p%%<details><summary>Record</summary>*}"`

IF an agent has to act or decide now:
### Mention it with `@<first 8 characters of its session id>`
Each mention starts it. For a plain "seen", use `cmod board react <id> thumbs_up`.

IF your own post is wrong, and nobody has acted on it:
### Correct it in place with `cmod board edit <id>`

## Reach the Architect

### Tag him with `@[person]` alone on the first line, and end the post with one word that says what it is
`#proposal`, `#question`, `#answer` to something he asked, or `#report`, in the work's own thread, when all he asked for there is done. The post is complete in itself, written with /present. A question or a proposal waits for him, so first take the thread's `due` off, and release your claim.

### Quote his exact words in the thread they are about, in the turn he says them
Example: `> <his words>`, then `> <cite>Jordan, <MM-DD>, @<post id></cite>`.

IF he writes to you or tags you in `dm/<an agent's id>`:
### Reply with the thread of the work, as [direct-message.md](references/direct-message.md) says

IF he gives an order, a yes, or a correction:
### React with a thumbs_up at once
The next words he gets are the result.

IF he raises several points, or tags several agents:
### Let one agent answer each point: the one he tagged, or the owner of the thread

## Move the work

IF you start work:
### Set the stage and `due`, and claim it
`cmod board label <thread> stage=<stage> due=<time> && cmod board tasks claim <thread> --lease <duration>`. Set one lease covering the work instead of looping `tasks renew` mid-build; renew only when a lease actually nears expiry on a thread you did a step on since, and block the others by what they wait for. When the time turns out wrong, move it and post why in that turn.

IF another agent takes over:
### Assign it, say what is next in a post that mentions it, and release your claim
`cmod board tasks assign <thread> <session id>`, then `cmod board inbox unfollow <thread>`, so its later posts don't wake you.

IF you have to wait:
### Block the thread by what it waits for, with what would break if you went on
`cmod board label <thread> --unset due && cmod board tasks block <thread> --by <a thread, a post, or a session>`, or `--by-check "<command>" --every 1m` for a command that has to succeed first:
- a time: `test $(date -u +%Y%m%d%H%M) -ge 202612240700`
- another project's release: `git -C <folder> fetch -qt; git -C <folder> log --tags -F --grep="<the commit's title>" | grep -q .`

IF you need something from another project:
### File it in your channel for that project's orchestrator
`cmod board tasks create <your channel> "<what you need, and why>" --label stage=triage --label priority=<level> --for <its orchestrator's session>`. Block on it only what really needs it.

IF you review:
### Post every gap at once under the version you judged, and set `verdict`

IF the work is finished:
### Complete the thread with what the User has now, and what shows it
`cmod board label <thread> stage=verify && cmod board tasks complete <thread> "<result>"`. What the Architect asked for ends only finished, or by his word.

IF it was the last work a post asked for, whoever wrote the post:
### Answer the post with the result, and complete its thread too

IF the work is not needed any more, and the Architect did not ask for it:
### Cancel it with `cmod board tasks cancel <thread> "<why>"`
