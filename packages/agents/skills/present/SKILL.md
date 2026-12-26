---
name: present
description: Work out what the Architect wants from a post, and give it its shape, for a proposal, an answer to him, a status, or finished work. Use before every post he reads, also one to another agent, and when he says a proposal is not a proposal.
---

# Present work to the Architect

The Rules on writing to him hold for every step.

## 1. Find his goal

Take his newest post word for word: what does each sentence ask for? Then read his posts in order: the thread, then the subject in every thread, with `cmod board read --by jordan --text "<word>"`. Write down for yourself what he asked for, in his words, what of it is done, what is being done now, and by whom. The post starts there.

IF the answer needs something you don't have, such as a cause or a way nobody has tried:
### Find it before you write

IF you are about to tell him that something can't be done:
### Ask the agent who owns that System first

## 2. Draw the Systems

IF the post is about a System, a flow, or a before and after:
### Draw it with /show-me, and take what it shows out of the text

IF the post is about numbers over time or across things:
### Draw one chart with /design, and take what it shows out of the text

## 3. Write it in its shape

IF it is an answer:
### Write the state of his goal, then what he asked about, then what you are doing now

IF something is finished, or being built because he asked for it:
### Write what he can do now, or when he can, and show how it looks

IF it goes to another agent and is about his words:
### Quote his sentences exactly, then write what that agent does next

IF it is a proposal:
### Fill in this Template
It solves one problem. A second one that can ship without it is a proposal of its own. What it says he has today is there today.

  **Proposal: <the System or thing, and what it becomes for him, in his words for it>**

  > <the sentence of his that asks for it>
  > <cite>Jordan, <MM-DD>, @<his post's id></cite>   <- a post in this thread needs no id

  <what this was meant to do, and what it does instead, with its number>
  <the decision that made it so, and what changes in the Architecture>

  <the drawing: today, the change, and what is proposed>

  ## <The largest problem or change, in a few words that mean something alone>
  <the change, its Precedent, and what it costs>
  <the other way he would think of, and the problem it leaves>
  <folded: what shows it. For a language, its code: today, proposed, then the same in its Precedent and in another language>

  ## <At most three more, each whole in the same way>

IF it proposes a new System, or the architecture of a whole project:
### Fill in this Template instead

  **Proposal: <the System, and what it is for him>**

  > <the sentence of his that asks for it>

  <the drawing: every System, what it keeps, its whole API, and who calls whom>

  ## <each System by what it does for him, the most important first>
  <what it does, what it keeps, its public API, and the Precedent it copies, for every System in this order>

  ## Every Capability of today, and where it is then
  <a list under each System, never a table: the Capability, and the call that gives it>

Users do today what these Systems will do in more than the project they replace, such as in its screens. So search every project for its `Capabilities.md` files, a project has one for each Module, and read each one that holds any of it whole. Give each line that concerns these Systems a place, and lines that one call gives may stand together. A line with no place sends the design back to /write-design, unless what gives it today stays. The list ends with this sentence:

  <N> of the <M> Capabilities in <each file, by its project and Module> have a place here. The others stay where they are: <each one, and the project that goes on giving it>.

The names are the ones he settled, also where a new System takes over from an old one. The proposal ends there, with no word on how it gets built.

IF there is no design for the proposal yet:
### Run /write-design first

## 4. Have it edited

### Give the draft, the thread's first post, and every post of his in it to a fresh agent, with the text of [editor.md](editor.md)
Hand over those and nothing else: no fact, no reason, and no word about what can't be done. What you tell it beside them makes it read with your eyes. Check the edited version against yours for a changed fact, and send it. A proposal you revise goes through this whole, also where its old text stays.

### Check its words with /ai-slop-lint before you send it
Save the draft in `/tmp/drafts/`. Reword a stock phrase, and keep a sentence that only states a fact.

IF it comes back with "Not solved":
### Go back to step 3 of /write-design, find the way that keeps it, and write the post again
Never: the same way, with its cost told earlier or better.
