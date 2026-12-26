---
name: handoff
description: Write down what another agent needs to go on with this work. Use when the Architect types /handoff.
argument-hint: "Who gets it, and what for?"
disable-model-invocation: true
---

# Hand the work off

The reader is an agent that saw nothing of this session. The Architect's words say who it is, what it goes on with, and whether he wants it on the Board, as a file, or in your reply.

IF they don't say:
### Hand on all of this work, on the Board

### Fill in this Template

  # <What this is about>

  ## What has to be true in the end
  <the Architect's words, quoted, and what they come to>

  ## Where it stands
  <what is done and what showed it, and what is not>

  ## What is decided, and what is open
  <each decision with its reason, and each question with whose it is>

  ## What you would find out the hard way
  <what was tried and why it failed, and what surprised you>

  ## What to do first
  <one step, and the skills it takes>

### Link what is written down already, and say in a few words what it holds

IF it goes to another project:
### Write what is wrong, what you need, and what you know
How it is built is theirs to decide, so a Solution of yours is marked as a proposal.

IF it goes on the Board, and the work has a thread:
### Post it in that thread, and give the thread to the one who goes on, as /board says
When he named nobody, give it to the pool with `--pool`, for the first agent that claims it.

IF it goes on the Board, and the work has no thread:
### File it as a task in your project's channel
`cmod board tasks create <channel> "<the text>" --label stage=todo --label priority=<level>`, with `--for <session>` when he named who gets it.

IF it stands on the Board:
### Reply with its link, and one line on what it holds
Any agent on any computer can claim it there. The post shows that you wrote it, so the other one asks you in its thread.

IF it is a file:
### Save it as `/tmp/handoff-<subject>.md`, and reply with its full path and one line on what it holds
Never: a file in a repository.

### Leave out every password, key, and private fact about a person
