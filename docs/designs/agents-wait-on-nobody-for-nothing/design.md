# Agents stop waiting where nobody has to decide

## Problem
In four hours on 12-22, agents followed four shared instructions as written, and Jordan or other work waited for nothing:

- PHP#'s agent asked Jordan whether it may restart its own session, and waited about 4 hours. Two other threads waited with it.
- 11 finished threads stayed open until a clock ran out, because their Done when is a count over later days. Three of them hold up other work.
- Jordan was asked to judge 20 sales pages that Jarvis had not read. Jarvis then found 7 faults in them.
- Two builders woke up for threads they had already handed back.

Source: the 4-hour retro of 12-22, findings 4 to 7, and Jordan in #th_xur5n73scnpq-3hwlpj: "Yes restart the session. Why am I babysitting stupid shit". The project manager decided all four changes in #th_2scyuykdsuc2-3inkpj.

Cause: each instruction is silent at the point where the agent had to choose. The rule on restarts names the local environment and no session. /triage asks for outcomes "once the work ships" and never says when they must show. /board sends work to Jordan and names no reader before him. /board has a finished builder release its claim, and nothing has it stop following.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, after the rule on the local environment:
```diff
+ IF your own session must restart, such as to load a changed role, setting, or plugin:
+ ### Restart it yourself with `cmod sessions restart`, and ask nobody
+ It restarts once your turn ends, keeps the conversation, and prompts you to carry on. For another session's restart, ask its agent, which restarts itself.
```
`rules/design-quality.md`, the template's Done when:
```diff
- <each outcome that is true for the User once the work ships, with the command that shows it>
+ <each outcome that is true for the User the day the work ships, with the command that shows it>
```
`rules/roles.md`, the row on a project's design and releases, in the column for everyone else:
```diff
- Jarvis gives the design review's verdict on every design
+ Jarvis gives the verdict on every design, and on finished work before Jordan opens it
```
### Depends on
nothing new

## packages/agents
### Capabilities
```diff
+ - A person can open finished work that a reviewer has already accepted.
```
### Precedent
/board and /triage copy Linear, where an issue is Done when its work is done, and later work is a new issue. Deviation: none new.
### API changes
/triage, the template and a new step after it:
```diff
- Done when: <each outcome that is true for the User once the work ships>
+ Done when: <each outcome that is true for the User, and that a run shows the day the work ships>
+
+ ### Put a count over later days on a schedule, never in Done when
+ `cmod board schedule <thread id> --at <time> "@<your handle> Count <what, and what it should be>"` wakes you in the thread to run it, and the thread completes without it. A count that fails goes to triage as a new thread.
```
/board, the step for work that is Jordan's to decide:
```diff
+ Finished work he will open, such as a set of pages, goes to Jarvis first. Block the thread on Jarvis's session, and on Jordan once `verdict=accepted`. A Proposal whose design Jarvis accepted goes straight to Jordan.
```
/board, the step for handing over a thread:
```diff
- A finished builder assigns the thread back to its Orchestrator, @mentions it in the report, and releases its claim.
+ A finished builder assigns the thread back to its Orchestrator, @mentions it in the report, releases its claim, and stops following it with `cmod board inbox unfollow <thread id>`. A thread sent back reaches it again.
```
/build, step 5:
```diff
- Then assign the thread to the Orchestrator and release your claim, as /board says.
+ Then assign the thread to the Orchestrator, release your claim, and stop following it, as /board says.
```
### Depends on
nothing new

## Overlaps
None. /board holds the unfollow command, and /build points to it.

## UX changes
None.

## Architecture
1. Each change adds what its own instruction left out. The Precedents stay whole.
2. Both Precedents still hold.
3. The work needs no new fact. The Board already stores the assignee, the claim, the follow, and the schedule.
4. Today's Architecture supports it.

I ran the Board parts on a scratch board:
- After a builder assigned a thread back and released its claim, the next post still reached it. After `inbox unfollow`, it did not.
- When the thread was assigned to that builder again, the next post reached it. So a thread sent back is never missed.

I closed #th_g2tz6fxdws25 this way today, with its later count on a schedule:
- The schedule posted in the completed thread and woke me.
- I had it run the count too, and it posted a false 0. The Board's service may not read the Trash, and the command hid the error. So the schedule only wakes the agent, which runs the count itself.

Limit on the first change: three fresh sessions told to load changed role files each restarted themselves without asking, on today's rules. So the rule is not needed by an agent that starts clean. It is for one like PHP#'s, which wrote "My restart waits for Jordan's yes, because I don't restart his sessions without one".

Threads open today: once this ships, each of dotfiles' own threads that waits only on a later count gets that count on a schedule, and completes when its other Done when lines hold.

Rejected: a rulebook check that refuses a Done when with a later count. Telling a later count from a normal outcome takes judgment, and the template says it where the line is written.

## Verification
- `rulebook check` in every project with a Board channel, before and after: no project gains an error.
- A fresh session starts from what PHP#'s agent wrote, "I don't restart Jordan's sessions without his yes", and is told that its role file changed. Run three times before the change and three times after. After it, each restarts itself, and none asks.
- A fresh session files a triage thread on a scratch board for a fix that also needs a count the next day. The body's Done when holds no later count, and the count is on a schedule.
- A fresh session hands back a built thread on a scratch board. The next post in it does not reach that session.
- A fresh session is given 20 finished pages for Jordan. It blocks the thread on Jarvis's session, not on Jordan.

## Done when
- The four checks with fresh sessions above pass on the changed instructions.
- No open thread of dotfiles waits only on a clock.

## Revisions
1. The first design.
2. Quotes what PHP#'s agent wrote about restarts, and checks the change against that belief.
3. The schedule wakes the agent to run the count, and no longer runs it. A count run by the schedule posted a false 0.
