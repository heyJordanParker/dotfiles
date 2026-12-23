# Each project gets only its part of a request

## Problem
A request often needs work from several projects, and no step splits it (#th_hnh5jc5ohr6t). Jordan ordered a menu on the bell of the web app. cmod's part is that the Board keeps the level he picks for one thread and follows it. cmod's thread for it, #th_sqnfpbqteerx, held the whole menu, and cmod reported the menu to Jordan as its own work. How many other threads hold another project's part is unknown.

> the f\*ck is this work triaged for cmod to know & care about ANYTHING but it's own f\*cking part?
> <cite>Jordan, 12-23, #th_ewb6uya6ikmx-49tupj</cite>

He asked for it on 12-11 too: agents "get what they need for the task at hand & nothing more".

Cause: three lines tell an agent to pass everything on.
- /triage puts "the Architect's whole message" in the Source of every thread.
- collaboration.md says of his words: "Copy them whole into the thread".
- /board says an ask to another project holds "what you need, and its source".

/principle-need-to-know says the opposite, and no step applies it. The project manager decided the split as the flow's Owner.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ An agent can work from only its project's part of a request.
```
### Precedent
Linear, as /board and /triage copy it today. A request that needs several teams is a parent issue, and each team's part is a sub-issue. Deviation: a part blocks the thread that holds the request, instead of closing it <- the Board has a "blocked by" and no parent.
### API changes
/triage gets one step, in "File new work at triage", after "Name the Module, the Capability, and the User":
```diff title="skills/triage/SKILL.md"
+ IF the work needs more than one project:
+ ### Split it by project before you file anything
+ - The project that delivers what the Architect will use holds the request. Its thread has his whole message, and its orchestrator alone reports the result to him.
+ - Each other project gets an ask, as /board says: what it delivers, who needs it and why, and his words on that part. The request's thread is blocked by it.
+ - A line goes in a thread only when its project would build something else without it. A finding or a review's gap about another part goes in that part's thread.
+ - An agent already at work hears only what changes its own part.
```
The Source line of the template follows it:
```diff title="skills/triage/SKILL.md"
- Source: <the Architect's whole message, quoted and cited as /board says, with "..." for a part another thread does and that thread's id, or ...>
+ Source: <the Architect's whole message, quoted and cited as /board says. A thread for one part has his words on that part, "..." for the rest, and the id of the thread that holds it whole. Or ...>
```
/board changes in its step on asking another project:
```diff title="skills/board/SKILL.md"
- cmod board tasks create <your channel> "<what you need, and its source>"
+ cmod board tasks create <your channel> "<only its part, as /triage splits it>"
```
### Depends on
nothing new

## packages/claude
### Capabilities
none
### Precedent
the same
### API changes
```diff title="rules/collaboration.md"
- Copy them whole into the thread, then take each sentence in turn:
+ Copy them whole into the thread that holds the request, which /triage splits by project, then take each sentence in turn:
```
### Depends on
/triage, for the split

## Overlaps
Jarvis decides which project owns a Capability, as roles.md says. Jarvis's own instructions got the same split in #th_p76fi4v32dpu. The project manager looks for threads that hold another project's part on each walk of the Board.

## UX changes
none

## Architecture
1. One system: Linear's parent issue and sub-issues.
2. The Precedent of /board and /triage still holds, with the one deviation above.
3. Each fact stands once: his whole message in the thread that holds the request, and each part in its own thread.
4. Today's flow works around that by copying the message into every thread. This removes the copies.
5. No call changes.

The split is written once, in /triage. /board and collaboration.md name it and do not repeat it.

### Rejected
- A rulebook rule that refuses a long ask, or one that names another project. No script understands what a part is.
- A parent field on the Board. A block already joins the threads, and a wait ends by itself when the part closes.

## Verification
`grep -rn "whole message\|whole into\|its source" packages/agents/skills/{triage,board}/SKILL.md packages/claude/rules/collaboration.md` shows his whole message only in the thread that holds the request.

`rulebook check` on the four files finds no error, and /board stays under 10,000 characters.

## Done when
- /triage, /board, and collaboration.md on `master` agree on the split.
- The next request that reaches two projects has one thread that holds it whole, and one for each other project with only its part.

## Revisions
1. The first design.
