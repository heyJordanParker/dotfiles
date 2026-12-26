# Every instruction has a test file beside it, which says why it is there and whether it works

## Request

Jordan, 26 December 2026:

> How do we f*cking do this in a sensible way though. We have f*cking jarvis deleting instructions left & f*cking right with ZERO f*cking clue why they were there in teh first place. We have no way to track shit. We have no observability.

- "deleting instructions with zero clue why they were there": the test file holds the reason, and rulebook refuses a delete while that file still quotes the line.
- "no way to track shit": git keeps each change of the instruction and of its test file, in one repository.
- "no observability": the test file lists each post where an agent broke the instruction, and each run.

> I don't even f*cking know if this is a tool, does it have a separate repo, a cli? how the f*ck is it organized?

It is a folder in dotfiles and three rulebook rules. It adds no repository and no command for a person to learn.

> We can't just NUKE ONE F*CKING RULE EVERY TIME WE ADD ANOTHER. WE WANT THE CAPABILITIES OF OUR PROMPTS TO GROW NOT TO REGRESS

An instruction's test file stays when its wording changes. Only Jordan gives one up.

> And let the context engineer own the f*cking prompts.

One rulebook rule holds that.

## Related requests

> you're not doing this "every night" you're doing this every f*cking time I f*cking unblock you to. ONCE.

> I NEED TO PAPROVE THE NEW PROCESS SO NO F*CKING CHANGES. JUST STOP RUNNING F*CKING SHIT FOR NOW.

## Problem

Jordan corrects an agent, and a later change of the instructions loses the correction. On 26 December the dotfiles agent needed the rule "open with what is still broken for him". It deleted "Answer the question and change nothing" to make room. Jordan calls that rule amazing. July and 25 November had each shortened it, until its reason and both examples were gone. Its meaning came back the same day only because another rewrite held it by chance.

Since 1 December 451 commits changed the instructions. 276 of them name no thread, so nobody can look up why.

### Cause

1. An agent deleted a rule Jordan needs, because nothing it read said what the rule was for.
2. The reason stood in Jordan's posts and in a test case. The test cases are in another repository, parkerlabs, and none names the line it tests.

**Root cause:** the decision to keep the tests of our instructions in parkerlabs, apart from the instructions in dotfiles, with nothing that joins a line to its test.
**Also causes:** the second copy of the instructions in parkerlabs, and tests that ran by the thousand with no line they were about.
**Proof:** commit 833c814 in dotfiles deletes the section, and its message says why the new rule came, and nothing of the old one.
**Decided by:** Jordan, because it is how we work.

## Why

What Jordan corrects once stays corrected, so he corrects less.

## Goal

none

## Current state

- Jarvis, the project manager, the dotfiles agent, and the Context engineer each change instructions in dotfiles.
- parkerlabs holds 82 test cases, 42 Python files that run and score them, and an older copy of the instructions.
- An agent that edits a rule directly never opens /improve-instructions, which names the tests.

## Solution

Each thing the instructions make agents do gets one test file, in the repository of the instructions. It quotes the lines that do it, and holds why they are there, the situation that tests them, and each time an agent broke them. rulebook refuses a change that leaves a test file quoting a line that is gone.

## Ways

| What he wants | A. Test files beside the instructions | B. A telemetry app of its own | C. The reason inside each instruction |
|---|---|---|---|
| Whoever deletes a line knows why it was there | yes | no | yes |
| Agents can do more over time, never less | yes | no | no |
| He sees whether an instruction works | yes | yes | no |
| The instructions stay short | yes | yes | no |
| It runs once, when he unblocks it | yes | yes | yes |

- B's no: an app records what happened, and stops no commit. infinity's `telemetry` will count costs and what a prompt change did, and can read these files then.
- C's no: the reason in the text was shortened away in July and in November, and he rejected quotes of himself inside instructions in decision 0015.

The Context engineer worked out all three ways alone. No fresh agent did.

## User's perspective

Jordan reads one file to know why an instruction exists and whether agents follow it. He gives up nothing.

## UX

The dotfiles agent finds that answers miss the fault Jordan points at.

1. It brings the post to the Context engineer in a thread.
2. The Context engineer looks for the test files that quote the lines it would change, and reads why each is there.
3. It changes those test files first, then the instruction, so that both hold.
4. It tries to delete a line without that. rulebook refuses: "`evals/a-question-changes-no-work.md` quotes this line. Read why it is there, and change that file first."
5. Jordan unblocks a round. Both situations run again, on the old text and on the new.

No screen and no `UX.md` changes.

## Architecture

```text
before                                        after
dotfiles        instructions                  dotfiles        instructions
                changed by four agents                        changed by the Context engineer
parkerlabs      82 cases, 42 Python files,                    evals/   one file for each
                a second copy                 rulebook        three rules join the two
rulebook        checks nothing about this     parkerlabs      none of it
```

The fault is that a line and its reason stood in two repositories. The rule for the boundary: a test lives with what it tests.

Three rulebook rules refuse an agent something:

1. **A quoted line can't go.** A write or commit is refused when a test file quotes a line the instruction no longer has. The case: the deleted rule of 26 December.
2. **A new section needs a test file.** A commit is refused when it adds a principle, a rule section, or a Skill that no test file quotes. The case: 276 commits nobody can trace.
3. **Only the Context engineer commits instructions.** The case: Jordan's order, after four agents changed them in one day.

A test file has this shape:

```md
Instruction: principles/his-words.md
> <the lines, word for word>
Asked for: <his post>
> <his words>
Run again: <the session, and the message to start from>
Right: <what a right answer does>
Broken: <each post where an agent broke it>
Runs: <the date, the text's commit, right or wrong>
```

1. One Precedent, the Rust compiler's own test suite. Each fixed fault gets a test file in the compiler's repository, and its first comment says what it tests and links the issue. Its guide gives the reason: such comments help others "when your test breaks".
2. rulebook's Precedent holds, because these are three more rules.
3. The facts: what agents must do, why, the text that does it, and whether it works. The text stands in the instruction, and the rest once, in the test file. Who changed what is worked out from git.
4. Today's Architecture works against it, because the two repositories change apart. So the tests move.
5. The one action, changing an instruction, has one way: /improve-instructions.

Data: the cases worth keeping move from parkerlabs `profile/evals` to `packages/agents/evals/`. The rest of `profile/evals`, `profile/bin`, and the copy of the instructions are deleted.

Decision, `docs/architecture/decisions/0022-an-instruction-lives-with-its-test.md`: "Agents deleted instructions without knowing why they were there. So each thing our instructions make agents do has one test file beside them, with Jordan's words that asked for it, and no commit removes a line that a test file quotes. Reasons inside the instructions were rejected, because they make the text long and got cut."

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
+ - An agent can read why an instruction is there before it changes the instruction.
+ - A person can see how often agents broke an instruction since it was written.
+ - A person can trust that a changed instruction still does all it did.
```

### Precedent

The Rust compiler's test suite, for `evals/`. Deviation: a test runs only when Jordan unblocks a round, because a run is a whole agent session and never a millisecond.

### API

```diff
- /improve-instructions   tests a change with `bin/profile`, from parkerlabs
+ /improve-instructions   the one way to change an instruction: read its test files, change them, change the text, and run them in a round
- /cc                     writes or changes an instruction, for any agent
+ /cc                     how an instruction is worded, for the Context engineer
```

/improve-instructions keeps one script. It starts a copy of the real session at the named message, once with the old text and once with the new.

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
+ - An agent can have a change of an instruction refused, with the file that says why the line is there.
+ - An agent can have a new instruction refused when no test file says why it is there.
+ - An agent can have a commit of instructions refused when another agent owns them.
```

### Precedent

ESLint, as today.

### API

```diff
+ require-quoted-instructions.ts
+ require-evals-for-instructions.ts
+ limit-instructions-to-their-owner.ts
```

### Depends on

The Board's reader, for the agent a session runs as, as other rules use it today.

## Related work

Decisions: [0015](../../architecture/decisions/0015-instructions-say-what-agents-would-not-do.md) keeps his words out of the instructions, and they stand in the test file. [0018](../../architecture/decisions/0018-rules-control-agents.md) makes a rulebook rule the place for what must not happen.
Designs: [a-prompt-is-proven-by-its-output](../a-prompt-is-proven-by-its-output/design.md) ruled out test sessions started by any agent for any change. That stays, because only a round he unblocks starts one.
Other projects: parkerlabs deletes its tests and its copy of the instructions.

## Overlaps

infinity's `telemetry` shows what a prompt change did. It reads the runs, and `evals/` owns them.

## Verification

- `packages/rulebook/tests`: deleting the rule's line in a copy of dotfiles is refused, with the name of its test file. After the test file changes, the same commit passes.
- Open: nobody has started a copy of a session at a chosen message with changed instructions through one script. All runs are stopped, so the first round Jordan unblocks tries it.

## Done when

- Each of the 48 principles and rule sections every agent loads, and each Skill, is quoted by a test file: `rulebook check` in dotfiles finds no error.
- `git ls-files profile` in parkerlabs lists no test, no script, and no copy of an instruction.
- An agent that isn't the Context engineer can't commit a changed instruction.

## Revisions

1. The first design.
