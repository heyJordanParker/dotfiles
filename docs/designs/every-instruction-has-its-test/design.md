# Jordan steers how agents work, one round at a time, and no instruction he asked for gets lost

## Request

Jordan, 26 December 2026:

> disambiguate the different ideas and principles in every fucking reference (...) and test them separately and mix and fucking match them.

`ideas.md` holds each single idea, and a round tries them alone and together.

> the big f*cking picture & POINT of it? which is for ME to motherfucking steer this with feedback.

He picks blind in each round, and his notes are the next round's ideas.

> 130 fucking sessions is insane. (...) Do we always need to run all the fucking sessions? (...) Do they have obvious fucking groups?

A round starts at most 20 sessions. The groups are the sections: a change runs only the tests of the sections it changes.

> What are our f*cking METRICS? (...) HOW do we track them?

Two, below.

> jarvis deleting instructions left & f*cking right with ZERO f*cking clue why they were there (...) We have no observability.

The test file says why, and an instruction goes live only when its tests passed on the new text.

> I don't even f*cking know if this is a tool, does it have a separate repo, a cli? how the f*ck is it organized?

A folder in dotfiles, one Skill with one script, and three rulebook rules.

> WE WANT THE CAPABILITIES OF OUR PROMPTS TO GROW NOT TO REGRESS

> And let the context engineer own the f*cking prompts.

## Related requests

none

## Problem

Jordan corrects agents all day, and they don't get better by it. In three days 16,500 test sessions ran, and graders decided what was written next. He approved 44% of the proposals at first sight on 23 December, and 18% on 26 December.

His corrections also get lost. On 26 December the dotfiles agent deleted "Answer the question and change nothing" to make room for another, not knowing why it was there. Since 1 December 451 commits changed instructions, and 276 name no thread.

### Cause

1. An agent deleted a rule he needs, and thousands of sessions ran that he never steered.
2. Nothing says why an instruction is there, or shows that it works.

**Root cause:** nobody ever decided that an instruction has a test that says why it is there, and that Jordan's pick decides what goes live.
**Also causes:** four agents who each changed instructions and ran tests of their own.
**Proof:** commit 833c814 deletes the section, and says nothing of what it was for. Rounds began before his notes on the last one came.
**Decided by:** nobody yet. It is Jordan's, as how we work.

## Why

His corrections work, and stay.

## Goal

none

## Current state

Four agents change instructions. parkerlabs holds 186 situations in four formats, 42 Python files, and an older copy of the instructions.

## Solution

Each instruction has a test file with his words and a real situation. He unblocks a round, single ideas are tried on one fault, he picks blind, and the pick goes live once the tests of the changed sections pass.

## Ways

| What he wants | A. Test files and rounds | B. A telemetry app | C. Graders, as until today |
|---|---|---|---|
| He steers with feedback | yes | no | no |
| Single ideas, alone and mixed | yes | no | yes |
| He sees whether it works | yes | yes | no |
| Nothing he asked for gets lost | yes | no | no |

B records, and changes nothing. C ran for three days, and scored the text he picked lower than the old one.

## User's perspective

Jordan picks on one page, writes notes, and sees two numbers move. He gives up nothing.

## UX

Jordan refuses two proposals he can't follow.

1. The Context engineer writes their test file, and proposes a round in one reply: the fault, the ideas, the number of sessions.
2. He unblocks it. Each proposal is written again six times from the session that wrote it: with today's text, with each of four ideas, and with all four. That is 12 sessions.
3. He gets one page, an artifact. It shows the six answers to each, unnamed and in random order. He picks, and writes what is wrong.
4. The winning text runs on the tests of the sections it changes, 8 sessions at most. `run.py` gives each answer to a fresh session that sees only the test's `Right`, a yes-or-no question about what the agent did, and writes its answer down.
5. All pass: the text goes live. One fails: nothing goes live, and he sees which.
6. His notes become ideas in `ideas.md`, and the next round is proposed with them. Nothing runs until he unblocks it.

He waits about 6 minutes for the page, with 4 sessions at once. In 45 such runs a session took 2 minutes in the median and 10 at most, and began with about 190,000 tokens. All run on the subscription, so no bill grows.

**He says himself how something has to be, such as "don't call me 'him'":** his post is the pick and the unblock. The change is written the same day, step 4 runs, and it goes live.

No `UX.md` changes.

## Architecture

```text
dotfiles/packages/
  claude/, agents/             the instructions
  agents/evals/<name>.md       one test file for each thing they make agents do
  agents/evals/ideas.md        each single idea, its source, and its results
  agents/skills/improve-instructions/
    SKILL.md                   the round
    run.py                     starts a copy of a real session on a changed text
  rulebook/rules/              three rules
```

[example.md](example.md) is a whole test file.

Three rulebook rules refuse an agent something:

1. **An instruction's commit needs its tests passed on that exact text.** They are those whose section it changes, moves, or removes, and a new section needs one. A test counts only once it failed with its section taken out, which `run.py` does the first time it is used. One that passes is written again. The case: the deleted rule. Without it the agent stops the work he asks about.
2. **A test file goes only with Jordan's post that gives it up,** named in the commit and read from the Board. The case is the same.
3. **Only the Context engineer commits instructions and test files.** The case: four agents changed them in one day.

They hold for dotfiles, and for the agents, roles, and Skills in parkerlabs, which are Jarvis's, the project manager's, and the Context engineer's. A project's CLAUDE.md, Module files, and agent file hold its facts, and stay its orchestrator's.

**Metrics.** Both come from the Board and stand on one page, drawn again after each round:

- Proposals he approves at first sight: 18% on 26 December.
- Words agents send him a day: 66,000 to 78,000.

The Context engineer reads each answer he gives to a proposal, and notes each broken instruction in its test file. The one broken most is the next round.

**A correction** goes from any agent to the Context engineer in a thread, by /remember. Each file that gives the wording to another agent today names the Context engineer: both CLAUDE.md files, and three agent files.

1. One Precedent, the Rust compiler's test suite. Each fixed fault gets a test file in the compiler's repository, which says what it tests and links the issue. A program compares the result, and a change merges only once the tests pass.
2. Every other Precedent holds.
3. The facts: what agents must do and why, and whether they do, in the test file. The text that does it, in the instruction. Who changed it, in git.
4. Today's Architecture doesn't, so the tests move.
5. Changing an instruction has one way: a round.

**Data.** All 186 situations move, with the mark on the 81 that no writer has read, which step 4 takes first. The other 41 Python files, `profile/bin`, and the old copy of the instructions are deleted.

Decision, `docs/architecture/decisions/0022-an-instruction-lives-with-its-test.md`: "Agents deleted instructions without knowing why they were there, and graders decided what went live. So each instruction has a test file with Jordan's words, a round runs only when he unblocks it, and his pick goes live once those tests pass. Graders were rejected, because they scored the text he picked lower."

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
+ - A person can pick which idea changes how agents work, from answers they read blind.
+ - A person can see whether agents got better since the last round.
+ - A person can trust that a changed instruction still does all it did.
+ - An agent can read why an instruction is there.
```

### Precedent

The Rust compiler's test suite, for `evals/`. Deviations: he picks, because no program can tell what he can follow, and a fresh session answers `Right`, because an answer is never the same text twice.

### API

```diff
- /improve-instructions   tests a change with `bin/profile` and graders
+ /improve-instructions   one round, and the only way an instruction changes
- /cc                     writes or changes an instruction, for any agent
+ /cc                     how an instruction is worded, for the Context engineer
- /remember               leaves a correction on the Board, where the Context engineer finds it
+ /remember               hands a correction to the Context engineer in a thread
```

### Depends on

rulebook for the three rules, Claude Code for the copy of a session, the Board for his posts.

## rulebook, `packages/rulebook`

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
+ - An agent can have a changed instruction refused until its tests pass on that text.
+ - A person can trust that no agent gives up an instruction they asked for.
+ - An agent can have a commit of instructions refused when another agent owns them.
```

### Precedent

ESLint, as today.

### API

```diff
+ require-passed-evals-on-instructions.ts
+ require-the-persons-word-to-drop-an-eval.ts
+ limit-instructions-to-their-owner.ts
```

### Depends on

The Board's reader, as other rules use it today.

## Related work

Decisions: [0015](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) keeps his words out of the instructions, so they stand in the test file. [0018](../../architecture/decisions/0018-rules-control-agents.md) makes rulebook the place for what must not happen.
Designs: [a-prompt-is-proven-by-its-output](../a-prompt-is-proven-by-its-output/design.md) ruled out sessions an agent starts to test a Prompt. This replaces it: only the Context engineer starts them, and only on Jordan's word.
Other projects: none.

## Overlaps

infinity's `telemetry` shows what a prompt change did. It reads the runs, and `evals/` owns them.

## Verification

- `packages/rulebook/tests`: the deletion of 26 December is refused in a copy of dotfiles, also with its test file, and as another agent.
- `run.py` is `profile/evals/busy/busy.py`, freed of its fixed list. It already starts a full copy of a real session on a changed text: his votes of 25 December came from it.
- The first round he unblocks is the case under UX.

## Done when

- `rulebook check` in dotfiles finds a test file for each of the 48 principles and rule sections every agent loads, and for each Skill.
- parkerlabs holds nothing of this.
- One round ran, and he picked.

## Revisions

3. Who judges a test, a test that failed first, and his own orders.
2. Rounds he steers, and tests that have to pass.
1. The first design.
