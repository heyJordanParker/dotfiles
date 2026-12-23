# Each project gets only its part of a request

## Problem
A request often needs work from several projects, and no step keeps each project to its part (#th_hnh5jc5ohr6t). Jordan ordered a menu on the bell of the web app. cmod's part is that the Board keeps the level he picks for one thread and follows it. cmod reported the whole menu to him as its own work. How many other threads hold another project's part is unknown.

> the f\*ck is this work triaged for cmod to know & care about ANYTHING but it's own f\*cking part?
> <cite>Jordan, 12-23, #th_ewb6uya6ikmx-49tupj</cite>

He asked for it on 12-11 too: agents "get what they need for the task at hand & nothing more".

Cause: cmod's thread, #th_sqnfpbqteerx, was filed with only cmod's part. The menu came in later, in two posts on the running thread. A verdict brought it in with #th_sqnfpbqteerx-46c5pj, and #th_sqnfpbqteerx-46hvpj passed on his order whole. /board is what an agent reads when it posts there. It says "Put the Architect's exact words in the thread", and to list "every gap" in the first verdict. It never says whose thread. It also has every thread's Owner report to him, so cmod reported on work that is not cmod's.

The project manager decided the split as the flow's Owner.

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ An agent can work from only its project's part of a request.
```
### Precedent
Linear, as /board and /triage copy it today. A request that needs several teams is a parent issue, and each team's part is a sub-issue with its own comments. Deviation: a part blocks the thread that holds the request <- the Board has a "blocked by" and no parent.
### API changes
/board gets the rule in the list "Who reads a post decides where it goes", because every post passes it:
```diff title="skills/board/SKILL.md"
- - **Separate work a post raises:** in that work's own thread, new or existing.
+ - **Separate work, or another project's part:** in the thread that holds it. A verdict, or an answer you pass on, says only what changes the work of that thread's project.
```
Its line on his words names the thread, and its line on reports leaves out an ask:
```diff title="skills/board/SKILL.md"
- ### Put the Architect's exact words in the thread in the turn he types them
+ ### Put the Architect's exact words in the thread they ask something of, in the turn he types them
```
```diff title="skills/board/SKILL.md"
- The thread's Owner writes one when the design is accepted, ...
+ The Owner of his request writes one when its design is accepted, ... An ask's Owner reports to the agent that asked, and answers him only for its own part.
```
```diff title="skills/board/SKILL.md"
- cmod board tasks create <your channel> "<what you need, and its source>"
+ cmod board tasks create <your channel> "<what they deliver, who needs it and why, and his words on that part>"
```
/triage says who holds the request, before anything is filed:
```diff title="skills/triage/SKILL.md"
+ IF the work needs more than one project:
+ ### File one request for each thing the Architect will use, with its project, and one ask for each part behind it
+ His whole message on that thing stands in its request. Two projects that each deliver something he uses hold one request each.
+ Example: "tagging in Claude Code and in our web app" is two requests, for cmod-claude-code and cmod-web-ui. What both need from the Board is one ask to cmod, and it blocks both.
```
The Source line of the template keeps "..." for a part another thread holds, as today.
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
+ Copy them whole into the thread that holds the request, then take each sentence in turn:
```
### Depends on
/board, for which thread that is

## Overlaps
Jarvis decides which project owns a Capability, as roles.md says. Jarvis's own instructions got the same split in #th_p76fi4v32dpu. The project manager looks for threads that hold another project's part on each walk of the Board.

## UX changes
Jordan gets one report on each thing he asked for, from the project he uses it in.

## Architecture
1. One system: Linear's parent issue and sub-issues.
2. The Precedent of /board and /triage still holds, with the one deviation above.
3. Each fact stands once: his message in the request, and each part in its own thread.
4. Today's /board names no thread for his words, so agents copy them into each one. This names it.
5. No call changes.

/triage decides who holds a request, at filing. /board decides where each later post goes. Neither repeats the other.

### Rejected
- The rule in /triage alone, as revision 1 had it. An agent that writes a verdict or passes on an answer files nothing, so it never reads that step.
- A rulebook rule that refuses an ask that names another project. No script understands what a part is.

## Verification
Fresh Opus 5.6 sessions got the two threads as they stood, and wrote the posts they would send. Three runs each:

| Case | Today's /board | The new /board |
| --- | --- | --- |
| cmod's thread gets his order whole, with the clicks and the menus | 1 of 3 | 0 of 3 |
| cmod's verdict quotes his words on the web app's deleted button | 3 of 3 | 0 of 3 |

In every run, both threads still got what they need. Two more cases run before the push:
1. He asks cmod how its work is ordered. It passes when cmod answers for its own part.
2. His message on tagging of 12-20 gets filed. It passes with one request for each app.

`rulebook check` on the four files finds no error, and /board stays under 10,000 characters.

## Done when
- All four cases pass with the new text, before it is pushed.
- /triage, /board, and collaboration.md on `master` agree on the split.

## Revisions
1. The first design.
2. The rule stands where a post is written, in /board, because the menu came in by two later posts. An ask's Owner reports to the agent that asked. Two products he uses are two requests. Twelve runs show what agents do.
