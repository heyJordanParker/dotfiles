---
name: prototype
description: Build something small to answer one question before the real work. Use when trying a thing settles what thinking can't, and when a design changes a screen, a flow, or an interaction.
---

# A prototype

It answers one question, in quick rounds: build it, show it, change it. A fault that doesn't touch the question stays in it.

## 1. Write the question into the thread, and who answers it
Example: "Which of these menus is quickest?" is the Architect's to answer. "Can it read a 2 GB file?" is yours to measure.

## 2. Build only what the answer needs, and fake the rest
Never: any of it pushed to the development branch.

IF the question is the Architect's:
### Put it into the running app, from a throwaway copy of its code, with the app's own controls and real data, drawn with /design
Ideas that differ in kind are variations he switches between, and yours stand among them. Each open choice inside one gets a control, named by what he sees change, such as what a press does, what opens, and what stays. Colors, sizes, and spacing offer only the values of the app's theme. He sees your recommendation first. A button copies the settings, so he can paste them.

### Serve it on the computer's Tailscale address

## 3. Show it yourself, as soon as it opens
Its builder tries it once, and posts the link and a picture to whoever answers the question. For the Architect that is a reply of a few lines that tags him and ends with `#question`. His answer comes to the builder, who changes the prototype and posts again.
Nobody stands between the two, because each check costs a round while the thing is still quick to change. What he picks is the review.
Never: a Proposal for a prototype, a test suite for it, or an orchestrator that tries it first, asks for proof, or sends faults back.

## 4. Write the answer into the design, and delete the prototype
