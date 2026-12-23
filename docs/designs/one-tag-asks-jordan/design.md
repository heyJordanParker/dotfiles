# An agent asks Jordan with one tag in one post

## Problem
An agent answers Jordan with a tag and asks him with a block on the thread. So asking is a second system beside the tag, and it puts threads in his Activity that never name him. On 12-22 he opened one and asked why it was there.

> shouldn't the agent just tag me?
> <cite>Jordan, 12-22, #th_a2fcilq7wtid-363lpj</cite>

He also got the question in one post and the tag in another:

> why are you writing your reply in ONE post & tagging me in the NEXT post?
> <cite>Jordan, 12-22, #th_bmezrsjpshqe-38b6pj</cite>

Cause: until cmod 33.13.0 a tag could not hold a question open, so /board made the block the one way to ask, and the rulebook refuses a tag that asks.

Source: #th_ocqx5rh5di6l. Whether the switch happens is Jordan's to decide in #th_7y6c7l4odmam, which he asked for in #th_sbgaphbzm4bo-3o3upj. The build waits for his answer there.

### What 33.13.0 does, run on a scratch Board
| Step | Task | His inbox |
| --- | --- | --- |
| A reply holds `@[person] #question` | waiting | the question, opened at that reply |
| Another agent claims it meanwhile | refused | unchanged |
| He replies | ready, and the asking agent gets his post | the question is gone |
| An edit puts `@[person] #proposal` in a reply that had no tag | waiting | the question, opened at that reply |
| An edit corrects that reply before he answers | waiting | the same question with the new text, and its place by the first time |
| An edit puts the same in the first post | waiting | the question, opened at the first post |
| After his answer, the first post is edited to a second version, also with the tag taken out and put back | ready | nothing new |

The last row decides the shape: a first post can ask once and never again, and a reply can always ask.

## packages/agents
### Capabilities
```diff
- (none names the block)
+ An agent can ask a person with one tag and one label, and is woken by the answer.
```
### Precedent
Linear, which /board and his Activity already copy. There a person is reached by a mention in a comment, and "blocked by" links work to work. Deviation: the label says what kind of answer the comment needs.
### API changes
/board, the list at the top:
```diff
- A wait ... `cmod board tasks block <thread id> --by <jordan, a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or Jordan or that session posts in yours.
- A question for Jordan exists only as a block with `--by jordan`, which reaches his Activity.
+ A wait ... `cmod board tasks block <thread id> --by <a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or that session posts in yours.
+ A question for Jordan exists only as a reply that tags him and holds `#proposal`, `#question`, or `#options`. The thread's task waits until he posts in it.
```
/board, "IF the work is Jordan's to decide":
```diff
- ### Block it on him, with the Proposal in the thread's first post
+ ### Ask him in one main reply that holds the whole question
- `cmod board tasks block <thread id> --by jordan`, with the whole Proposal in the shape /present gives. The first post also holds one label ... His next post in the thread ends the block. When that post does not answer the question, block it on him again.
+ `cmod board reply <thread id> "@[person] #proposal <the whole Proposal, in the shape /present gives>"`, or `#question` or `#options`. A question that belongs to an answer goes in that answer, under his post.
+ A Proposal with a design goes up with the design as the same reply without the tag, so its reviewer reads the text Jordan will get. Once the design is accepted, `cmod board edit <that reply's id>` puts `@[person] #proposal` in front, and that asks him.
+ Until he answers, correct it with the same edit, so he sees one question with its latest text. His next post in the thread ends the wait and wakes you. When it does not answer the question, or he corrects the Proposal, ask again with a new reply that quotes his answer and holds the whole updated text. Delete a question you no longer need.
- Never: a bare yes or no, another post that tags him, ...
+ Never: a bare yes or no, ...
```
/board, "Keep the thread's current state in its first post": the sentence that puts the Proposal under the title and the triage lines in a closed Record goes, and "Never: a design or a Proposal posted as a reply" becomes "Never: a design posted as a reply". The first post holds the triage lines and the `Design:` line on every thread, and right under the title `Proposal: <link to the newest reply that asks>` once one does, updated with each revision, so whoever opens the thread another way finds the current one.

/present, its last line on the Board:
```diff
- A Proposal on the Board is revised in its thread's first post, as /board says.
+ A Proposal on the Board is one reply that asks, and each revision is a new one, whole, as /board says.
```
The other lines that name the block will name the tag: `roles/orchestrator.md` "Ask Jordan only what changes ...", /triage's Capability change found inside other work, /create-loop's `needs-info` and `proposal`, /critical-path's spending step, and /write-design's step 3.
### Depends on
cmod 33.13.0, which runs on this Mac.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
CLAUDE.md, Pipeline step 5:
```diff
- presents it to the Architect with /present in the thread's first post, and blocks the thread on him.
+ asks the Architect with /present in one reply that tags him, as /board says.
```
### Depends on
packages/agents

## packages/rulebook
### Capabilities
none
### Precedent
none changed
### API changes
`block-jordan-mentions-on-board-posts` will pass a reply that asks. A tagged first post stays refused, because it can ask only once. `block-edits-of-board-handoffs` will pass an edit of a post that tags only Jordan, asks, and has no post of his after it. A post that tags an agent, or that he answered, stays refused.

`require-quotes-in-answers` will pass the first question of a thread, because it answers none of his posts. Once a question stands there and he posted after it, the next one has to quote him, as a reply and as an edit that adds the tag.

`block-jordan-mentions-on-board-posts` will also refuse `cmod board tasks block` and `tasks create` with `--by` or `--blocked-by` naming `jordan` or `person`, and its fix line gives the reply that asks.
### Depends on
packages/agents

## Overlaps
- **The first post opens with the Proposal** (#th_pk2tpncaatqt) existed because a question opened at the first post. A question now opens at the post that asks, so he still sees the Proposal first, and the closed Record goes. The project manager owns that order, and changed it in #th_ocqx5rh5di6l-3s1opj.
- **#th_iknmiemlnfgj** takes the block out of cmod after this. Until then the rulebook refuses it.
- **#th_7pkkw6clfizj** decides what his reaction or Done does to a question. Nothing here depends on it.

## UX changes
- Every row of his that asks opens at one post that names him, says what kind of answer it needs, and holds all of it.
- A correction before his answer changes that post in place, and his Activity keeps one row for it.
- **Opened from a channel or a link, a thread shows a link to the Proposal under its title,** and then the lines for agents. Today the Proposal itself stands there.

#th_7y6c7l4odmam, where he decides the switch, has to show him the last one too. Jarvis owns that post.

## Architecture
1. It copies Linear whole, and removes the one part that was not Linear's.
2. The question is one fact, held by its post. The block that said it a second time goes.
3. Questions open at the switch keep their block until he answers, so none is lost.
4. dent's /release and four files of parkerlabs name the block. Each gets a task addressed to its orchestrator in the turn this is pushed, and until then the refusal shows them the new command.

## Verification
- `packages/rulebook/tests/jordan-mentions.sh`: a reply with the tag and each of the three labels passes, a tagged first post is refused, an edit that adds the tag and label to a reply passes, a block on Jordan is refused in both commands with the reply in its text, and a block on a thread, a session, and a check passes.
- `packages/rulebook/tests/board-edits.sh`: an open question to Jordan is edited, an answered one and one that also tags an agent are refused.
- `packages/rulebook/tests/checked-quotes.sh`: in a thread that holds a post of his, a first Proposal passes with none of his words. After his correction, the next one is refused without them, as a reply and as an edit that adds the tag, and passes with them.
- `git grep -nE "by jordan"` over `packages` finds only `read --by jordan`.
- Three fresh Opus 5.6 sessions each get one Proposal to present, one question inside an answer, and one correction from Jordan. All ask by the reply, whole, and none blocks on him.
- `rulebook check` in each project with a channel reports no new error.
- The next real question gives him a row on top of Unread, and his answer wakes its agent.

## Done when
- A reply that tags Jordan with one of the three labels passes the rulebook, and /board names it as the one way to ask.
- No Skill, role, or rule in this repository tells an agent to block a thread on Jordan.
- One real question asked this way wakes its agent on his answer.

## Revisions
1. First version.
2. The scratch Board run moved under Problem.
3. The project manager took the Proposal out of the first post, and added the line that links the newest one.
4. Jarvis's four gaps: a Proposal stands untagged while its design is in review, and is corrected in place until Jordan answers. A corrected one quotes him, and the change he sees outside Activity is listed.
5. The project manager's two changes in #th_ocqx5rh5di6l-3s7wpj: a first Proposal needs no quote, and the `Proposal:` line stands under the title.
