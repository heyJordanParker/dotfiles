# An agent asks Jordan with one tag in one reply

## Problem
An agent answers Jordan with a tag and asks him with a block on the thread. So asking is a second system beside the tag, and it puts threads in his Activity that never name him. On 12-22 he opened one and asked why it was there.

> shouldn't the agent just tag me?
> <cite>Jordan, 12-22, #th_a2fcilq7wtid-363lpj</cite>

He also said where a Proposal stands and how he is asked about it:

> why the f*ck can't the agent UPDATE the first item in the thread and then tag me again in a new reply? like in a github PR?
> <cite>Jordan, 12-23, #th_7y6c7l4odmam-44jlpj</cite>

Cause: until cmod 33.13.0 a tag could not hold a question open, so /board made the block the one way to ask, and the rulebook refuses a tag that asks.

Source: #th_ocqx5rh5di6l. Whether the switch happens is Jordan's to decide in #th_7y6c7l4odmam. The build waits for his answer there.

### What the ask is for
An ask does two things: it tells Jordan what he is asked, and it brings his answer to the agent that needs it. The Board takes the author of the asking post as the asker. So the agent that needs the answer writes that post itself, and it is always a new main reply.

The first post holds the Proposal in its newest version, and never the tag.

I ran this on a scratch Board with cmod 33.15.0. Agent A files the thread, and agent B owns it and asks:

| Step | Task | Asker |
| --- | --- | --- |
| A files it for B, and B writes the Proposal in the first post | ready | |
| B asks in a main reply with `@[person] #proposal` | waiting on him | B |
| B corrects a mistake in the first post | waiting on him | B |
| He corrects the Proposal | ready | |
| B updates the first post | ready | |
| B asks in a new main reply that quotes him | waiting on him | B |
| He answers | ready | |

## packages/agents
### Capabilities
```diff
+ An agent can ask a person with one tag and one label, and is woken by the answer.
```
### Precedent
Linear, which /board and his Activity already copy. There a person is reached by a mention in a comment, and "blocked by" links work to work. Deviation: the label says what kind of answer the comment needs.
### API changes
/board, the list at the top:
```diff
- A wait ... `--by <jordan, a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or Jordan or that session posts in yours.
+ A wait ... `--by <a thread, a reply, or a session id>`. It ends once that thread closes, that reply is answered, or that session posts in yours.
+ A question for Jordan is a reply that tags him and holds `#proposal`, `#question`, or `#options`. The thread's task waits until he posts in it.
```
/board, "IF the work is Jordan's to decide":
```diff
- ### Block it on him, with the Proposal in the thread's first post
+ ### Ask him in a new main reply, written by the agent that needs the answer
- `cmod board tasks block <thread id> --by jordan`, with the whole Proposal in the shape /present gives. The first post also holds one label ... His next post in the thread ends the block. When that post does not answer the question, block it on him again.
+ `cmod board reply <thread id> "@[person] #proposal <what it changes for him, in one line> <the **Replies** he can send>"`. The Proposal itself stands in the first post, right under the title, always in its newest version, in the shape /present gives. A Proposal with a design is asked about once the design is accepted.
+ After he corrects it, update the first post, then ask the same way in a new main reply that quotes his correction and says what changed.
+ A question that is no Proposal is one main reply with `#question` or `#options` that holds all of it. One that belongs to an answer goes in that answer, under his post.
+ Until he answers, correct a mistake where it stands, in the first post or in the reply. His next post in the thread ends the wait and wakes you. When it does not answer the question, ask again. Delete a reply whose question you no longer need.
- Never: a bare yes or no, another post that tags him, a link in place of the Proposal, ...
+ Never: a bare yes or no, a tag in the first post, a link in place of the Proposal, ...
```
"Keep the thread's current state in its first post" stays as it is.

/present, where a reply revises an earlier one:
```diff
  A Proposal on the Board is revised in its thread's first post, as /board says.
+ The reply that asks says only what changes for him, and holds the **Replies**.   <- the web app offers him the answers of the post that asks
```
The other lines that name the block will name the tag: `roles/orchestrator.md` "Ask Jordan only what changes ...", /triage's Capability change found inside other work, /create-loop's `needs-info` and `proposal`, /critical-path's spending step, and /write-design's step 3.
### Depends on
cmod 33.13.0 or later. 33.15.0 runs on this Mac.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
CLAUDE.md, Pipeline step 5:
```diff
- presents it to the Architect with /present in the thread's first post, and blocks the thread on him.
+ presents it to the Architect with /present in the thread's first post, and asks him in a reply that tags him, as /board says.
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
| `block-jordan-mentions-on-board-posts` | a reply that asks, and an edit of one | a tag in a first post, new or edited |
| `block-edits-of-board-handoffs` | an edit of a reply that tags only Jordan and asks, while he has not posted after it | a reply that tags an agent, or that he answered |
| `require-quotes-in-answers` | a main reply that asks, in a thread where nothing has asked him yet | a reply under his post, or a question asked again, that leaves out his words |

`block-jordan-mentions-on-board-posts` will also refuse `cmod board tasks block` and `tasks create` with `--by` or `--blocked-by` naming `jordan` or `person`, and its fix line gives the reply that asks.
### Depends on
packages/agents

## Overlaps
- **The first post opens with the Proposal** (#th_pk2tpncaatqt) stays as it is.
- **#th_iknmiemlnfgj** takes the block out of cmod after this.
- **#th_7pkkw6clfizj** decides what his reaction or Done does to a question. Nothing here depends on it.

## UX changes
- Every row of his that asks opens at one reply that names him, says what kind of answer it needs, and offers the answers.
- For a Proposal that reply is short, and the whole Proposal stands above it, under the thread's title.
- A mistake corrected before his answer changes the text in place, and his Activity keeps one row for it.

#th_7y6c7l4odmam shows him the same, and Jarvis owns that post.

## Architecture
1. It copies Linear whole, and removes the one part that was not Linear's.
2. The question is one fact, held by its reply. The block that said it a second time goes.
3. Questions open at the switch keep their block until he answers.
4. dent's /release and four files of parkerlabs name the block. Each gets a task addressed to its orchestrator in the turn this is pushed.

## Verification
- `packages/rulebook/tests/jordan-mentions.sh`: a reply with the tag and each label passes, and so does an edit of it. A tag in a new or edited first post is refused, with a label too. A block on Jordan is refused in both commands, and one on a thread, a session, or a check passes.
- `packages/rulebook/tests/board-edits.sh`: an open question to Jordan is edited. One he answered and one that tags an agent are refused.
- `packages/rulebook/tests/checked-quotes.sh`: in a thread that holds a post of his, a first question as a main reply passes with none of his words, and the same under his post is refused. After his correction, the next ask is refused without his words.
- One session files a thread. A second owns it, asks in it, and is stopped. A person's answer wakes the second, and the first stays asleep.
- `git grep -nE "by jordan"` over `packages` finds only `read --by jordan`.
- Three fresh Opus 5.6 sessions each get a Proposal to present, a question inside an answer, and a correction from Jordan. Each asks by a reply, and none blocks on him.

## Done when
- A reply that tags Jordan with one of the three labels passes the rulebook, and /board names it as the one way to ask.
- No Skill, role, or rule here tells an agent to block a thread on Jordan.
- One real question gives him a row on top of Unread, and his answer wakes the agent that asked.
