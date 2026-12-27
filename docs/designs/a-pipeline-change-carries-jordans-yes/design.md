# A Pipeline change carries Jordan's yes

## Request
Jordan, 12-27, to the project manager's proposal "Every commit that changes a Pipeline file, for a post of yours that says yes":

> fine

and then:

> sure go aehad

- A Pipeline file is the `# Pipeline` or `# Who decides` section of the global CLAUDE.md, or a file of the Skills its steps open: /triage, /root-cause-analysis, /write-design, /review-design, /present, /build, /check-proof, and /board, as the proposal lists them. In dotfiles that is `packages/claude/CLAUDE.md` and `packages/agents/skills/<name>/`.
- A post that says yes is a post Jordan wrote on the Board. Nothing in our projects reads one on a commit today. The Solution does.

## Related requests
Jordan said yes in the same thread to his 12-17 process coming back whole. The context engineer writes it into these same files, and this rule then asks for that yes.

## Problem
An agent changes how every agent works by committing a Pipeline file, and the commit lands without Jordan seeing it. On 12-17 the dotfiles agent dropped his Design stage on Jarvis's accept alone, and on 12-26 a merge folded shaping into /write-design under one line of a Proposal. Each costs Jordan a process he designed, and hours of work done the wrong way before he finds it.

## Why
Jordan decides how we work. With the rule, a change to it reaches the repository only with the post where he decided it.

## Goal
none

## Current state
An agent commits any change to a Pipeline file. `require-typed-commit-subjects` reads the message of each `git commit` an agent runs, and no rule reads which files a commit changes.

## Root cause
**Cause:** the 12-17 rewrite landed on Jarvis's accept, out of Jordan's inbox, and the 12-26 merge moved shaping under one line of a Proposal.
**Root cause:** nobody ever decided where Jordan's decisions on how we work stand, or who may change them. They stood only as Prompt text, which any agent rewrote with Jarvis's accept.
**Decided by:** Jordan, because how we work is his.

## Solution
Every commit an agent makes that changes a Pipeline file needs a line `Approved: <post>`. A rulebook rule reads that post on the Board and refuses the commit unless Jordan wrote it.

## Ways
- Rule on the agent's `git commit` command: stops agents, leaves Jordan's own commits alone, works in every worktree. Chosen.
- A commit-msg git hook: also stops Jordan's own commits, and runs only where `core.hooksPath` points at it. Not chosen.
- Reading the post's words for a yes: guesses what he meant. Not chosen, because Jordan writing the post is the fact the rule needs, and the agent names which post.

## User's perspective
Jordan finds each Pipeline change in the repository with the post where he said yes to it. He commits his own changes as before.

## UX
An agent commits a change to /board without the line:

```text
$ git commit -m "feat: work runs as shape up, from shaping to release, with one plan"
Refused: this commit changes the Pipeline (packages/agents/skills/board/SKILL.md).
The Pipeline is Jordan's. Add "Approved: <post>" with the post where he said yes.
```

It adds a line `Approved: <the post>`, naming the post Jordan wrote, and the commit goes through. A post by anybody else is refused with its author's name. Jordan asked for this refusal. UX.md: none.

## Architecture
```mermaid
flowchart TB
  agent["An agent runs git commit"] --> rule["require-approval-on-pipeline-commits"]
  rule -->|files the commit changes| git["git, in the command's folder"]
  rule -->|the Approved post| board["Board.thread"]
```

The rule `global/commands/require-approval-on-pipeline-commits` covers `@command`, so it judges only agents. For each `git commit` it takes the files the commit changes: the staged ones, the ones an earlier `git add` in the same command names, and with `-a` every changed tracked file. For `packages/claude/CLAUDE.md` it compares the two sections with the commit's parent, so the rest of that file stays free. It reads `Approved:` from the message as `commitMessages` gives it, asks the Board for the thread of that post, and passes when the post's author is the person.

The check refuses agents a commit of a Pipeline change without Jordan's post. The case someone hit: the 12-17 rewrite of the Design stage.

1. It copies GitHub's CODEOWNERS with required review whole: owned paths, and a change to them needs the owner's approval.
2. Rulebook's Precedent, ESLint rules run on every action, still holds: this is one more script rule.
3. The work needs two facts: which files are the Pipeline, stored once in the rule, and Jordan's yes, stored once as his post on the Board. The commit names the post, and the rule reads it.
4. Today's Architecture supports it: rules already read commit messages and ask the Board.
5. The one call for the agent is `git commit` with the line. Nothing else changes.

No data moves, and no Decision changes.

## Rulebook, `packages/rulebook`
### Capabilities
```diff
 - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
 - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
 - An agent can have a git command refused when it would throw away another agent's work.
 - An orchestrator can force push, and have a builder's force push refused unless it pushes the builder's own thread branch.
 - An agent can have a delete refused outside the folders agents may clean.
 - An agent can delete its temporary folders on another computer it tests on.
 - An agent can have a command refused when it only waits.
 - An agent can have a commit refused when its message has the wrong shape or credits Claude.
 - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
 - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
 - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
 - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
 - A reviewer can send work back to build when its Proof falls short.
 - An orchestrator can move a release to build once every thread it ships is approved and finished.
 - An agent can have a release refused when it ships work nobody finished checking.
 - An orchestrator can change how its project releases in its own repository, and have the release still checked.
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
 - An agent can edit code that launches a browser with a Python script.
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
+- An agent can have a commit refused when it changes the Pipeline without a post where Jordan said yes.
```
### Precedent
ESLint, as `packages/rulebook` copies it: each check is one rule. The rule itself copies GitHub's CODEOWNERS required review.
### API
none
### Depends on
- the Board, through `Board.thread`
- git

## Related work
Decisions: none
Designs: none
Other projects: none

## Overlaps
none

## Verification
`packages/rulebook/tests/pipeline-approvals.sh` builds a scratch repository with the Pipeline's paths, and runs `rulebook check --command` on its commits. It expects:
- a staged change to `packages/agents/skills/board/SKILL.md` without the line: refused
- the same with a post of an agent's: refused, naming the agent
- the same with a post of Jordan's: passes
- `git add` and `git commit` in one command, without the line: refused
- a change to another section of `packages/claude/CLAUDE.md`: passes
- a change to its `# Who decides` section: refused

## Done when
- An agent's commit that changes a Pipeline file is refused without an `Approved:` line naming a post Jordan wrote, and passes with one: `zsh packages/rulebook/tests/pipeline-approvals.sh`.
- A commit that changes only other files passes: the same test.

## Revisions
1. First revision.
