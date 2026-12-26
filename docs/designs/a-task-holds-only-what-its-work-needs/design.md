# A new task holds only what its work needs

## Request
Jordan, 12-26, under a task about `machine` checks:

> why the f*ck are ALL of our prompts motherfuckign filled with USELESS FUCKIGN SHIT.

> How the F*CK does this F*CKING THREAD care about the thread that started it? can you explain to me?
> It's obviously a rhetorical question because it doesn't fucking care. Why the fuck do we need to mention random fucking crap and over-prompt everything?

- "the thread that started it" is the `Source` line, the first of six that /triage asks for. The line goes.
- "random fucking crap" is each other line the work has no use for. `Module`, `Capability`, and `User` go as lines.
- "ALL of our prompts" is wider than tasks. The new setup of our instructions covers the rest. This design covers the text of tasks and Goals.

Jordan, 12-26, after the answer:

> The fixer fucking implate our fucking template should teach good fucking practices, not agents over fucking prompting and spamming fucking shit. There's prompting guidelines for fucking almost 5.6. Why the fuck. Are we not following them?

- "teach good practices" means the Skill says how a good task is written and shows one. It is no form to fill in.
- "prompting guidelines" are Anthropic's [guide for Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) and its [guide for all current models](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). The second says to show a prompt to a colleague who knows little of the task, to prefer general instructions over prescriptive steps, and to remove over-prompting. A task is the prompt of the agent that builds it, so /triage teaches it that way, and /cc sends every writer of a prompt to both.

## Related requests
none about the text of a task. [Decision 15](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) holds what Jordan said about lines agents don't need.

## Problem
Jordan opens a task to see what it is about, and a builder opens it to do it. In the case Jordan hit, both found eight labeled lines. An order that is shipped while its payment is refunded was half a sentence in the second one.

### Cause
1. Jordan opened a task about `machine` checks. Its text named the post and the thread the request came from, the folder, the Capability, and who the User is, before anything about the problem.
2. The agent that wrote it filled in the six lines of /triage, because a check refuses a task that lacks one. The rewritten task that Jordan's words led to is refused by that check today.
3. The lines were set on 20 December so that whoever filed a task had placed it in its Module. No Skill, role, or check reads any of them afterwards. The design step finds the Module and its Capabilities again from the repository.
4. On 23 December our prompts were checked against Anthropic's guide for Opus 5.6. That check asked how agents behave, and never what a prompt says that its reader has no use for. So the template passed. /cc, which every prompt is written with, names the guide for Skills and no guide for our model.

**Root cause:** we decided that a task proves to the process that its writer did triage. It stands in the Template of `packages/agents/skills/triage/SKILL.md` and in `require-sections-in-triage-bodies.ts`. So the text is written for a form, and not for the one who does the work.
**Also causes:** 218 of the 287 open tasks in ten channels carry all six lines. In 46 of them the Capability line says that no Capability changes. The Goal template asks for Jordan's words twice, as `Goal` and as `Source`.
**Proof:** the rewritten task was run through our checks as a new task. With the rule it is refused, and with only that rule taken out it passes. The old text passes with the rule.
**Decided by:** Jordan, because it is how we work.

## Why
Jordan and the builder see what a task is about from its first lines.

## Goal
none

## Current state
A new task is refused unless it holds `Source:`, `Problem:`, `Module:`, `Capability:`, `User:`, and `Done when:`.

## Solution
/triage teaches how to write a task, with one good example, in place of the six lines. The check that demands them is deleted. /cc opens with Anthropic's guides, so the next template is written by them. A task says what is wrong in its title, quotes the sentence that asks for it when Jordan asked, shows one real case, and says what is true when it is done.

## Ways
| What Jordan wants, and has today | Teach it with an example, no check | Keep the six lines, folded shut | Keep the lines, each optional |
| --- | --- | --- | --- |
| The task doesn't mention the thread that started it | yes | no | no |
| The template teaches good practices | yes | no | no |
| Jordan's own words stand in the task | yes | yes | yes |
| Slow or weak work is judged by how far off it is | yes | yes | yes |

An agent still writes folded lines that nobody reads, and fills in the optional ones it is shown.

The post a request came from is found by its words. `cmod board read --by jordan --text "explore if we can improve our machine checks"` lists the thread it was written in.

## User's perspective
Jordan reads the fault, the case, and the result. An agent writes less, and no check refuses a good task. Nothing is given up.

## UX
Jordan opens the task about `machine` checks. The title says that a rule breaks when two requests run at once. Under it stand the sentence that asked for it, the four steps to that fault, and what the build prints when the work is done.

Jordan asked for this change. No control changes, and no UX.md.

## Architecture
```mermaid
flowchart TB
  subgraph Before
    s1["/triage: six lines to fill in"] --> t1["The task"]
    c1["The check for six lines"] -->|refuses| t1
  end
  subgraph After
    s2["/triage: how to write a task, and one example"] --> t2["The task"]
  end
```

The Board holds who filed it, when, for whom, its stage, and its priority. The repository holds the Module and its Capabilities. A task repeats neither. No check refuses anything new.

1. It copies Linear whole. Its method says that a title is short, a description is optional, feedback is quoted and not summarized, and an issue holds only what the task needs. Linear also links the conversation. Ours is found by its words, and Jordan refused the mention.
2. The Precedent of /triage is Linear already, and holds.
3. The work needs the fault, one real case, and the result, each once.
4. Today's text works against that, so it changes.
5. Filing stays one call.

### The text in /triage
It replaces the Template and the four lines for slow work:

```text
### Write it for somebody who has seen none of this
They read it to do the work, so give them what the work needs, and nothing about how the
request got here or how we work. The title says what is wrong. Then come the Architect's own
sentence that asks for it, when there is one, a real case of what happens, and what is true
when the work is done. Work on something slow also says how slow it is now, and the limit.
```

Its Example, as an agent would file it:

```text
**A buyer who returns one of two lamps gets the money for both**

> why did the shop pay back the whole order?

Order 1042 held two lamps at 40.00 each. The buyer sent one back, and the shop paid 80.00.

**Done when** returning one lamp of order 1042 pays back 40.00, and the other stays sold.
```

### What else changes with it
- **/board:** the first post "holds what the work is, the link to its design", and what stood there before a Proposal goes below it, folded.
- **/root-cause-analysis:** the cause is written "under what stands there".
- **/goal:** the `Source` line goes, because `Goal` holds Jordan's words already. Goals that exist stay as they are.
- **direct messages:** the task quotes the sentences that ask for the work, without the link. The answer in the direct message links the task.
- **/cc:** its first step becomes "Read Anthropic's guide for all current models, and the page for the model our agents run on", with both links.
- **Two other checks:** their help says "what it is" where it says "the triage lines".

Files deleted: `packages/rulebook/rules/commands/require-sections-in-triage-bodies.ts` and `packages/rulebook/tests/triage-bodies.sh`. The two cases for it in `packages/rulebook/tests/posts-from-files.sh` go. No Decision changes. Tasks that exist stay as they are.

## Agents, `packages/agents`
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
+- A person or an agent can read in a new task only what its work needs.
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
```
### Precedent
/triage copies Linear, https://linear.app/method/write-issues-not-user-stories.
### API
none
### Depends on
The Board of cmod.

## Rulebook, `packages/rulebook`
### Capabilities
```diff
 - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
 - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
 - An agent can have a git command refused when it would throw away another agent's work.
 - An agent can have a delete refused outside the folders agents may clean.
 - An agent can delete its temporary folders on another computer it tests on.
 - An agent can have a command refused when it only waits.
 - An agent can have a commit refused when its message has the wrong shape or credits Claude.
 - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
 - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
 - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
 - An agent can have a push to the development branch refused when it builds a design nobody accepted.
 - A reviewer can send work back to build when its Proof falls short.
 - An orchestrator can move a release to build once every thread it ships is approved and finished.
 - An orchestrator can release the finished part of a thread that is still open, once the release's first post names that thread.
 - An agent can have a release refused when it ships work nobody finished checking.
 - An agent can have a Prompt refused when it is too long to survive compaction.
 - An agent can read how to make room in a Prompt when its length is refused.
 - An architect can let an agent other agents start read a project and never change it.
 - An architect can keep an agent other agents start off other machines, unless its file allows them.
 - An agent can trust that no Subagent changes the branch of the folder they share.
 - An agent can switch to any branch or tag by its name.
 - An agent can have a Module file or a design refused when it lacks a section.
 - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
 - A builder can commit a design in the shape it was accepted in, from any worktree.
 - An architect can keep working in their own browser while agents drive a headless one.
 - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
 - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
 - An agent can answer a person in a direct message.
 - An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
 - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
 - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
 - A person can trust that a late thread on the Board is late because of its Owner.
 - An agent can close a thread once that thread's work is on the development branch.
 - An agent can read which temporary folder its thread left on the disk when it closes the thread.
 - An agent can close a post once its work is finished, with no stage on it.
 - An agent can have a task refused when it is filed without saying how important it is.
 - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
 - An agent can have a design or a build refused when nobody found the cause of its Problem.
 - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
```
### Precedent
none is written down for this folder.
### API
none
### Depends on
`@cmodjs/rulebook`

## Related work
Decisions: [an instruction says only what an agent would not do by itself](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) settles that a line nobody needs goes. [Each task has a priority](../../architecture/decisions/0017-each-task-has-a-priority.md) stays, because it is a label.
Designs: [the check against the Opus 5.6 guide](../refusals-that-name-the-way-on/design.md) read every prompt and left this template.
Other projects: none

## Overlaps
none

## Verification
- The rewritten `machine` task, filed as a new task, passes every check. Today it is refused.
- The changed /triage has not been rerun on real requests, because Jordan stopped all trials until the new way to test is approved.

## Done when
- A task with no `Source:` line is filed: `rulebook check --command='cmod board tasks create how-we-work "The list is empty." --label stage=triage --label priority=high'` refuses nothing.
- A new task in each channel shows what is wrong, one real case, and the result, and names no thread it came from.

## Revisions
- 2: the Problem says where the case stood in the old text.
- 1: the first version.
