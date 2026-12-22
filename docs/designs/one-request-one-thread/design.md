# A request between projects stays one thread

## Problem
Jordan reads the open work to direct it, every day, and most of what he sees is copies. On 12-22, by Jarvis's count at #time:2026-12-22T16:13Z, agents filed 308 tasks, and 232 of them name another thread as their source. /board files a request in the asker's channel, and /triage then tells the owner to file its own thread for the same work, so each request between projects makes two threads.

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

## UX changes
none

## Architecture
1. It copies Linear whole, and drops half of a deviation from it.
2. Linear still holds for /board and /triage.
3. The work needs one fact, the request, stored once. Today it is stored twice.
4. The Board supports it. I ran it on a Board of its own: a moved request keeps its id, its text, its assignee, and the block of the thread that waits on it, and its new owner can edit its first post, so the design link has its place.

One gap showed in that run. Canceling a request as a duplicate frees the thread that waits on it, before the work ships. So /board tells the asker to block on the thread that covers it.

## Verification
- `rulebook check` on both Skills and Precedent.md reports 0 errors, and each Skill stays under 10,000 characters.
- The next real request between projects shows one thread, moved and then completed in its owner's channel.

## Done when
- /triage holds the two new lines, and `git grep -n "file your own thread for it"` finds nothing outside docs/designs.
- A request filed after the push has one thread, by `cmod board read` of it and of its owner's channel.

## Revisions
1. The project manager's wording, with the duplicate's block added and the asker's completion removed.
