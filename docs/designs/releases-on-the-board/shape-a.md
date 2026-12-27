# A: The next release is always open, and each thread joins it at its push

## What has to be true

- A thread is finished once its proof is accepted and its commits are on the development branch.
- A release is one version of one project, with a state: open, being checked, or out.
- Which release ships a thread is one fact, set once, at the push. A release ships the development branch whole, so it is the project's one open release.
- A thread is out to Users exactly when its release is out. It is read from the release, never written on the thread.

## Precedent: Jira's versions, as a Kanban board releases them

In Jira Cloud a version exists before it ships, as Unreleased, and each work item names it in its Fix version field. Done is the item's status and Released the version's, so an item reads released only through its version. The Releases page lists each version with its items and their progress. The release manager checks it ("work items finished, code merged, builds passing, any warnings addressed"), selects Release on the version, and enters the date. "Work items will disappear from the board once all their fix versions have been released", because the board filters on the version: releasing writes nothing to the items. ([Release a version](https://support.atlassian.com/jira-software-cloud/docs/release-a-version-in-your-classic-project/), [Releasing a Version (Kanban)](https://confluence.atlassian.com/agile065/jira-agile-user-s-guide/releasing-a-version-kanban))

Our words: **finished** (Done), **release** (Fix version), **open** and **out** (Unreleased and Released).

## Parts

| Part | Mechanism | Builds on |
|---|---|---|
| A1 | A sixth thread label, `release=<release thread>`, as Jira's Fix version, built like `goal=`. `cmod board read <channel> --label release=<id>` lists what a release ships | `packages/agents/skills/board/SKILL.md` (labels), `packages/rulebook/rules/commands/require-board-label-keys.ts` |
| A2 | Each project that releases has one open release thread at all times, at `stage=build`: Jira's next Unreleased version. The orchestrator opens the next one in the same step in which it completes the current one | Pipeline release paragraph in `packages/claude/CLAUDE.md`, and today's release thread minus its typed `Ships:` |
| A3 | The push to the development branch is refused unless the thread carries `release=` naming its channel's open release thread. The builder labels it, pushes, and completes it with "Finished, ships with @<release>" | `packages/rulebook/rules/commands/require-accepted-proofs-behind-pushes.ts`, `landing()` in `lib/releases.ts`, Pipeline step 7, `packages/agents/skills/build/SKILL.md` |
| A4 | The release check reads what a release ships from A1 in place of the `Ships:` text, and refuses as today: an unfinished thread, or a commit since the last version that no labeled thread names | `shipped()` and `releaseThread()` in `packages/rulebook/lib/verdicts.ts`, `require-release-threads.ts`, `require-accepted-verdicts-on-board-builds.ts`, `lib/causes.ts`, `packages/bin/board-check` |
| A5 | A release moves from `build` to `verify` when its orchestrator freezes the batch: it uses every labeled change, checks every UX line, writes the release notes in the first post from A1's list, and runs the project's own release program, whose first step is `board-check release <commit>`. Completing the release is the release: production holds its commit, and its last reply tags @[person] with each user-facing change to try, `#report` | `packages/agents/skills/board/SKILL.md`, each project's release program, its CLAUDE.md |
| A6 | The flow numbers count a release when a release thread completes, and count other completions as finished threads | `~/Developer/parkerlabs/.claude/skills/flow-numbers/flow-numbers.ts`, lines 117 to 203 |
| A7 | The Pipeline says it: step 7 lands a thread in its project's open release and completes it as finished. A release is its own step after the threads, with its own owner and checks | `packages/claude/CLAUDE.md`, sections Pipeline and Who decides |

⚠️ The Board draws a label's value as plain text, not as a thread's chip (`cli/src/board/labels.ts` in cmod takes chips only from post text). A thread shows its release through the chip in its completion post. I have not checked whether that chip shows the release's state.

dotfiles has no production branch or version tag, so its push stays its release.

## Requirements

- **R0 Yes.** Each project's open release lists everything finished and not out, and each completed release lists what is out. A thread reads "Finished, ships with @<release>" (see the ⚠️).
- **R1 Yes.** A release has its own thread and stages (A2, A5) and its own Pipeline step (A7).
- **R2 Yes.** No step equates a thread with a release: a thread ends at the push as finished (A3), only a release goes out (A5), and the flow numbers stop counting threads as releases (A6).
- **R3 Yes.** A release batches every thread since the last version, and goes out by its project's own release program (A5).
- **R4 Yes.** Step 6 and the proof check before the push stay. A3 adds only the label.
- **R5 Yes.** Threads land on development, and only a release moves production (A5).
- **R6 Yes.** The release's checks run at `verify`, before production moves (A5).
- **R7 Yes.** The thread gets its release at the push, and A3 refuses the push without it. After the release nothing writes to any thread, because "out" is the release's state, as in Jira (A1, A5).
- **R8 Yes.** No new command. The new names, `release`, finished, and out, are Jira's.
- **R9 Yes.** The orchestrator uses the batch and checks every UX line at `verify`, and the release's last reply sends Jordan each user-facing change to try (A5).
- **R10 Yes.** The wait for another project's release stays the release thread's block by check (board skill). `board-check release` stays in each project's own release program, and A4 keeps both of today's refusals.
