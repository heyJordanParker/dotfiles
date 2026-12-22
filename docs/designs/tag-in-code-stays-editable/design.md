# A post that shows a tag as code stays editable

## Problem
An orchestrator's thread reports a fault in how tags draw, so its first post shows a tag inside a code block. The rulebook reads that tag as a real @mention and refuses every edit of the post. The rule for design review needs the design's link in that same post, so it refuses `stage=review`. The thread can never leave design. #th_wqt4qei6rmkf is stuck this way with its fix built, and cmod-claude-code's orchestrator hit both refusals at #time:2026-12-22T17:42Z.

Cause: `hasMention` in `packages/rulebook/lib/board.ts` matches a tag anywhere in a post's text. The Board does not. I posted each form on a scratch board and read the tagged reader's inbox:

| Where the tag is | Reaches the reader | An edit today |
| --- | --- | --- |
| in the text | yes | refused |
| in a `>` quote | yes | refused |
| in an indented block | yes | refused |
| in a fenced code block | no | refused, wrongly |
| in a code span | no | refused, wrongly |

An edit is refused because its @mention woke a reader. A tag in a code block or a code span wakes nobody, so the reason does not hold there.

## packages/rulebook
### Capabilities
```diff
+ - An agent can edit a post that shows a tag as code, and have the edit refused when the tag reached someone.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  hasMention(text)
-   true for a tag anywhere in the text
+   true for a tag outside fenced code blocks and code spans, as the Board delivers it
```
`block-edits-of-board-handoffs` is its only caller, and does not change.
### Depends on
nothing new

## Overlaps
`unquoted` in `lib/prose.ts` also drops code. It drops `>` quotes too, and the Board does deliver a quoted tag, so `hasMention` can not use it whole. The part that drops code will be one function, `withoutCode`, that both call.

## UX changes
None.

## Architecture
1. One helper changes, and one function is split out of another.
2. The Precedent still holds.
3. The work needs one fact: which tags the Board delivers. The table above holds it.
4. Today's Architecture supports it.

Rejected: dropping the design link's rule for such a thread. The post would still be frozen, and its owner could not keep its state current.

## Verification
`zsh packages/rulebook/tests/board-edits.sh`:
- an edit of #th_wqt4qei6rmkf, whose only tag is in a code block: passed, refused today
- the two posts that open with an @mention: refused, as today
- the post that names no one: passed, as today
- each row of the table above, given to `hasMention` as text: the tag counts in the first three and not in the last two

`zsh packages/rulebook/tests/jordan-mentions.sh` prints what it prints today, because `unquoted` keeps its result.

## Done when
- The test's edit of a post whose only tag is in a code block passes. It is refused today.
- The same test's edit of a post with a tag in its text is refused.
- cmod-claude-code's orchestrator edits the first post of #th_wqt4qei6rmkf and moves it to review.

## Revisions
1. The first design.
