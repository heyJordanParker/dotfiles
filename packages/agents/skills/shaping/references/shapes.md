# Sketch one shape

A shape is one whole approach to the frame and R, which cuts across no other shape. Each agent that sketches one follows these steps, and writes only its own shape.

## 1. Work it out in this order

1. **From nothing.** With today's code set aside, write what has to be true: each fact, the one System that owns it, who may change it, and what follows from it.
2. **From the Precedent.** Name the one modern System that does this whole thing, open its docs or its code, and write how it does it: its Architecture, its words, its UX. Copy that. Where 1 and 2 differ, find out why.
3. **From our own projects.** Name the project that exists for this Goal, and every System that touches it now, with the Capabilities it owns. Say what each becomes: kept, changed, or gone.

## 2. Write its parts

### Give the shape a short title that captures the approach
Example: `C: Two data sources with hybrid pagination`.

### Write each part as the mechanism that gets built or changed
A part does not restate intent, boundary, or R. It is vertical: the data model stands with the feature it serves, and shared logic is one part that others call. Name the existing file or system each part builds on, with its path, or the research proving none exists. A part whose what you can say, and whose how you can't, is flagged ⚠️.
Example: `B1: Signing handler, with the WaiverSignatures table and its handler`, then `B2 → calls B1`.
Never: `B4: Data model`.

### Combine parts within a shape
`C1`, `C2` compose inside a shape, and `C3-A`, `C3-B` are alternatives inside one part, so `E = C1 + C2 + C3-A`. Start flat, and use `C1.1` only when there are too many parts or the final file layout must be shown. Never renumber old parts, because the notation shows what changed.

## 3. Give everything a place

IF a User would lose a Capability they have today, or get less of it:
### Write down each step by which they get it today, and give each step a place in the shape
Read the steps from the code that does it, or from a run of it. A step with no place yet is the open Problem of this work, so solve it and go on. That nobody documents a way is no answer, because the code of today has one.

### Keep what a User typed or made, until they send it or delete it
It is still there after they open something else, reload, or get a new version. When a System underneath can't keep it, the shape changes that System.
