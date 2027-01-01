---
name: write-design
description: Turn a piece of work's shape into its design.md, with its breadboard, schema, UX, and Architecture, before anything is built or proposed. Use at a thread's design stage, when the Architect asks for a plan, a design, or a proposal, and when he corrects one.
---

# Write a design

Do the steps in order, and write nothing for the Architect before step 5.

IF a design for this was refused before:
### Start again from the first step of /shaping
What he refused shows that an R is missing, or that the shape is wrong. Changing the refused text brings back the same design.

## 1. Start from the shape

IF the work has no `shaping.md`:
### Run /shaping first

### Design the shape the fit check picked
Read its frame, `shaping.md`, and spikes. A design that needs another R, or another shape, goes back to `shaping.md` first.

## 2. Breadboard the shape

### Write its affordance tables as [breadboard.md](references/breadboard.md) says, then its schema and its Architecture from them
The design holds the whole work, and is built whole.

## 3. Settle the UX by a prototype

IF this is the UX thread /shaping split off:
### Have its open question answered with /prototype, before you write its UX
Give a builder the question, the shape, and the ways that could answer it. It shows them to the Architect itself, with several fitting options and controls, and changes them by his words. The design's UX is then what he picked, so only the shape comes before the prototype.

## 4. Write design.md

### Fill in every section of the Rule on design files, for a reader who knows nothing of the work
The Rule loads when you open one. Show each System whole: all its Capabilities, all its data, and its whole API. The fit check is its `## Ways`.

## 5. Read it as the person who gets it

### Check the design against R, line by line
Then ask what the Architect would say to it, from what he said to the ones before. Change the design until you would build it yourself without asking.

### Commit `design.md` to `designs/<slug>`
`~/.claude/skills/write-design/scripts/commit-design.sh docs/designs/<slug>/design.md` commits `design.md` alone and prints the link for the thread's first post.

## 6. Get it reviewed

### Bring designs that change Capabilities, UX, major Architecture, or a language/specimen to the Architect as a Proposal with /present
Nothing of those is built before his yes. Move the thread to `review` with /board, then work in everything his answer names. Move internal functional improvements, non-UX bugfixes, and UX threads whose prototype he already approved straight to `build`.

IF he accepts it:
### Hand it to a builder
