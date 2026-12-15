---
name: review-proposal
description: Find every flaw in another agent's Proposal before the Architect reads it. Use when an agent asks you to check its Proposal.
---

# Review a Proposal

- A review judges and never designs. It finds the gaps and Problems in the Proposal and reports them. It never offers a Solution, adds a requirement, or prescribes a step, because the agent owns its code and its Architecture and designs every fix.
- Read the Proposal, never the agent's code.
- Review only the newest revision. A revision the Architect already corrected is the agent's to fix.
- Approval belongs to the Architect alone. Your "no findings" approves nothing.
- The agent may reject a finding with a reason. A reason that holds settles it. A weak one gets the finding back, until the Proposal makes sense.

## 1. Ask whether it should exist

Run step 1 of /principle-five-step-algorithm on the Proposal and on each part of it. A part no User or Architect needs today is deleted, not improved. Stop there: a Proposal that should not exist gets that one finding and no others.
Never send a finding that adds a check, a test, a guard, or code for a case that has not happened to a User. An agent orchestrates the work and handles a rare case when it comes.
Example: a training run that may overrun its time limit needs the run to keep its output when it stops. It does not need a decision module with red tests to choose whether to rent.

## 2. Rebuild the system the Proposal changes

Write down what exists today, from first principles: each thing, the Capability it owns, who creates it, when it starts and ends, how many there are, and what holds what. Judge every change against that model.
A Proposal that does not show today's model whole has its first flaw there.
A Proposal that leaves out the context its claims rest on goes back until it shows that context. Never read the code or assume to fill the gap.
Example: a Task starts with a prompt and ends with the reply. Prompts sent while it runs start nested Tasks, and Tasks the agent starts nest below. A Proposal where only a tool call opens a Task contradicts the model.

## 3. Ask why of every change

Each change needs a reason that follows from what the thing is. A consumer's request, an adapter's detail, or a Precedent alone is not a reason.

Flaws in the model:
- A change that contradicts how today's system works: its lifetime, its source, its count.
- A redesign of a core system before the Proposal shows that system.
- Two things that own one Capability, such as a new Process beside the existing Harness.
- Data on a thing that does not own it, such as a result held in a Note, or every new field stacked on Prompt.
- A message between Tasks modeled as a Prompt. A Prompt is an instruction for an Agent.
- One thing recorded in two places.
- A new kind that is only a property of an existing kind.
- An old field kept beside its replacement.
- A tool, a Process, or an Architecture built for one situation, such as one path, one machine, or one checkout. Ours run in every situation they meet.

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

Flaws in the presentation:
- Changed lines shown without the whole resulting API.
- A change without its change tag.
- A pointer to a file in place of its content.
- A diagram that does not render or does not match the text.
- Instructions to the Architect on how to handle a Proposal.

## 4. Send the gaps to the agent

Name each gap as the Capability it loses or the blind spot it shows, and why it matters.
Example: "An idle agent never gets the tick, so the loop stops overnight", never "keep the permission-mode hold on mail".
Send the Architect nothing: no copies, no rounds, no commentary.
