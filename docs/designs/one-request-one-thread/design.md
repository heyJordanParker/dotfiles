# A request between projects stays one thread

## Problem
Jordan reads the open work to direct it, every day, and some of it is there twice. /board files a request in the asker's channel, and /triage then tells the owner to file its own thread for the same work, so each request between projects that is taken makes two threads.

This removes about one filed task in eleven, and it is not most of the junk. Jarvis counted 308 tasks filed on 12-22, 232 of them naming another thread as their source. I read them again at #time:2026-12-22T16:29Z, when they were 313 and 237:

| Tasks filed on 12-22 | Count | After this change |
| --- | --- | --- |
| an owner's own thread for an ask it took | 29 | gone |
| the same ask filed twice by those who ask | 18 | stays, all 18 already canceled |
| follow-ups, splits, and parts that name another thread | 192 | stays |
| no other thread named | 74 | stays |

I counted a task as an owner's copy when the owner answered the ask with that task's id and both name the same work, and I read each pair. The 192 are half in the channel of the thread they name and half in another.

Source: #th_zpvlha3ovosy, Jordan's words there, and the project manager's decision in #th_zpvlha3ovosy-3a47:
> right now my biggest issue is scope creep & lack of high level organization
> <cite>Jordan, 12-16</cite>

## packages/agents
### Capabilities
```diff
+ - An agent can ask another project for work, and follow it in one thread until it ships.
```
### Precedent
/board and /triage copy Linear, where an issue moves to the team that owns it. In /board's Precedent.md:
```diff
- - Deviation: an ask to another project is a task in the requester's own channel, addressed with `--for` <- an agent never files work on another team's board
+ - Deviation: an ask to another project starts in the requester's own channel, addressed with `--for`, and its owner moves it <- an agent never files work on another team's board
```
### API changes
/triage, step 2:
```diff
- - An ask from another project that you take: file your own thread for it at triage in your channel, and post that thread's id in the ask.
+ - An ask from another project that you take: `cmod board move <id> <your channel>`, then triage it as your own. It is the one thread of that work.
+ - An ask an open thread of yours already covers: post what it adds in that thread, then `cmod board tasks cancel <id> "duplicate of <thread id>"`.
```
/board, step 3:
```diff
- It files the work in its own channel, replies in the ask with its id, and never claims the ask.
+ It moves the ask into its own channel and works it there, so one request stays one thread. An ask canceled as a duplicate names the thread that covers it: block yours on that one.
- Complete your ask in the turn its answer ships: assign it to yourself, claim it, and release it.
```
The last line goes because the owner completes the one thread, and that wakes the asker.
### Depends on
cmod's Board, for `cmod board move`.

## Overlaps
Who completes a request: its owner, in place of the asker.

### Today's copies
Once, after the push, the asker of each ask below cancels it as `duplicate of <the owner's thread>`, and blocks the thread that waited on it on the owner's thread. These are all I found in the 361 open tasks. Where the owner's thread is completed, the asker first checks that it covers the whole ask, and completes the ask instead.

| Open ask | Asker | The owner's thread |
| --- | --- | --- |
| #th_ezd5vqx4fen5 | project manager | #th_7nsgv6cw4jqd, open |
| #th_wqt4qei6rmkf | project manager | #th_q2bnlinexx7b, open |
| #th_ll5p24yzm5bl | project manager | #th_jlwgb2ueh5uz, open |
| #th_rrm3v5oilaw2 | cmod | #th_seqtlxp254pb, open |
| #th_k5xbq6twoevv | cmod | #th_q5awvjdq37pw, open |
| #th_uql643bakati | cmod | #th_s2fxswtqrj2b, completed |
| #th_o457y5zryrkg | project manager | #th_7wsve6i3bkwf, completed |
| #th_qag24fuvipx3 | project manager | #th_ucoht26hgxvl, completed |
| #th_k4esilos633d | dotfiles | #th_xd6gmeqga5ea, completed |
| #th_47ehpjajvlo4 | anyhost | #th_nkkp3lblevff, completed |

## UX changes
On the Board, in every app:
- An ask that is taken leaves the asker's channel and shows in the owner's.
- The asker's channel shows it only as the block on the thread that waits for it. An ask no thread waits on no longer shows there at all.

Today both channels show it, as two threads. The design goes to Jordan as a Proposal once Jarvis accepts it, since the Board's view is his.

## Architecture
1. It copies Linear whole, and drops half of a deviation from it.
2. Linear still holds for /board and /triage.
3. The work needs one fact, the request, stored once. Today it is stored twice.
4. The Board supports it. I ran it on a Board of its own: a moved request keeps its id, its text, its assignee, and the block of the thread that waits on it, and its new owner can edit its first post, so the design link has its place.

One gap showed in that run. Canceling a request as a duplicate frees the thread that waits on it, before the work ships. So /board tells the asker to block on the thread that covers it.

## Verification
- `rulebook check` on both Skills and Precedent.md reports 0 errors, and each Skill stays under 10,000 characters.
- The next real request between projects shows one thread, moved and then completed in its owner's channel.
- One day after the push, I count that day's tasks the same way: the share that copies another thread, against 29 of 313 for owners' copies and 18 of 313 for repeated asks. Owners' copies should be 0.

## Done when
- /triage holds the two new lines, and `git grep -n "file your own thread for it"` finds nothing outside docs/designs.
- A request filed after the push has one thread, by `cmod board read` of it and of its owner's channel.
- No ask in the table under Today's copies is still open beside its owner's thread.
- The day after the push holds no owner's copy of an ask.

The five lines of the first post of #th_zpvlha3ovosy:

| Its line | Where it stands |
| --- | --- |
| every open thread names its source | met for new threads: /triage's body has a Source line, and rulebook refuses a triage thread without it |
| Jordan's requests sit in their thread in his exact words | met by /board's rule on his exact words |
| work that names no source stops before design | met by /triage's `no source` outcome |
| the practice is written, and the project manager checks it on every tick | the practice is in /board and /triage. The tick is the project manager's own step |
| Jordan reads the whole of the open work, by source, in one place | not met here. The web app's project Board, #th_sruib2jryjck, shows it by project and stage, never by source. This part needs a thread of its own, or the project manager drops it |

## Revisions
1. The project manager's wording, with the duplicate's block added and the asker's completion removed.
2. The copies are counted: 29 of the 313, not most of them. Today's open copies are closed once. The Board's view is named as a UX change for Jordan, the first post's five lines are answered, and the day after is measured.
3. Today's copies moved under Overlaps.
