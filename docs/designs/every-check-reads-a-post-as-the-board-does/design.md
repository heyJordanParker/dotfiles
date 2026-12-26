# An agent can write a thread, a person, or a time as the Board draws it, and every check reads it so

## Request

Jordan, 2026-12-23, in the order for the reviews that found this Problem:

> we're just stacking PATCHES & HACKS on top of problems & not shifting left & NOT thinking about the first principles

The patches here are the patterns 9 files of our checks hold for forms that the Board already reads itself. They go, and the checks use cmod's own reading.

## Related requests

> Broken checks need fixing, redesigned or removed.
> <cite>Jordan, 2026-12-25</cite>

The checks stay, and what they work from is redesigned.

## Problem

An agent writes a post in the form the Board draws, and one of our checks refuses it. On 25 December a bold sentence that ended with a time was called a raw date three times, and the refusal showed the form the agent had already used. Three fixes in two days changed patterns like that one, in 8 files.

### Cause

1. The check read a time up to the next space, so the closing `**` became part of the time. The Board ends a time at its `Z`. Both read the same text by two patterns.
2. cmod publishes its own reading of a text. `references(text)` in `@cmodjs/core/mod.js` finds the time in that sentence with no Board and no session. The check holds a pattern of its own, because it can't call that function.
3. A rule file can import `@cmodjs/rulebook` and no other package. rulebook gives a rule that one module itself, because a folder of rules has no `node_modules`.

**Root cause:** rulebook decided that a rule reads only what rulebook gives it, and rulebook never gave it cmod's reading of a text. It stands in rulebook's `engine/src/modules.ts`.
**Also causes:** the two checks that read a thread written with `@` wrong. One refused a release whose commit named its thread that way, and the other kept an author from correcting a post.
**Proof:** a rule that imports `@cmodjs/core/mod.js` fails in rulebook 0.19.8 with `Cannot find package '@cmodjs/core'`. The same function, from the cmod inside that rulebook, reads the sentence and both threads right.
**Decided by:** rulebook for what a rule can import, dotfiles for the checks

## Why

An agent that writes the right form posts at once, and a new form of the Board works in every check with the next rulebook release.

## Goal

none

## Current state

An agent whose correct post is refused rewords it until the check lets it through, or files a task and waits for a fix.

## Solution

rulebook lets a rule import cmod's `references(text)`. It gives each thread, person, agent, channel, project, and time that a text draws, with its place. Every check asks it, and drops its own pattern for those forms.

It needs no Board, so a design, a commit, and a mail are read the same way as a post, also while cmod is down. cmod changes nothing.

## User's perspective

An agent uses every form the Board draws, and no check calls it wrong. It is still told when a bare id, a raw date, or `@jordan` reaches nobody.

## UX

1. The project manager writes `**due at @time:2026-12-25T13:34Z.**` in a reply.
2. The check takes out what the text draws, which is one time, and finds no raw date in the rest. The reply is posted.

No refusal changes its words. UX.md: none

## Architecture

```diff title="How a check knows what a text holds"
 an agent runs cmod board reply <id> "<text>"
   rulebook runs each check
-    each check matches the text with its own pattern      <- 9 files
+    lib/references.ts                                     <- the only file that imports cmod's
+      references(text)   what the text draws, and where
     the check decides                                     <- unchanged
   cmod posts the text
```

```text title="What each check does with the answer"
require-board-reference-forms   takes the forms out, then looks for a bare id or a raw date
block-board-threads-in-mail     takes the forms out, then looks for a bare id
Part of: and Ships: lines       take the threads on that line
require-release-threads         takes the threads in the commit's message
designs                         take an agent as an id. Bare ids stay the check's own
limit-main-replies              takes the agents, outside code
block-jordan-mentions           takes the person, outside code and quotes
block-edits-of-board-handoffs   takes the agents and the person in the stored post, outside code
```

**The fault in today's Architecture:** what a text draws stands twice, in cmod and in each check. The boundary: cmod says what a text draws, and a check says whether that is allowed.

**What stays a decision of a check,** because the Board draws none of it:
- **Code and quotes.** A tag in code wakes nobody, so the three checks on tags leave code out before they ask. The check on tags of Jordan leaves quotes out too, as today.
- **An agent's short id after an `@`.** It wakes that agent and stays plain text. One helper in `lib/references.ts` looks for it in what is left once the forms are out, so a post's older id is never read as an agent.
- **The names that miss Jordan.** `@jordan` stays plain text, and a tag of an agent named jordan is drawn as an agent nobody has. The check tells the agent about both.
- **A bare id and a raw date.**
- **The id a command takes as its argument,** because that is no text.

**When rulebook updates its cmod:** a new form of the Board reaches every check with the next rulebook release. Today each new form needs a change by hand in up to 9 files.

**The order of the parts:** a rule whose import fails checks nothing. So the checks change only once every computer runs the rulebook that gives them the module.

**The five questions**
1. Yes, twitter-text, Twitter's published code that finds the mentions, hashtags, and links of a tweet.
2. Yes. A check still only reads.
3. One fact, what a text holds, computed by cmod.
4. Not today, because a rule can't import cmod's reading.
5. Yes, one function that takes a text.

**What is judged differently:** the function and today's patterns read the 20,692 posts of the last seven days. The forms, the mail, the design, the `Ships:`, and the `Part of:` checks read every one alike. The checks on tags read 17 differently, and in each the tag reaches no agent:
- a tag with no id in it, or with a placeholder such as `<id>`
- a tag of an agent named `jordan` or `person`
- a post's older id, which starts like an agent's short id

So an author can now correct a reply whose tag was empty, because it woke nobody. Nothing else changes.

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

twitter-text, for one published reading of a text that every program shares. The checks themselves stay as rulebook defines them.

### API

None. The rules are rulebook's config, and nothing calls them.

### Depends on

- rulebook, which runs the checks
- cmod's Board: `Board.thread`, `Board.threads`, `Board.tasksList`, and `Board.inboxItems`
- cmod's `references`, which rulebook lets a rule import

## Related work

Decisions: none

Designs: the redesign of our checks on shell commands, in `docs/designs/checks-read-what-a-command-runs/`, waits for Jordan. It decides how a check finds a text in a command, and this design what the text holds. Either can ship first.

Other projects:
- **rulebook:** a rule can import cmod's reading of a text, as it imports `@cmodjs/rulebook`. rulebook decides how. It already holds `@cmodjs/core` for `parseShell`, and that version has the function.

## Overlaps

none

## Verification

- **The three cases:** `packages/rulebook/tests/reference-forms.sh`, `release-threads.sh`, and `board-edits.sh` pass with the forms that were refused.
- **Nothing gets looser:** `jordan-mentions.sh`, `mail-tags.sh`, `post-places.sh`, `build-verdicts.sh`, `release-verdicts.sh`, and `worktree-designs.sh` give the same results as before. The first holds a new thread that quotes `@[person]`, and a question that tags an agent named jordan.
- **A tag in code:** `board-edits.sh` gains a correction of a reply that shows a tag inside code. It passes.
- **While cmod is down:** a design that names an agent is still refused.
- **On real posts:** the comparison above runs again on the built checks, and differs only in the kinds it lists.
- **No copy is left:** a search of `packages/rulebook/rules` and `packages/rulebook/lib` for `@\\[person`, `[#@]time`, and `[#@](th_` finds nothing.
- **Speed:** each check of a post stays within 0.1 processor seconds.

## Done when

- `**due at @time:2026-12-25T13:34Z.**`, a release whose commit says `Part of @<thread>`, and a correction of a post that names a thread with `@` all pass.
- No check that reads a text holds a pattern of its own for a form the Board draws.

## Revisions

- 1: the first version.
- 2: a rule can't import what cmod already publishes, so the cause and the first change are rulebook's. No check asks the Board what a text holds.
- 3: the checks need `references` alone, so cmod changes nothing.
