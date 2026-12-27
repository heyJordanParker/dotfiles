# Releases on the Board: Shaping

## Questions

1. Add, remove, refactor, or rewrite? Refactor: a release becomes a thing of its own on the Board and in the Pipeline, and a thread stops standing for a push and a release.
2. Which one system Precedent? Jira's versions as a Kanban board releases them, for the picked shape A.
3. Which project builds the Capability? The Pipeline and its skills are the Context engineer's, rulebook's checks the dotfiles agent's, the Board cmod's, and the flow numbers the project manager's.

## Energy level

Broad: he called it a fundamental issue of the process, and asked for a better proposal.

## Requirements

| R | Requirement | Status | Source |
|---|-------------|--------|--------|
| R0 | Jordan sees on the Board, for each project, which work is out to Users and which is only finished, so no thread reads shipped before a User has it | Core goal | "right now our shape allows for a thread & equated that to a push on master & release, blurring the lines of what's what" (12-27) |
| R1 | A release is reflected on the Board and in the process | Must-have | "releases should be, in some shape, reflected on the board and in our process." (12-27) |
| R2 | No thread is assumed shippable on its own, and no step of the process makes it so | Must-have | "we're assuming threads are shippable individually & our processes reinforce that" (12-27) |
| R3 | Releases run in batches, each with its own process and validation, which can differ per project | Must-have | "Releases are in batches & have their own process & validation. Often project dependend." (12-22) |
| R4 | A feature is built to completion and to a ready-to-release state in its worktree, and only then goes to master, which holds only complete work | Must-have | "1. a worktree builds feature to COMPLETION & to a READY TO RELEASE STATE 2. then this goes to master 3. master literally only gets complete work" (12-27) |
| R5 | Development happens on the development branch, and production on the production branch | Must-have | "the development branch is where DEVELOPMENT should happen. the PRODUCTION branch is where production should happen." (12-22) |
| R6 | Every check runs before the release, none after | Must-have | "Why the fuck are checks done or planned for AFTER release? That is absurd process wise." (12-22) |
| R7 | The process makes the right state from the start, and no agent repairs a wrong state after the fact | Must-have | "this isn't fixed by an agent "fixing" the bad state every time. it's fixed by shifting left" (12-27) |
| R8 | Every name and command is clear, and one of its kind | Must-have | "what is "board-ship"? and since when do we have such a poorly named CLI?" (12-27) |
| R9 | The orchestrator releases, and uses the work and checks every UX line first; Jordan tries a user-facing change once it is out | Must-have | his 12-17 table: "release, Orchestrator, Uses it, checks every UX line, releases" and "closed, Jordan, Tries it, user-facing products only" |
| R10 | Users keep what they have today: a release can wait for another project's release, can be changed per project in its own repository and stay checked, and is refused when it ships work nobody finished checking | Must-have | dotfiles' `packages/agents/Capabilities.md` line 79, `packages/rulebook/Capabilities.md` lines 17 to 19 |

## Boundaries

- X1: No R without a quoted source, so no Capability nobody asked for.
- X2: No R for a case nobody ever hit.
- X3: The R list of the picked shape is frozen, and a change to it starts here.
- X4: The simplest shape that passes every R wins.
- X5: Every UX R passes the principle that only excellent UX ships.
- X6: The fit check names the Problem the request solves.
- X7: No command that closes or fixes threads after the fact, such as `board-ship`.

## Shapes

- A: The next release is always open, and each thread joins it at its push. Jira's versions. Whole in [shape-a.md](shape-a.md).
- B: Each release is a milestone its threads are labeled into. GitHub's Milestones and Releases. Whole in [shape-b.md](shape-b.md).
- C, the Context engineer's own sketch, copied Jira's Fix Version too, and came out as A, so it stands in A.

## Fit check

Problem: a thread stands for its push and its release at once, because the Board and the Pipeline have no release.

| R | Requirement, in full | Status | CURRENT | A | B |
|---|----------------------|--------|:-------:|:-:|:-:|
| R0 | Jordan sees which work is out to Users and which only finished | Core goal | ❌ | ✅ | ✅ |
| R1 | A release is reflected on the Board and in the process | Must-have | ❌ | ✅ | ✅ |
| R2 | No thread is assumed shippable on its own | Must-have | ❌ | ✅ | ✅ |
| R3 | Releases run in batches, by each project's own process | Must-have | ✅ | ✅ | ✅ |
| R4 | Master holds only complete work | Must-have | ✅ | ✅ | ✅ |
| R5 | Development on the development branch, production on the production branch | Must-have | ✅ | ✅ | ✅ |
| R6 | Every check runs before the release | Must-have | ✅ | ✅ | ✅ |
| R7 | The right state from the start, no repair after | Must-have | ❌ | ✅ | ❌ |
| R8 | Clear names, one of each | Must-have | ❌ | ✅ | ✅ |
| R9 | The orchestrator uses and checks before releasing, Jordan tries after | Must-have | ❌ | ✅ | ✅ |
| R10 | Users keep today's release capabilities | Must-have | ✅ | ✅ | ✅ |

Notes:
- CURRENT fails R0, R1, R2, and R9 by the cause: a thread's close stands for its release, and no step of the Pipeline releases. It fails R7 by `board-ship`, which would close threads after the fact, and R8 by the same name.
- B fails R7: the orchestrator labels each finished thread at release time, and rulebook's refusal lists the threads it missed for it to label. That is an agent setting a thread's state after the fact, each release. A sets the label at the push, and rulebook refuses a push without it.
- A's flag on how a thread shows its release: the Board draws a chip with the thread's title only (`core/src/references.ts` in cmod), and a label's value as text. So Jordan reads what is out from the release threads, each listing its threads, and a thread names its release in its completion post. That gives R0 without a change to cmod, which waits for its rewrite.

A is picked.

Revision 3 of the design keeps A, with each thread waiting at `release` until its version is out, from Jarvis's review: a thread completed at its push still read done while no User had it.
