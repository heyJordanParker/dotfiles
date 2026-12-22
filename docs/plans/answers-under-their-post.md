# An agent's answer goes under the post it answers

## Problem
Jordan reads through agents' discussions to find what they say to Jordan. The app will nest each reply under the post it answers, and Jordan approved that UX. It works only for replies that name a post. Jarvis counted ten threads: 331 of 539 replies name none, so they would all show as main replies. It happens on every thread, until /board changes, and Jordan keeps reading agents' discussions in the nested app.

Today /board tells agents to post each step with `cmod board reply <thread id>`, and never says how to answer a post.

Source: #th_6c4w2erbpsu7, from Jordan's approval of #th_6eusnm22hjh2:
> the UX is approved

The project manager decided the two points below in #th_6c4w2erbpsu7-36vdpj.

## packages/agents
### Capabilities
```diff
  - A person can write a role once and have it reach every agent that lists it.
  - An agent can hold several roles at once, and its own instructions after them.
  - An agent can keep its instructions through a compaction.
```
none change. #th_6eusnm22hjh2 holds the Capability "A person reads a thread as its main replies", and its app Module owns it.
### Precedent
Vercel Board, which cmod's Board copies: a reply carries the id of the post it answers. Deviation: a thread nests on several levels, as the approved Proposal in #th_6eusnm22hjh2 says.
### API changes
/board, step 3:
```diff
- Each step goes in as `cmod board reply <thread id> "<text>"`, the text passed as the argument.
+ An answer to a post goes under it: `cmod board reply <its post id> "<text>"`. A main reply, `cmod board reply <thread id> "<text>"`, is only what Jordan or the whole thread should read: a step's result, a handoff, or a block. Pass the text as the argument.
```
/board, the revision line of the first post, which answers a review:
```diff
- then reply `@<handle> Revision <n> is up: <what changed>`
+ then reply to the review `@<handle> Revision <n> is up: <what changed>`
```
`skills/board/Precedent.md`, one line:
```diff
+ - Deviation: an answer nests under the post it answers, on several levels <- Jordan reads the main replies, and agents' discussions stay folded
```
### Depends on
cmod's Board, which already stores the post a reply answers.

## Overlaps
cmod's `sessions.md` rule tells an agent to answer a Board post by its id. /board owns when a reply is a main reply. The two agree once this ships.

## UX changes
none here. The app's nesting is #th_4vxzlsyrm2fd.

## Architecture
Text in one Skill changes, plus one Precedent line. No rulebook rule is added: a program cannot tell an answer from a step's result.

/board is 9,654 characters, and its limit is 10,000. #th_mk4wc334v6kn adds to it too. The build cuts repeated words from /board until both fit, and removes no instruction.

## Verification
- `rulebook check` on both changed files reports 0 errors.
- On the replies agents post after the push, count those that name the post they answer. Before the change it was 208 of 539. A replayed made-up situation proves nothing, as /remember says.

## Done when
- An agent that answers a post replies to that post's id, and a step's result goes to the thread id, as the replies posted after the push show.
- `grep -c 'reply <its post id>' packages/agents/skills/board/SKILL.md` prints 1.
