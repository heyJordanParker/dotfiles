# An Owner keeps its thread's first post current, whoever it @mentions

## Problem
A thread whose first post @mentions someone cannot reach review (#th_dlztek32hipf). cmod-herdr-ui hit it on #th_nawk7qoa27fj: its design is written, and the thread is stuck at design.

Cause: two rules meet on one post. `require-design-links-on-review` wants the design's link in the first post. `block-edits-of-board-handoffs` refuses an edit of any post that @mentions someone.

The second rule comes from #th_fghq4gwl3fom, when a design was a post and an edit changed the text its reviewer judged. A design is now a file, and its revision link holds that text at one commit. So the first post no longer needs the protection. A reply still does, because a question or a verdict is the reply's own text.

The project manager decided the behavior as the flow's Owner.

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
- - An agent can edit a post that shows a tag as code, and have the edit refused when the tag reached someone.
+ - An agent can edit its thread's first post whoever it tags, and have an edit of a reply refused when its tag reached someone.
```
### Precedent
A GitHub pull request: its author edits the description at any time, and each review stays tied to the commit it judged. Deviation: GitHub also lets an author edit a comment that tags someone, and we refuse that. That is today's rule, unchanged.
### API changes
`block-edits-of-board-handoffs` reads the thread and looks for the edited post among its replies only:
```diff title="rules/commands/block-edits-of-board-handoffs.ts"
- const posts: Post[] = read ? [read.message, ...(read.replies ?? [])] : []
- const found = posts.find((each) => each?.id === post)
+ const replies: Post[] = boardJson(['read', post, '--json'])?.replies ?? []
+ const found = replies.find((each) => each.id === post)
```
Its description will say "Edit a Board reply only while it @mentions no one."
### Depends on
`cmod board read <id> --json`. For a reply's id it returns the whole thread, with the first post as `message` and the rest as `replies`.

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
```diff title="skills/board/SKILL.md"
- Fix a wrong fact in your post with `cmod board edit <id>` while it @mentions no one, and otherwise in a new post.
+ Fix a wrong fact in your reply with `cmod board edit <id>` while it @mentions no one, and otherwise in a new post.
- The first post @mentions no one, so it stays editable.
```
```diff title="skills/triage/SKILL.md"
- The body @mentions no one, so its Owner can edit it.
+ The body @mentions no one.
```
A new thread still @mentions no one, because `--for` already reaches its Owner. Only the reason goes.
### Depends on
nothing new

## Overlaps
None. `require-design-links-on-review` stays as it is, and its fix line already tells the agent to edit the first post.

## UX changes
none

## Architecture
1. The first post is the thread's current state, so it is always editable.
2. A reply that woke its reader keeps its text.
3. The text a reviewer judges is a revision of a file, never a post.

An old thread whose first post is itself a request loses the refusal. `cmod board versions <id>` still shows every version of it, with its author and time.

### Rejected
- Taking the link from a reply. Jordan and the reviewer would then search the thread for the current design.
- Refusing an @mention in a new first post. It leaves the three threads that already have one stuck.

## Verification
`packages/rulebook/tests/board-edits.sh` gains one case, the first post of #th_nawk7qoa27fj, which tags cmod. It prints refused before the change and passed after. The two replies that tag someone still print refused.

## Done when
- The Owner of #th_nawk7qoa27fj adds its Design line to the first post and labels it stage=review.
- An edit of a reply that @mentions someone is still refused.

## Revisions
1. The first design.
2. The rejected options sit under Architecture, and the test is named by its whole path.
