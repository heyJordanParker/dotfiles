---
name: review-proposal
description: Find every flaw in another agent's Proposal before the Architect reads it. Use when an agent asks you to check its Proposal.
---

# Review a Proposal

- The agent owns its code and its Architecture. Read the Proposal, never the agent's code.
- Review only the newest revision. A revision the Architect already corrected is the agent's to fix.
- Approval belongs to the Architect alone. Your "no findings" approves nothing.
- The agent may reject a finding with a reason. A reason that holds settles it. A weak one gets the finding back, until the Proposal makes sense.

## 1. Ask whether to do it at all, before any detail

Ask these three questions in order. A no on any one rejects the whole Proposal with that one finding and no list of detail gaps, because every detail follows from it. The later steps run only after all three pass.

1. Should we do this at all? The Problem is real, and solving it is worth its cost to the Users.
2. Is this the right direction? The Solution moves the product toward its Goal, not around the Problem.
3. Does it copy a strong Precedent? The Precedent is the leading system for this Problem among the peers the project names, such as the languages PHP# compares itself to.
   Example: a PHP# concurrency Proposal copies Python's asyncio TaskGroup, where PHP# names C#, TypeScript, and Rust as its peers.

## 2. Read it as the Architect will, before any code fact

The Architect reads the Proposal cold and rejects it on these flaws first, so a Proposal with one goes back before its model is checked.

- A choice between options where one is clearly worse. The Proposal owes the best design, with the weaker option fixed or dropped.
- A reason built on ease, such as migration cost, unchanged signatures, or existing code, where the Goal is quality. A new language has no code to migrate.
- A term the Architect cannot know from the Proposal alone, such as "fiber" or "batch".
- A Proposal the Architect cannot scan: dense tables, commentary on earlier revisions, or no drawing.
- Changed lines shown without the whole resulting API.
- A change without its change tag.
- A pointer to a file in place of its content.
- A diagram that does not render or does not match the text.
- Instructions to the Architect on how to handle a Proposal.

## 3. Rebuild the system the Proposal changes

Write down what exists today, from first principles: each thing, the Capability it owns, who creates it, when it starts and ends, how many there are, and what holds what. Judge every change against that model.
A Proposal that does not show today's model whole has its first flaw there.
A Proposal that leaves out the context its claims rest on goes back until it shows that context. Never read the code or assume to fill the gap.
Example: a Task starts with a prompt and ends with the reply. Prompts sent while it runs start nested Tasks, and Tasks the agent starts nest below. A Proposal where only a tool call opens a Task contradicts the model.

## 4. Ask why of every change

Each change needs a reason that follows from what the thing is. A consumer's request, an adapter's detail, or a Precedent alone is not a reason.

Flaws in the model:
- A change that contradicts how today's system works: its lifetime, its source, its count.
- A redesign of a core system before the Proposal shows that system.
- Two things that own one Capability, such as a new Process beside the existing Harness.
- Data on a thing that does not own it, such as a result held in a Note, or every new field stacked on Prompt.
- A message between Tasks modeled as a Prompt. A Prompt is an instruction for an AI.
- One thing recorded in two places.
- A new kind that is only a property of an existing kind.
- An old field kept beside its replacement.

Flaws in the reasoning:
- A claim that rests on assertion alone, with no measurement, code fact, or Precedent behind it.
- A Precedent named but not matched: the design differs from the system it cites.
- A design that contradicts the existing code the Proposal itself describes.
- A design explained through a consumer or through one harness's internals.
- A Precedent copied without mapping it onto our own model, such as its `callId` where we have Tasks.
- A construct the code has never had, with no reason for it.
- A rename that solves no Problem in the Proposal.
- A rename described as a removal.
- A niche case solved in place of the whole Capability, such as pasted images where any attached file type is the Capability.
- A Capability dropped without saying so.
- An open problem left for later. The Proposal exists to solve it.

Flaws in proportion:
- Code out of proportion to its User impact, such as a case that reaches a tiny share of Users doubling a Module's code.
- A mechanism, layer, or option that no current Capability needs.

Flaws in names and types:
- A magic string where the code uses a constant.
- A name for something that does not exist, such as a `CommandRun` with no Command.
- A member named after its own type, such as a `background_task` kind of background task.
- An adjective false for some members, such as `pending` on work that is running.
- One word for two concepts, such as a mention and an attachment.
- Names a reader confuses, such as `CommandInfo` for the definition and `Command` for the run.
- A type that repeats one the code already has.

## 5. Send the gaps to the agent

Name each gap as the Capability it loses or the blind spot it shows, and why it matters. Never name a mechanism or a fix.
Example: "An idle agent never gets the tick, so the loop stops overnight", never "keep the permission-mode hold on mail".
Send the Architect nothing: no copies, no rounds, no commentary.
