# A project changes how it releases in its own repository, and the release is still checked

## Request
none. Three orchestrators hit the fault, and Jarvis accepted it as a Problem to solve.

What has to hold:
1. A project changes its release, and the check follows with no change in dotfiles.
2. The shared check names no project.
3. An unfinished release is refused before it starts, and a finished one passes, in all 13 projects.
4. A rehearsal, a rollback, and a test install pass.
5. A release Jordan types himself passes.
6. It works on every computer that releases.
7. A project can't stop asking unnoticed.

## Related requests
> why the fuck are we adding bespoke checks & hacks?
> we should get the BASIC tooling correct
> <cite>Jordan, 12-22</cite>

> master literally only gets complete work
> <cite>Jordan, 12-27</cite>

## Problem
An orchestrator releases its project, and our check judges that from a copy of the release command in dotfiles. A wrong copy refuses finished work or lets anything through:
- PHP#'s builds went unchecked from 12-23 to 12-26, and a finished urgent release was refused on 12-26.
- An install into a test Herdr was refused as a release.
- PHP# now releases with `sharp/bin/release <run>`. The copy doesn't know it, so every PHP# release has gone unchecked since 12-26.

## Why
An orchestrator's release is judged by what it ships, also on the day its command changes.

## Goal
none

## Current state
The rulebook reads each typed command, compares it with four projects' commands, and works out the commit from its words.

## Root cause
1. PHP# changed its release script on 12-26, and the check stopped seeing its releases.
2. The check finds a release by a copy of the project's command in `lib/releases.ts`.
3. `cmod publish` is the same everywhere, so projects that release another way were added as lines there.

**Root cause:** [the change of 12-23](https://github.com/heyJordanParker/dotfiles/commit/12201e6) puts what only a project knows about its release into the shared check.
**Also causes:** nine changes of that file since 12-23.
**Proof:** given `sharp/bin/release 52043420576`, today's code answers that nothing is released. With the question asked by the script, the check runs, also from `sh -c` and from a program.
**Decided by:** dotfiles

## Solution
The program that releases asks the check as its first step, with the commit it is about to ship. The check, `board-check`, knows the Board and Git, and no project. The copies go. The push check, which no project can change, refuses a thread that takes that step out.

## Ways
A: the release asks. B: each project describes its commands in a file of its own. C: one Git hook for all repositories.

| What has to hold | A | B | C |
|---|---|---|---|
| 1. The check follows the project | yes | no | no |
| 2. No project named | yes | yes | yes |
| 3. Refused before it starts | yes | yes | no |
| 4. Rehearsals pass | yes | yes | no |
| 5. Jordan's own passes | yes | yes | yes |
| 6. Every computer | yes | yes | no |
| 7. Can't stop unnoticed | with the push check | no | yes |

- B, line 1: the description stands beside the program and goes stale the same way.
- C, lines 1 and 3: `dnt deploy` and Herdr's install push nothing.
- C, line 4: in a trial, the hook refused `git push --dry-run`.
- C, line 6: it needs Git 2.54. devbox has 2.43, and mac-studio 2.52.

Two fresh agents each worked out a way. Both reached A, with C for pushes.

## User's perspective
An orchestrator changes its release script and asks dotfiles for nothing. Its refused release still says which thread or commit is missing. Nobody gives anything up.

## UX
none

## Architecture
```mermaid
flowchart TB
  subgraph before [Before]
    c1["Typed command"] --> r1["Rulebook: copies of 4 projects' commands, a list of 13 projects"] --> b1["Board"]
  end
  subgraph after [After]
    p2["The project's release program: knows its commit"] -->|"NEW board-check release commit"| k2["Shared check: names no project"]
    g2["git push, cmod publish, GitHub's merge call"] --> r2["Rulebook"] --> k2
    k2 --> b2["Board: the release thread"]
  end
```
A project owns what its release is. The shared check owns whether a commit may ship. `git push`, `cmod publish`, and GitHub's merge call mean the same in every project, so the rulebook judges those.

### What a project can't remove
- **The development branch takes only finished threads.** The push check judges that from outside the project. A release ships that branch, so also one that asks nothing ships accepted work.
- **Nine of the 13 projects release with `git push` or `cmod publish`.** The rulebook judges those as today.
- **PHP#, Dent, constructor, and cmod-herdr-ui release with a program of their own.** The push check refuses a thread that leaves fewer `board-check release` calls in the project than the development branch has. In a trial it refused a dropped line and a new script without one, and passed a renamed script and a new one that asks. It took 0.08 processor seconds on 50 commits of PHP#.
- **Not covered:** an agent that runs the tool under the program by hand, such as `kamal deploy --skip-hooks`, with a commit the development branch doesn't hold. Today's check misses that too when a script runs it.

### How PHP# lands
PHP# can't fast-forward `master`. GitHub takes only a commit whose checks passed, the fastest of its last 11 passed runs took 21 minutes, and 20 threads merged on 12-26, so a rebased branch is behind again before it is checked. It keeps GitHub's merge call, which merges the checked branch. The builder types the call that `sharp/bin/land` prints, in place of `sharp/bin/merge`. The push check reads its branch and judges it as it judges a push. So `board-check` needs no call for landing.

### The parts

- `packages/bin/board-check` is new. It takes the project from the repository, prints what is missing, and exits 1, which ends a script. It judges only a command that carries the mark our Hook sets on agents' commands, so Jordan's own pass.
- The release judgment moves from the rule to `lib/verdicts.ts`, and the rule and `board-check` both call it.
- `DEPLOYS`, `RELEASES_FINISHED_WORK_ALONE`, and the lines that read `sharp/bin/merge` go. A project releases when it has a Board channel, and a `production` branch or a `v*` tag. That gives the 13 of today and `claude-roles`, and leaves out dotfiles.
- A session started before the Hook shipped carries no mark, and a reload doesn't give it one. Only the orchestrators of PHP#, Dent, constructor, and cmod-herdr-ui need it, because they run those programs. Each is restarted between two turns, when its thread for this change reaches it. Its project's copy stays in dotfiles until then. No builder is restarted, and no session Jordan opened.

It refuses an agent whose release has no release thread, or ships an unfinished thread or an unnamed commit. That is today's refusal, and PHP#'s release of 12-26 is the case that slipped by.

1. One Precedent: Kamal's hooks. The release tool runs the project's own step, and a failure aborts the release.
2. The rulebook keeps its Precedent.
3. The facts are the commit, which the release program holds, and the finished threads, which the Board holds.
4. Today's Architecture works around the first fact by guessing it from text.
5. One action, `release`.

A trial on five repositories took 0.1 to 1.5 seconds and 0.02 to 0.04 processor seconds for each release. Other commands lose a comparison and gain nothing.

## Rulebook, `packages/rulebook`
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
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
+ - An orchestrator can change how its project releases in its own repository, and have the release still checked.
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
```
### Precedent
Kamal's hooks for a release. GitHub's branch protection for a push, as today.
### API
```diff
+ board-check release <commit>
```
### Depends on
cmod's Board, and Git

## Related work
Decisions: none
Designs: [only finished work reaches the development branch](/Users/jordan/dotfiles/docs/designs/only-finished-work-reaches-the-development-branch/design.md), whose push check stays. The design "an agent deletes its own temporary files" gives the mark.
Other projects:
- PHP#: `sharp/bin/release` asks once it knows the commit. `sharp/bin/land` prints GitHub's merge call and still names the files that conflict, and `sharp/bin/merge` goes. Its own rule refuses `gh workflow run release.yml` typed by hand.
- Dent: `dnt deploy` asks for production, after `--check` and `--rollback` have left.
- constructor: `.kamal/hooks/pre-deploy` asks unless `KAMAL_COMMAND` is `rollback`. So does its deploy script, which boots without that hook. That script is in no commit today, so constructor commits it first.
- cmod-herdr-ui: `setup/install.ts` asks unless `HERDR_APP_HOME` is under `/tmp`.

Each copy leaves dotfiles once its project asks.

## Overlaps
How a project releases was held by dotfiles and the project. The project owns it.

## Verification
- `packages/rulebook/tests/release-threads.sh` runs each case of today against `board-check`, `git push`, and `cmod publish`, with the same answers.
- In a copy of each of the four projects, its release program stops at an unfinished release, before its first change, and goes on at a finished one, a rehearsal, and a rollback.

## Done when
- `sharp/bin/release` on a run with an unfinished thread is refused.
- `git grep -nE "php-sharp|dent|constructor|herdr" packages/rulebook/lib/releases.ts` finds nothing.
- PHP# renames its release script in a copy, and the release is still refused.
- A thread that drops the call from a release program is refused at its push to the development branch.
- GitHub's merge call for a thread with no accepted proof is refused.

## Revisions
- 1: the first.
- 2: the push check notices a program that stops asking, `board-check land` is gone, and four orchestrators restart between turns.
