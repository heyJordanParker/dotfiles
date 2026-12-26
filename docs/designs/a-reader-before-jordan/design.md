# No post reaches Jordan until a reader who saw none of the work understands it

## Request

> The goal is to use the tools in a high-leverage fucking way because we do not have infinite time to implement every fucking shape fucking idea that you have.
> Jordan, 12-26

One system for the largest fault, in place of a small one for each tool.

> How do we fucking use those tools? All of those tools in the fucking most useful way.
> Jordan, 12-26

Each of the seven tools has one job in the Reader.

> Tools that can save us motherfucking time and effort to stop me from returning 70 fucking percent of your fucking answers because they're fucking incomprehensible.
> Jordan, 12-26

The Reader sends such a post back before he gets it.

> I want the fucking architecture in that proposal.
> Jordan, 12-26

It stands under Architecture.

## Related requests

> To test in split tests. Without RULEBOOK obviously. AFTER THAT it can graduate to rulebook
> Jordan, 12-26

It enters his blind vote as one of the strategies, and becomes a rule once it wins.

> JUST STOP RUNNING F*CKING SHIT FOR NOW.
> Jordan, 12-26

No trial runs before he approves how the votes work.

> can tools help find the INTENT behind my questions; i.e. "What Bun?" or "Bun??" being signals of surprise
> Jordan, 12-26

The Reader has his question, and stops at an answer that explains what he knows.

## Problem

Of 470 posts he judged, he refused 407: 78 for not being what he asked, 66 as hard to read, 60 as a patch, 37 for something invented. On 12-26 he got "Your swearing and capitals go in as numbers beside the words", and wrote: "What the fuck does that mean?"

### Cause

1. Jarvis wrote that sentence from its own trial, in which swearing was a column of numbers. The sentence made sense to its writer. Nobody else read it before Jordan.
2. `/present` tells the writer to hand the draft to a fresh agent. The writer starts that agent, so the step can be left out, and nothing notices. Jarvis left it out in each post on these tools on 12-26.
3. What he answers corrects that one agent. A case is made from a refused post only when somebody runs `bin/profile case` by hand.

**Root cause:** the decision that the writer checks its own post, which stands in `/present`, step 4.
**Also causes:** answers that explain what he knows, and corrections after which an agent drops what he never named. Both had a thread of their own.
**Proof:** the posts of 12-26 and the steps that wrote them. No run shows the cause gone yet, because trials are stopped.
**Decided by:** Jordan, for the process.

## Why

He reads less, corrects less, and more agents run.

## Goal

none

## Current state

rulebook can refuse a Board post before it goes out, and can have an agent do the check. Its rules on posts look for fixed faults, such as a missing tag. None reads the post as he does.

## Solution

The Board holds each post for Jordan. The Reader reads it with his eyes, and it goes out once the Reader can say back what he gets and how it is built.

## Ways

| What Jordan wants, or has today | A small system for each tool | A better editor step | The Reader |
| --- | --- | --- | --- |
| Incomprehensible posts don't reach him | no | no | yes |
| Every tool in its most useful place | no | no | yes |
| Long-term: it gets better as he answers | no | no | yes |
| An answer to "What Bun?" fits the question | yes | no | yes |
| A correction ends only what he named | yes | no | yes |
| His posts and the time he answers stay as they are | yes | yes | yes |

A step the writer runs can be left out, as on 12-26.

## User's perspective

He gets fewer posts that he can't use. He does nothing new. He gives up nothing.

## UX

He has no new screen. An agent whose post is held reads which sentence stops him, and the question he would ask there:

```text
Not sent. Jordan would stop here:
  "Your swearing and capitals go in as numbers beside the words."
  What goes in where, and what do I get from it?
```

## Architecture

The Board asks rulebook before a post goes out, as today. The Reader's parts work in this order, the cheapest first:

1. **Facts.** LettuceDetect compares each number with what the agent's own commands printed. textlint reads the Markdown as a tree, and finds words given to Jordan without his quote, and several facts packed into one line.
2. **Names.** fumint finds each name that stands in no dictionary and in none of his posts. model2vec finds the word of his that it stands for.
3. **Cold reader.** An agent that gets his posts in the thread, the draft, the unknown names, and the cases below. It says what he gets and how it is built, and stops where it can't. sentence-transformers shows it which parts of the agent's last post the draft gives up.
4. **Lessons.** An answer of his with swearing, or a sentence all in capitals, marks the post it answers as refused. That is right in 282 of 285 answers, and finds 282 of 351 refusals. The post, the sentence he quoted, and his words become a case. Gemma is trained on the cases, and takes the cold reader's place once it stops at as many of the posts he refused.

The five questions:

1. It copies one system, Markup AI, which was Acrolinx: a company's terms and rules, a check of every text, and a gate before it is published. Its deviation is the part that learns from one reader's answers.
2. rulebook keeps its Precedent, and needs no change.
3. The work needs three facts: what he knows, what the agent saw, and what he refused.
4. rulebook can hold a post today. What he knows has no place yet, which the dictionary gives it.
5. `read(post, thread)` is the one call.

The check that refuses an agent something is the Reader: a post for Jordan, that a reader without the work can't say back. The case is the one in the Problem.

## The Reader, in dotfiles

### Capabilities

- An agent gets a post for Jordan back, with each sentence that would stop him and his question there.
- An agent gets a post back with each number that differs from what its own commands printed.
- An agent reads Jordan's word for a name he doesn't know.
- Jordan sees how many of the posts he refused the Reader had let through.

### Precedent

Markup AI.

### API

- `read(post, thread)`: passed, or each sentence that stops him, with his question
- `learn(answer)`: keeps a refused post as a case
- `missed()`: the refused posts it let through

### Depends on

- rulebook: a rule that an agent runs on a Board post
- The dictionary: `search(text)` and `searchInText(text, project)`

## Related work

Decisions: none
Designs: `docs/designs/one-dictionary/design.md`, on its own branch, which holds the names he knows
Other projects: none. rulebook runs rules and knows nothing of Jordan, so the Reader is a rule of ours beside the other ones in dotfiles.

## Overlaps

The editor's text in `/present` moves to the Reader, and step 4 goes.

## Verification

His blind vote: the same refused posts, answered with the Reader and as they are live. It is kept only when it wins.

What is known, both against it and for it:

- A Sonnet reader with only the thread and the post stopped at the sentence he quoted in 18 of 68 cases, where chance gives 14.
- On 24 cases on 12-24, a reader before each post scored 0.60 against 0.56, which is within chance, and took 155 seconds in place of 65.
- In his vote of 12-25, the text that went through an editor won four of five posts.

## Done when

He picks the posts that passed the Reader in his vote, and the share of posts he refuses falls once it is live.

## Revisions

- 1: one Reader, in place of a system for each tool
