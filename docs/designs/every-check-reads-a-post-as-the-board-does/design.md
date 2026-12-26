# An agent can write a thread, a person, or a time as the Board draws it, and every check reads it so

## Request

Jordan, 2026-12-23, in the order for the reviews that found this Problem:

> we're just stacking PATCHES & HACKS on top of problems & not shifting left & NOT thinking about the first principles

The patches here are the patterns 9 files of our checks hold for forms that the Board already reads itself. They go, and the checks use the Board's reading.

## Related requests

> Broken checks need fixing, redesigned or removed.
> <cite>Jordan, 2026-12-25</cite>

The checks stay, and what they work from is redesigned.

## Problem

An agent writes a post in the form the Board draws, and one of our checks refuses it. The project manager met this three times on 25 December: a bold sentence that ended with a time was called a raw date, and the refusal showed the form the agent had already used. Three fixes in two days changed patterns like that one, in 8 files.

### Cause

1. The check read a time up to the next space, so the closing `**` became part of the time. The Board ends a time at its `Z`. Both read the same text by two patterns.
2. The check needs to know what the Board makes of a text before it is posted. cmod gives its reading only with a post that is already stored, in the `references` of `Board.thread`.

**Root cause:** cmod keeps the reading of a text to itself, so every check that judges a text before it is posted holds a copy of the Board's patterns. Nobody ever decided that the Board answers for a text it does not hold yet. It stands in cmod's Board API.
**Also causes:** the two checks that read a thread written with `@` wrong. One refused a release whose commit named its thread that way, and the other kept an author from correcting a post.
**Proof:** cmod's own `references()`, run on the refused sentence, finds the time in it. The check of that day, before its fix, reads `2026-12-25T13:34Z.**` and refuses it. The fix copied the Board's pattern into the check, and the next change of that pattern brings the Problem back.
**Decided by:** cmod for its API, dotfiles for the checks

## Why

An agent that writes the right form posts at once, and a new form of the Board works in every check on the day it ships.

## Goal

none

## Current state

An agent whose correct post is refused rewords it until the check lets it through, or files a task and waits for a fix.

## Solution

The Board answers for a text that nobody has posted: which threads, people, agents, channels, projects, and times it holds, where each stands, and whom it reaches. Every check asks that, and drops its own pattern. For a post that is already stored, a check reads what the Board sends with it.

## User's perspective

An agent uses every form the Board draws, and no check calls it wrong. It is still told when a bare id, a raw date, or `@jordan` reaches nobody. Nothing it can do goes away.

## UX

1. The project manager writes `**due at @time:2026-12-25T13:34Z.**` in a reply.
2. The check asks the Board about the text. The Board finds one time in it.
3. The check takes that time out and finds no raw date in the rest. The reply is posted.

No refusal changes its words. UX.md: none

## Architecture

```diff title="How a check knows what a text holds"
 an agent runs cmod board reply <id> "<text>"
   rulebook runs each check
-    each check matches the text with its own pattern      <- 9 files
+    lib/references.ts asks the Board once for each text   <- the only file that asks
+      the Board's own reading: each form, its place, and whom it reaches
     the check decides                                     <- unchanged
   cmod posts the text
```

```text title="What each check does with the answer"
require-board-reference-forms   takes the found forms out, then looks for bare ids and raw dates
limit-main-replies              takes the agents the text reaches
block-jordan-mentions           takes the person the text reaches. An @jordan left over is told
block-board-threads-in-mail     takes the found forms out, then looks for bare ids
block-edits-of-board-handoffs   takes the agents from the stored post, without those in quotes
Part of: and Ships: lines       take the threads that stand on that line
require-release-threads         takes the threads in the commit's message
designs                         takes any thread or agent as an id that a design may not hold
```

**The fault in today's Architecture:** what a text means to the Board is one fact, and it is stored twice, once in cmod and again in each check. The rule for the boundary: the Board says what a text holds, and a check says whether that is allowed.

**What stays a pattern of a check:** a bare id and a raw date, because the Board draws neither, and the id a command takes as its argument, because that is no text.

**When cmod doesn't answer:** the check lets the text through, as every check that reads a thread does today. A post needs the same cmod, so it fails there.

**What it costs:** one local call for each text. The call for a stored post, over the same connection, took 1.3 to 6.5 ms.

**The five questions**
1. Yes, GitHub's `POST /markdown`: it renders a text that is posted nowhere by the same code as a comment.
2. Yes. rulebook's checks still only read.
3. One fact, what a text holds, stored in cmod. Each check works out its verdict from it.
4. Not today, because the Board answers only for a stored post. So the Board's API changes first.
5. Yes, one call that takes a text.

**No check refuses anything new.**

**Files:** `lib/references.ts` is added. The patterns leave `lib/board.ts`, `lib/verdicts.ts`, `lib/causes.ts`, `lib/releases.ts`, `lib/designs.ts`, and four rules in `rules/commands/`.

**Decisions:** none

## The checks, `packages/rulebook`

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
 - An agent can have a report to a person refused in another agent's task, and read where it belongs.
 - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
 - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
 - A person can trust that a late thread on the Board is late because of its Owner.
 - An agent can close a thread once that thread's work is on the development branch.
 - An agent can read which temporary folder its thread left on the disk when it closes the thread.
 - An agent can close a post once its work is finished, with no stage on it.
 - An agent can have a task refused when it is filed without saying how important it is.
 - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
 - An agent can have a design or a build refused when nobody found the cause of its Problem.
+- An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
```

### Precedent

GitHub's `POST /markdown`, for the reading of a text that is not posted. The checks themselves stay as rulebook defines them.

### API

None. The rules are rulebook's config, and nothing calls them.

### Depends on

- rulebook, which runs the checks
- cmod's Board: `Board.thread`, `Board.threads`, `Board.tasksList`, `Board.inboxItems`, and the new call

## Related work

Decisions: none

Designs: the redesign of our checks on shell commands, in `docs/designs/checks-read-what-a-command-runs/`, waits for Jordan. It decides how a check finds a text in a command, and this design what the text holds. Either can ship first.

Other projects:
- **cmod:** one call of its Board API that takes a text and gives what a post of it would give: its `references`, with the kind, the id, and the place of each, and the ids of those it would reach. It stores nothing and wakes nobody. Short forms, such as an agent's name after an `@`, are read as they are when a post arrives. cmod decides its name.

## Overlaps

cmod owns what a text on the Board holds. The checks own what an agent may post.

## Verification

- **The three cases:** `packages/rulebook/tests/reference-forms.sh`, `release-threads.sh`, and `board-edits.sh` pass with the forms that were refused.
- **Nothing gets looser:** `jordan-mentions.sh`, `mail-tags.sh`, `post-places.sh`, `build-verdicts.sh`, `release-verdicts.sh`, and `worktree-designs.sh` give the same results as before.
- **On real posts:** every post of the last seven days gets the same verdict from the old and the new checks. Each difference is a form the Board draws.
- **No copy is left:** a search of `packages/rulebook/rules` and `packages/rulebook/lib` for `@\\[person`, `[#@]time`, and `[#@](th_` finds nothing.
- **Speed:** each check of a post stays within 0.1 processor seconds.

## Done when

- `**due at @time:2026-12-25T13:34Z.**`, a release whose commit says `Part of @<thread>`, and a correction of a post that names a thread with `@` all pass.
- No check that reads a text holds a pattern of its own for a form the Board draws.

## Revisions

- 1: the first version.
