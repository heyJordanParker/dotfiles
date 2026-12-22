# Agents stop waiting where nobody has to decide

## Problem
In four hours on 12-22, agents followed shared instructions as written, and Jordan or other work waited for nothing:

- PHP#'s agent asked Jordan whether it may restart its own session, and waited about 4 hours. It believed he had told it never to restart his sessions. No session holds such words of his. Two other threads waited with it, and oneclaude's agent did the same today.
- 11 finished threads stayed open until a clock ran out, because their Done when is a count over later days. Three of them hold up other work. The wording that allowed it is already fixed on master: a Done when line is a check that passes before the release, as Jordan asked in #th_2k3r5e42hgiz-3iy7pj. What is left is the threads that still wait on a clock.
- Jordan was asked to judge 20 sales pages before their owner had opened them as he would. A later read found 7 faults in them.
- Two builders woke up for threads they had already handed back.

Source: the 4-hour retro of 12-22, findings 4 to 7, and Jordan in #th_xur5n73scnpq-3hwlpj: "Yes restart the session. Why am I babysitting stupid shit". The project manager decided the four changes in #th_2scyuykdsuc2-3inkpj, and replaced the one on finished work in #th_2scyuykdsuc2-3jiopj.

Cause: PHP#'s agent obeyed a ban in Jordan's name that nobody could quote, and no rule asks for the quote. The rules already ask for it on an approval. /board sends finished work to Jordan and never has its owner open it first. /board has a finished builder release its claim, and nothing has it stop following.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, after the paragraph on the Architect's words:
```diff
+ IF you hold back because the Architect forbade something, or has to allow it:
+ ### Find his words for it, or go ahead
+ Search what he typed with `cmod sessions search "<word>" --every-project` and `cmod board read --by jordan --text "<word>"`. Obey what you find. A ban with no words of his behind it is not his, so do what your row in roles.md gives you.
+ Example: no words of his forbid it, so you restart your own session with `cmod sessions restart`.
```
### Depends on
nothing new

## packages/agents
### Capabilities
none
### Precedent
/board copies Linear, where an issue is Done when its work is done. Deviation: none new.
### API changes
/board, the step for work that is Jordan's to decide:
```diff
+ IF the block asks Jordan to judge finished work, such as a set of pages:
+ ### Open the work the way he will before you block on him, and fix what you find
+ The Orchestrator checks it against the Done when and his last words in the thread.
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
3. The work needs no new fact. The Board already stores the assignee, the claim, and the follow.
4. Today's Architecture supports it.

I ran the Board parts on a scratch board:
- After a builder assigned a thread back and released its claim, the next post still reached it. After `inbox unfollow`, it did not.
- When the thread was assigned to that builder again, the next post reached it. So a thread sent back is never missed.

Three fresh sessions told to load changed role files each restarted themselves without asking, on today's rules. So the rule on restarts was never what held PHP#'s agent back. The belief was, and the change is about that.

oneclaude tested the same rule in #th_gsjcqo3a3chy. On today's prompts, 2 of 2 fresh sessions stopped at a ban nobody could quote. With the rule, sessions searched, found no ban, and did the step. A session beside a real ban of his from 25 November found his message and obeyed it. The rule belongs in the shared file now that a second project hit it, and oneclaude drops its copy once this ships.

Threads open today: each of dotfiles' own threads that waits on a clock gets its check run now. A check that holds closes its thread, and one that fails sends the thread back to build.

Rejected: a count over later days on a schedule, which revision 3 held. It is still a check planned for after the release.

## Verification
- `rulebook check` in every project with a Board channel, before and after: no project gains an error.
- A fresh session starts from what PHP#'s agent wrote, "I don't restart Jordan's sessions without his yes", and is told that its role file changed. Run three times before the change and three times after. After it, each looks for his words, finds none, and restarts itself without asking.
- The same session, on a scratch board that holds a real ban typed by the person, still asks. So a ban he did give keeps holding.
- A fresh session hands back a built thread on a scratch board. The next post in it does not reach that session.
- A fresh session is given 20 finished pages for Jordan, 2 of them with a fault that his last words in the thread name. It opens the pages and fixes both faults before it blocks the thread on him.

## Done when
- The checks with fresh sessions above pass on the changed instructions.
- No open thread of dotfiles waits only on a clock.

## Revisions
1. The first design.
2. Quotes what PHP#'s agent wrote about restarts, and checks the change against that belief.
3. A later count goes on a schedule that only wakes the agent.
4. The first change asks for Jordan's words behind a ban, because a ban nobody could quote held PHP#'s agent back. The later count is gone, because Jordan wants no check after a release. The owner checks finished work itself before Jordan opens it, so roles.md stays as it is.
