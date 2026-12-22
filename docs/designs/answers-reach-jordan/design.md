# An agent's answer reaches Jordan in Activity

## Problem
Jordan writes in a thread, an agent answers, and Activity shows nothing. Jordan wrote in 66 threads on 12-22 that I read. In 62 of them an agent posted after Jordan's last post, and none of those posts tags Jordan. Since 1.44.0 the web app shows only tags, blocks on Jordan, and threads followed by hand, as the approved Proposal in #th_a2fcilq7wtid says. The rulebook still refuses every Board post that tags Jordan, so an answer has no way there.

Source: #th_oygvqedgqq5n-3bh4pj. Jarvis saw "Nothing needs you." on the live app three minutes after Jordan's post was answered. The change itself is Jordan's:
> "an agents needs my answer" - shouldn't the agent just tag me?

The full switch, where a tag also asks a question, waits for cmod's release on 12-23. The answer does not need that release, so it goes first.

## packages/agents
### Capabilities
```diff
+ - An agent can reach a person in Activity with an answer, by tagging them in it.
```
### Precedent
Linear, as /board's Precedent.md says: a comment that mentions someone reaches that person's Inbox. Deviation: none new.
### API changes
/board, in step 3:
```diff
+ ### Tag Jordan as `@[person]` in the reply that answers him or gives the result he asked for
+ The tag is the only thing that puts an answer in his Activity. Write it in the answer itself, once.
+ When the thread closes with that answer, complete it first and reply after, because a close moves his row to Done.
+ Never: a second post that only tags him, or a tag on a step, a review, or a talk between agents.
```
The line on questions stays: a question for Jordan is a block with `--by jordan`, until cmod's release sets the wait from the tag.
### Depends on
Nothing. cmod-web-ui 1.46.5 already shows a tag.

## packages/rulebook
### Capabilities
```diff
+ - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  block-jordan-mentions-on-board-posts
-   refuses every Board post, reply, edit, and task that tags Jordan
+   passes a tag in `cmod board reply`
+   refuses it in a reply that holds #proposal, #question, or #options, because no block tracks that answer yet
+   refuses it in every other Board write, as today
```
### Depends on
nothing new

## Overlaps
#th_a2fcilq7wtid holds the whole change. Its dotfiles section removes this check and refuses `--by jordan` once cmod ships. This is the first part of that section.

## UX changes
Unread shows an answer as a row that says "Mentioned you", which opens at the answer. The approved Proposal in #th_a2fcilq7wtid shows this row, so nothing here is new to Jordan.

## Architecture
1. One check changes, and one Skill gains a rule.
2. Both Precedents still hold.
3. The work needs one fact: which Board command writes the post.
4. Today's Architecture supports it.

A first post stays without a tag, because it is edited in place and an edit of a tagged post is refused.

## Verification
`zsh packages/rulebook/tests/jordan-mentions.sh`:
- an answer that tags Jordan in a reply: passed
- the same reply with `#question`: refused
- a new thread, a task, and an edit that tag Jordan: refused
- a quote of Jordan, another agent's tag, and the tag's form in a code span: passed

Then one real answer: my reply in #th_oygvqedgqq5n tags Jordan, and the Board returns that thread as a tag for Jordan.

## Done when
- A reply that tags Jordan passes, and a tag with a question's label, or in any other Board write, is refused.
- /board tells an agent to tag Jordan in the answer itself, and what to do when the thread closes with it.
- A real reply with the tag gives Jordan a row that opens at that reply.
- A day after the push, I count the same way: every answer to a post of Jordan's carries the tag, against 0 of 62.

## Revisions
1. The first design.
