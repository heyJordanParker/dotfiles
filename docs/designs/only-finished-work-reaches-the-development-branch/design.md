# Only finished work reaches the development branch

## Request
> 1. a worktree builds feature to COMPLETION & to a READY TO RELEASE STATE
> 2. then this goes to master
> 3. master literally only gets complete work
> propose how
> <cite>Jordan, 12-27</cite>

> agents CAN push after their checks pass, not SHOULD
> also agents should always push to their own worktree's branch, not directly to main
> once their work is done, verified, and ready for release, THEN they merge/rebase to master (we pick one or allow both) and THEN master gets fast forwarded
> then they switch to the next task
> the main branch is for work we thinks is ready (we still have release verification but we shouldn't be cherry picking shit & doing complex stuff like that; this is the most basic process I gave you)
> <cite>Jordan, 12-27</cite>

The list, in his words:
1. Each thread is built to the end in its own worktree, on that worktree's branch.
2. A push of that branch is allowed once its checks pass, never required.
3. No build is pushed straight to the development branch, `master` or `main`.
4. "done, verified, and ready" means proved by the builder and accepted by /check-proof.
5. The builder then rebases its branch on the development branch. Rebase is the one way picked, because a fast-forward needs it.
6. The development branch moves by fast-forward only.
7. The builder takes its next thread after that.
8. No commit of an open thread stands on the development branch.
9. A release still runs its checks, and cherry-picks nothing.

## Related requests
> why isn't committed work on the main branch ready?
> <cite>Jordan, 12-27</cite>

> how the F*CK does my process let agents push unfinished code to main?
> <cite>Jordan, 12-27</cite>

## Problem
PHP# holds 591 commits of open threads on `master`, and cmod-claude-code holds unfinished Settings and History screens on `main`. So releases cherry-pick finished threads, and git stops where they share a file, as at `CHANGELOG.md` in 9 of 10 cmod-claude-code releases.

### Cause
1. Jordan found releases cherry-picking from the development branch, in the thread "Each fix writes in the changelog, so an agent that releases merges it by hand".
2. `rules/collaboration.md` says "Push your work to the development branch yourself, after its checks pass", and /build says "push to the development branch without waiting for anyone". The push check asks only for an accepted design.
3. So the Pipeline's release paragraph lets a release name open threads it holds parts of, and `rules/collaboration.md` cherry-picks late fixes.

**Root cause:** the shared instructions make a passing suite the gate to the development branch, never a finished thread.
**Also causes:** the changelog conflicts above, and the release check that refused every PHP# release.
**Proof:** the lines quoted, PHP#'s count, and cmod-claude-code's release record.
**Decided by:** the project manager.

## Why
Every version Jordan reads is finished work, and every agent starts from work that runs.

## Goal
none

## Current state
A builder pushes each tested commit to the development branch, the orchestrator checks the proof later, and a release cherry-picks the finished threads. The push check finds a commit's thread by the `Part of` line in its message, so a commit with no such line passes. /check-proof leaves no record a check can read.

## Solution
A thread is built to the end on a branch named after the thread. /check-proof ends with a label, `verdict=accepted`, which the Board keeps with its author and time. Then the builder rebases the branch on the development branch, fast-forwards the development branch, and takes the next thread. The push check refuses every other push to the development branch, and reads no message, post, or reply to decide. A release ships the development branch whole.

## Ways
- GitHub Flow with rebase and fast-forward: yes at lines 1 to 9.
- GitHub Flow with merge commits: no at line 6.
- Feature flags on the trunk: no at lines 3 and 8.
- Today's way: no at lines 3, 8, and 9.

No fresh agents worked out ways, because Jordan ordered no subagents.

## User's perspective
A builder pushes only its own branch until its thread is accepted. Nobody cherry-picks. Nobody gives anything up.

## UX
none

## Architecture
```mermaid
flowchart LR
  b["Builder's worktree branch"] -->|before: each tested commit| dev["Development branch"]
  b -->|after: /check-proof accepts, rebase, fast-forward| dev
  r["Release, with its checks"] -->|after: tags it whole| dev
```

- The builder owns its branch, and moves the development branch only by fast-forward, after the accept. A refused fast-forward means it moved, so the builder rebases again.
- The orchestrator checks the proof on the branch, and builds nothing in the root folder.
- A release tags the development branch, and `Ships:` lists every thread in it.

The push check runs on every `git push` an agent makes, and decides from four facts:
1. The pushed ref is the development branch. A push of any other ref passes.
2. The pushed commit is the tip of a local branch named after a thread, such as `th_abc123`. A push from any other branch is refused, so a commit that belongs to no thread never reaches the development branch.
3. That thread holds `stage=verify` and `verdict=accepted`, and the orchestrator set the verdict, never the builder. The Board records who set each label.
4. Every commit the push adds was written before that verdict. A rebase keeps those times, so a rebase passes, and new work after the accept is refused until /check-proof accepts again.

Jordan's own pushes pass, because the check runs on agents' calls.

Other checks:
- The force-push rule lets a builder force push its own thread branch, which a rebase needs.
- The release check drops its open-thread clause.

Each orchestrator finishes or reverts the open threads' commits on its development branch today. Nothing released changes. No Decision changes.

## Shared Prompts, `packages/claude`
### Capabilities
```diff title="packages/claude/CLAUDE.md"
- 5. **Build.** A builder builds the accepted design with /build, proves it, and pushes it.
- 6. **Check.** The orchestrator checks the proof with /check-proof, and closes the thread.
+ 5. **Build.** A builder builds the accepted design with /build on its worktree's branch, and proves it.
+ 6. **Check.** The orchestrator checks the proof with /check-proof. Once it accepts, the builder rebases on the development branch, fast-forwards it, and closes the thread.
- ... and names each open thread with a part in it: that part is out of Users' reach, or finished and useful now.
+ A release ships the development branch whole.
```
```diff title="packages/claude/rules/collaboration.md"
- a late fix the release needs is cherry-picked onto its branch.
+ a late fix is a thread of its own, and the next release ships it.
- Push your work to the development branch yourself, after its checks pass
+ Push your worktree's branch whenever its checks pass, and fast-forward the development branch once /check-proof accepts the thread
```
```diff title="packages/claude/skills/build/SKILL.md"
- ## 6. Commit with /commit, and push to the development branch without waiting for anyone
+ ## 6. Commit with /commit on your worktree's branch, and push that branch if you want
+ ## 8. Once /check-proof accepts, rebase, fast-forward the development branch, and take the next thread
```
```diff title="packages/claude/skills/check-proof/SKILL.md"
+ ## Record the verdict as a label
+ Accept with `cmod board label <thread> verdict=accepted`, or send it back with `verdict=rejected`
+ and the misses in a reply. The push check reads only this label.
```
### Precedent
GitHub Flow with "Rebase and merge". Deviation: no pull requests, so the review is /check-proof.
### API
none
### Depends on
the rulebook

## Rulebook, `packages/rulebook`
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
  - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
  - An agent can have a git command refused when it would throw away another agent's work.
- - An orchestrator can force push, and have a builder's force push refused.
+ - An orchestrator can force push, and have a builder's force push refused unless it pushes the builder's own thread branch.
  - An agent can have a delete refused outside the folders agents may clean.
  - An agent can delete its temporary folders on another computer it tests on.
  - An agent can have a command refused when it only waits.
  - An agent can have a commit refused when its message has the wrong shape or credits Claude.
  - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
  - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
  - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
- - An agent can have a push to the development branch refused when it builds a design nobody accepted.
+ - An agent can have a push to the development branch refused unless it comes from a thread's branch whose orchestrator accepted the proof after its last commit.
  - A reviewer can send work back to build when its Proof falls short.
  - An orchestrator can move a release to build once every thread it ships is approved and finished.
- - An orchestrator can release the finished part of a thread that is still open, once the release's first post names that thread.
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
GitHub's branch protection.
### API
The push, force-push, and release rules change as above.
### Depends on
`lib/verdicts.ts`

## Related work
Decisions: none
Designs: [a-push-waits-for-its-design](/Users/jordan/dotfiles/docs/designs/a-push-waits-for-its-design/design.md), whose check this widens to an accepted proof.
Other projects: each orchestrator changes its own release steps. PHP# moves its land run onto the thread's branch. copium, Dent, and cmod-web-ui move builds to worktree branches. cmod-herdr-ui, anyhost, rulebook, and oneclaude drop their cherry-picks. cmod-claude-code already works this way.

## Overlaps
none

## Verification
- `packages/rulebook/tests/pushed-builds.sh` refuses a push from a branch that names no thread, a thread at verify with no verdict, a verdict the builder set, and a commit written after the accept. It passes the accepted thread's branch, also after a rebase.
- /improve-instructions reruns a builder: it never pushes the development branch before the accept.
- `git log <last version>..<development branch>` names no open thread, in each project.

## Done when
- No development branch holds a commit of an open thread.
- Each project's next release is its development branch tagged.

## Revisions
- 2: the push check decides from the branch name, the Board's verdict label with its author, and commit times, and reads no commit message. /check-proof records its verdict as that label. Refused in 1: a commit with no `Part of` line passed, and /check-proof left no record.
- 1: first version.
