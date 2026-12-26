---
name: improve-instructions
description: Improve what agents are told, by rerunning real situations where they failed or did well on a changed version. Use when the Architect's corrections show agents get something wrong, when a new model comes out, and before any change to the instructions is released.
---

# Improve the instructions

The cases remember each correction, and no agent loads them. So the instructions can be rewritten and cut at any time, and the cases show what was lost. Nobody can tell from reading a text how agents will act on it.

## 1. Make the situation a case
Take the thread at `todo` in the channel `instructions`. Its Source holds every case of the fault.

`bin/profile case <the refused post's id>` reads the thread, and writes `evals/cases/<name>/` with the task and conditions drawn from the Architect's words. Each condition has to be true of what he wanted, false of the post he refused, and something the agent could have known. Add `--held` to every third case. You look at those only before a release.

## 2. See it fail
`bin/profile test --case <name>` runs it on the released version and on the text here. Read what the agent wrote, whole, and what it read before it wrote. Find where its thinking left what the Architect wanted, and which line made that natural.

IF the case passes already:
### Change nothing

## 3. Rewrite the text that produces it, with /cc
Change or take out before you add, and make one change at a time.
Never: a line that names the case's situation, or is true only there.

## 4. Compare
`bin/profile test` runs both versions on every case, and on the Proposals he answered. A difference of a few points in one run is chance, so run it again.

IF the change is about what the Architect himself reads:
### Let him vote blind before the release
Rerun posts he refused or corrected, each in its real session, forked at the message before it, once on the old text and once on the new. One artifact shows him each refused post beside its reruns, a page for each, unnamed and in random order. Only the text his votes pick is released.

IF the change helps where it should, and costs nothing elsewhere:
### Try the text again with every line taken out that the cases don't need
The shorter text wins when it does as well.

IF three changes in a row do nothing:
### Go back to step 2, because the idea behind them is wrong

## 5. Release
`bin/profile test --held` runs the cases you kept away.

### Run `rulebook check` in dotfiles, and `rulebook check --skip=agentic` in every other project
Search each for every Skill, file name, or step number that is gone, and read whole what the new version leaves as it was. A new error, or a name that is gone, is corrected before the release, or filed with that project's orchestrator.

IF the new version is no worse there:
### Commit, and run `bin/profile release <version>`
The first number changes when the setup is built differently, the second when agents are told something new, the third for wording. Write what changed and its results in `CHANGELOG.md`, and complete the thread.

IF agents do worse in real work after a release:
### Run `bin/profile rollback` first, and then find out why
