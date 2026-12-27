# Breadboard the picked shape

A breadboard is every affordance of the work and what each one wires to, as Ryan Singer's breadboarding skill draws it. It details the picked shape, so it is `Detail B` of shape `B`, never a new shape. The tables are the truth. A Mermaid drawing only shows them, with solid lines for Wires Out and dashed lines for Returns To, so a change goes into the tables first.

## 1. Name the Places

A Place is where the User is, in terms of what they can do there, whatever the route or component. It is a Place of its own when they can't touch what is behind it, such as a modal or a mode that changes the whole screen. A dropdown, a tooltip, or a checkbox that shows more fields stays in its Place.

## 2. Fill in the four tables

Template:
  ```markdown
  | # | Place | Description |
  | # | Place | Component | UI affordance | Control | Wires Out | Returns To |
  | # | Place | Component | Code affordance | Control | Wires Out | Returns To |
  | # | Place | Store | Description |
  ```

Number them `P1`, `U1`, `N1`, and `S1`. Control is what triggers it: click, type, call, observe, write, or render. Wires Out is what it triggers, and Returns To is where its output goes.

1. Turn each part of the shape into the affordances it needs.
2. Include each existing affordance the new ones connect to, under the real name it has in the code.
3. Wire them, one flow of the User at a time.

A mechanism of a part is no affordance by itself: a row is something the User acts on or sees, or code that something triggers.

## 3. Check it

- Each existing affordance is in the code under that name, and wired there as the table says. Read it again, never from memory.
- Every `U` that shows data has an `N` or an `S` that feeds it.
- Every `N` has Wires Out or Returns To.
- Every `S` is read by something.
- What the User sees outside a screen, such as a mail or a notification, is a `U` too.
- Each thing the User came to do runs through the wiring from start to end.

A check that fails points at a part the shape lacks, so it goes back to `shaping.md`.

## 4. Slice only huge work

IF the work is more than one build can hold:
### Cut the breadboard into slices, each a version we can release
Nine slices at most. Each cuts through every layer and ends in something its User can see and try. A layer alone, such as a schema, is no slice. Give each affordance to the first slice that needs it, and write what each slice shows. A wire into a later slice does nothing until that slice is built. The orchestrator orders them.

Template:
  ```markdown
  | Slice | Parts | Affordances | What its User sees and tries |
  ```
