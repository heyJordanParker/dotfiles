# B: Each release is a milestone its threads are labeled into

## From nothing

- A thread is finished when its commits are on the development branch with an accepted proof. git and the Board's `verdict` own that, as today.
- A release is one version of one project: the commits since its last version. git owns the range, the project's release program how it goes out.
- Which threads a release ships follows from that range, through each commit's `Part of @<thread>`.
- Whether a thread is out to Users is a fact of its release, so the thread only points at its release.

## Precedent: GitHub's Milestones with its Releases

- An issue closes when its pull request merges into the default branch: "When you merge a linked pull request into the default branch of a repository, its linked issue is automatically closed." Closed means merged, not released.
- A milestone groups the issues of one version. An issue holds at most one, and its page shows a due date, a completion percentage, and its open and closed issues.
- A release is a tag with notes. "Generate release notes" lists every pull request merged since the previous tag, the maintainer checks it holds "all (and only)" what ships, and publishes. Closing the milestone marks the version out.

Copied whole: a thread completes at its push as finished, a release thread is milestone and notes in one, each thread it ships holds one `release` label pointing at it, and the release completes when Users have the version. GitHub keeps the list on the issue's field, so `Ships:` goes and the label holds it once.

## Parts

| Part | Mechanism | Builds on |
|---|---|---|
| B1 | A sixth label, `release=<release thread>`, which a thread holds once and only from the release that ships it, as `goal=<thread>` points at its goal | `packages/agents/skills/board/SKILL.md` labels, `packages/agents/skills/goal/SKILL.md`; cmod's Board unchanged, its labels are generic |
| B2 | The release thread: one per version in its project's channel, opened by the orchestrator, at `build` while its version is built and used, at `verify` while it is published, completed once Users have it. Its first post holds the notes Users read. What it ships is `cmod board read <channel> --label release=<id>`, the milestone's page | `board/SKILL.md`, a new "IF you release" step; `cmod board read --label`, which lists completed threads today |
| B3 | `shipped(read)` reads the threads labeled `release=<id>` through a new `threadsLabeled(channel, label)` beside `threadsAt`, instead of parsing `Ships:`. `releaseLack` keeps its two checks: each labeled thread approved and completed, and each commit since the last version naming a labeled thread. Its refusal lists each thread the range holds without the label, with `cmod board label <thread> release=<id>`, as GitHub's generated notes list the range | `packages/rulebook/lib/verdicts.ts`, `packages/rulebook/lib/board.ts`; called unchanged by `rules/commands/require-release-threads.ts`, `require-accepted-verdicts-on-board-builds`, and `packages/bin/board-check` |
| B4 | Pipeline: step 7 ends with "completes the thread as finished". A new step 8, Release, owned by the orchestrator with its project's own release program: it opens the release thread, labels each finished thread since the last version, uses the build and checks every UX line, publishes, and completes the release. The Architect tries each user-facing change from the release thread | `packages/claude/CLAUDE.md` Pipeline, `build/SKILL.md` line 52, `check-proof/SKILL.md` line 23, `board/SKILL.md` "IF the work is finished" |
| B5 → B2 | The flow numbers count completed release threads as "Releases per day", and every other completion as "Finished per day" | ⚠️ the project manager's flow numbers: no file in `packages/` or `~/.claude/agents` holds "Releases per day" |

E = B1 + B2 + B3 + B4 + B5.

## Our projects

- Kept: `require-accepted-proofs-behind-pushes`, `board-check release <commit>`, the release check on a push to `production`, and the wait on another project's tag in `board/SKILL.md`.
- Gone: the `Ships:` line and its parser, and PHP#'s hand list of parts of open threads, since a part is its own thread and completes on its own.

## Requirements

- **R0 yes.** A completed thread with no `release` label is only finished. One labeled with an open release is going out, and one whose release is completed is out. A completed thread still reads done, as a closed GitHub issue does, so B4 and B5 make "done" mean finished everywhere.
- **R1 yes.** Each release is a thread with its stage and its list (B2), and step 8 of the Pipeline (B4).
- **R2 yes.** No step ships a thread: completion means finished, only a release thread publishes, and no number counts a thread as a release (B5).
- **R3 yes.** One release thread holds many threads, and each project releases through its own program, which calls `board-check`.
- **R4 yes.** The development push still needs a proof accepted after the last commit.
- **R5 yes.** Threads land on the development branch, and only a published release moves `production`, which `require-release-threads` checks.
- **R6 yes.** The proof comes before the push, the UX check at the release's `build`, and `board-check` before publishing.
- **R7 yes.** Each state is true when set: a pushed thread is finished, and its label comes from the release that takes it, before publishing. Nothing touches a thread after a release, so no `board-ship`.
- **R8 yes.** One new name, `release`, the release thread's own word, and no new command. `Ships:` goes, so a release lists its threads one way. `board-check` keeps its name, which he may judge too.
- **R9 yes.** The orchestrator uses the build and checks every UX line before publishing (B4), and the Architect tries each user-facing change once it is out.
- **R10 yes.** The wait on another project's tag, each repository's release program with its check, and the refusal of unchecked work all stay, the last two reading the label (B3).
