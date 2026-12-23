# An agent asks Jordan with one tag in one post

## Problem
An agent answers Jordan with a tag and asks him with a block on the thread. So asking is a second system beside the tag, and it puts threads in his Activity that never name him. On 12-22 he opened one and asked why it was there.

> shouldn't the agent just tag me?
> <cite>Jordan, 12-22, #th_a2fcilq7wtid-363lpj</cite>

Cause: until cmod 33.13.0 a tag could not hold a question open, so /board made the block the one way to ask, and the rulebook refuses a tag that asks.

Source: #th_ocqx5rh5di6l. Whether the switch happens is Jordan's to decide in #th_7y6c7l4odmam, which he asked for in #th_sbgaphbzm4bo-3o3upj. The build waits for his answer there.

He keeps the Proposal where it is today, at the top of its thread:

> why the f*ck can't the agent UPDATE the first item in the thread and then tag me again in a new reply? like in a github PR?
> <cite>Jordan, 12-23, #th_7y6c7l4odmam-44jlpj</cite>

### What a tag that asks does, run on a scratch Board with cmod 33.14.0
| Step, in one thread | Task |
| --- | --- |
| The first post holds the Proposal, with no tag | ready |
| An edit puts `@[person] #proposal` in it | waiting on him |
| An edit corrects it before he answers | waiting on him |
| He corrects it | ready, and the agent gets his post |
| The first post is edited to version 2 | ready |
| A new main reply holds `@[person] #proposal` and says what changed | waiting on him |
| The first post is corrected while that reply asks | waiting on him |
| That reply is corrected | waiting on him |
| He answers | ready |

So the first post asks the first time, and a new reply asks each time after.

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
+ A question for Jordan exists only as a post that tags him and holds `#proposal`, `#question`, or `#options`. The thread's task waits until he posts in it.
```
/board, "IF the work is Jordan's to decide":
```diff
- ### Block it on him, with the Proposal in the thread's first post
+ ### Ask him with one tag and one label
- `cmod board tasks block <thread id> --by jordan`, with the whole Proposal in the shape /present gives. The first post also holds one label ... His next post in the thread ends the block. When that post does not answer the question, block it on him again.
+ **A Proposal** stands in the thread's first post, right under the title, always in its newest version, in the shape /present gives. `cmod board edit <thread id>` puts `@[person] #proposal` above it, or `#options`, and that asks him. A Proposal with a design stands there without the tag until the design is accepted.
+ **After he corrects it,** update the first post, then ask with a new main reply: `cmod board reply <thread id> "@[person] #proposal"`, his correction as a quote, what changed, and the `**Replies**` he can send. The Proposal itself stays in the first post.
+ **Any other question** is one main reply with `#question` or `#options` that holds all of it. A question that belongs to an answer goes in that answer, under his post, and quotes the words it answers.
+ Until he answers, correct a mistake in the same post, so he sees one question with its latest text. His next post in the thread ends the wait and wakes you. When it does not answer the question, ask again with a new reply that quotes it. Delete a reply whose question you no longer need.
- Never: a bare yes or no, another post that tags him, a link in place of the Proposal, ...
+ Never: a bare yes or no, a link in place of the Proposal, ...
```
/board, "Tag Jordan as `@[person]`": its heading and "Fix a wrong fact in your reply" each gain the post that asks.

"Keep the thread's current state in its first post" stays as it is: the title, the current Proposal, and the lines for agents in the closed Record.

/present, where a reply revises an earlier one:
```diff
  A Proposal on the Board is revised in its thread's first post, as /board says.
+ The reply that then tags him says only what changed, and ends with the same **Replies**.   <- the web app offers him the answers of the post that asks
```
The other lines that name the block will name the tag: `roles/orchestrator.md` "Ask Jordan only what changes ...", /triage's Capability change found inside other work, /create-loop's `needs-info` and `proposal`, /critical-path's spending step, and /write-design's step 3.
### Depends on
cmod 33.13.0 or later. 33.14.0 runs on this Mac.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
CLAUDE.md, Pipeline step 5:
```diff
- presents it to the Architect with /present in the thread's first post, and blocks the thread on him.
+ presents it to the Architect with /present in the thread's first post, and tags him there, as /board says.
```
### Depends on
packages/agents

## packages/rulebook
### Capabilities
none
### Precedent
none changed
### API changes
| Rule | Will pass | Stays refused |
| --- | --- | --- |
| `block-jordan-mentions-on-board-posts` | a tag with one of the three labels, in a new thread, an edit, or a reply | a tag with none of them in a first post or an edit |
| `block-edits-of-board-handoffs` | an edit of a reply that tags only Jordan and asks, while he has not posted after it | a reply that tags an agent, or that he answered |
| `require-quotes-in-answers` | a main reply that asks, in a thread where nothing has asked him yet | a reply under his post, or a question asked again, with none of his words |

An edit of a first post passes `block-edits-of-board-handoffs` today, whoever it tags, so version 2 needs no change there.

`block-jordan-mentions-on-board-posts` will also refuse `cmod board tasks block` and `tasks create` with `--by` or `--blocked-by` naming `jordan` or `person`, and its fix line gives the tag that asks.
### Depends on
packages/agents

## Overlaps
- **The first post opens with the Proposal** (#th_pk2tpncaatqt) stays as it is.
- **#th_iknmiemlnfgj** takes the block out of cmod after this. Until then the rulebook refuses it.
- **#th_7pkkw6clfizj** decides what his reaction or Done does to a question. Nothing here depends on it.

## UX changes
- Every row of his that asks opens at one post that names him, and says what kind of answer it needs.
- After his correction, that post is a short reply that says what changed. The whole Proposal stands under the thread's title.
- A mistake corrected before his answer changes the text in place, and his Activity keeps one row for it.

#th_7y6c7l4odmam shows him the same, and Jarvis owns that post.

## Architecture
1. It copies Linear whole, and removes the one part that was not Linear's.
2. The question is one fact, held by its post. The block that said it a second time goes.
3. Questions open at the switch keep their block until he answers, so none is lost.
4. dent's /release and four files of parkerlabs name the block. Each gets a task addressed to its orchestrator in the turn this is pushed, and until then the refusal shows them the new command.

## Verification
- `packages/rulebook/tests/jordan-mentions.sh`: the tag with each of the three labels passes in a new thread, an edit, and a reply. The tag alone is refused in a new thread and an edit. A block on Jordan is refused in both commands with the tag in its fix, and a block on a thread, a session, and a check passes.
- `packages/rulebook/tests/board-edits.sh`: an open question to Jordan is edited. One he answered and one that also tags an agent are refused. A first post is edited after he answered.
- `packages/rulebook/tests/checked-quotes.sh`: in a thread that holds a post of his, a first question as a main reply passes with none of his words, and the same question under his post is refused. After his correction, the reply that asks again is refused without his words and passes with them.
- `git grep -nE "by jordan"` over `packages` finds only `read --by jordan`.
- Three fresh Opus 5.6 sessions each get one Proposal to present, one question inside an answer, and one correction from Jordan. The Proposal asks from the first post, the question from its answer, and the corrected Proposal from a new reply after the first post is updated. None blocks on him.
- `rulebook check` in each project with a channel reports no new error.
- The next real question gives him a row on top of Unread, and his answer wakes its agent.

## Done when
- A post that tags Jordan with one of the three labels passes the rulebook, and /board names it as the one way to ask.
- No Skill, role, or rule in this repository tells an agent to block a thread on Jordan.
- One real question asked this way wakes its agent on his answer.

## Revisions
1. First version.
2. The scratch Board run moved under Problem.
3. to 5. The Proposal moved into replies.
6. Jordan's words in #th_7y6c7l4odmam-44jlpj: a Proposal stays in the first post, and a new reply tags him after each correction. It replaces revisions 3 to 5, as #th_ocqx5rh5di6l-44r7pj orders.
