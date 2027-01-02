---
name: show-me
description: Draw an architecture as a page the Architect can explore, with its Systems, what each one owns, its public API, and what a change adds and removes, or files and their APIs as an annotated tree. Use for every post and design about more than one System, for where files, folders, and APIs stand or move, and for states, a flow, numbers, or a screen.
---

# Draw an architecture

- Precedent: the C4 model, as IcePanel draws it. One model of the Systems at several levels, and lists only at the last one.
- The page draws itself from data. You write the data, and never HTML, CSS, or a color.
- **Overview** is the map: the change among the Systems around it. A press on a System goes inside it. **Steps** goes close to one System, with what it keeps, its whole API, and why it changes. **Simulation** walks through one thing that happens. Each stands as Today and as Proposed, in one layout, so he sees what changes when he switches.
- Up to twelve Systems stand open on one map. With more, each one that has others inside is closed, and its map opens with a press.

IF it is files and folders, the APIs inside them, or both, also when a change adds, moves, renames, or removes them:
### Draw them as an annotated tree, as [tree.md](references/tree.md) says

IF it is a flow, a sequence, or what a User meets on the way through a Capability:
### Draw it as a `mermaid` flowchart, top to bottom, with what each arrow does written on it

IF it is the states of one thing:
### Draw a `mermaid` state diagram, with a start dot, and each arrow named by the event that moves it
"A session moves" is an event, and never a state.

IF it is numbers over time or across things, or a screen he can try:
### Make it a small page about that one thing, with its look from /design
What opens when he points or presses is formatted as the post is. Look at it in each state, also at `--width 390`.

IF it is a picture:
### Upload it with `cmod board upload <path>`, and place `![<what it shows>](attachment:<id>)` under the sentence it proves

For an architecture, go on with the steps.

## 1. Learn the whole architecture around the point

### Read every System the point touches, and each one that calls it or that it calls
Its whole public API from its `Module.md` and entry points, what it keeps, and who else keeps the same fact. Take each name and call from the code as it is.

IF the drawing proposes something:
### Try at least three shapes of the Modules before you draw one
Move what a System keeps, split it, or join two, and write the whole API each shape would have. Draw the one with the fewest calls that gives everybody all they have.

## 2. Write the data in this Template, as `<name>.json`

  {
    "precedent": "<the System this copies>: <the part copied>",
    "systems": [
      { "id": "sender", "name": "Sender", "in": "<the id of the System around it>",
        "does": "<its purpose, in at most six words>",
        "main": true,
        "owns": ["<data it keeps, or a decision it makes>", { "text": "<another>", "diff": "added" }],
        "api": [{ "call": "list()" },
                { "call": "send(event)", "was": "send(event, platform)", "does": "<what the caller gets>", "diff": "changed" }],
        "wrong": "<what goes wrong in it today, from something that happened>",
        "why": "<why it changes>", "diff": "changed" },
      { "id": "shop", "name": "Shop", "does": "<its purpose>", "around": true, "api": [{ "call": "order(id)" }] }
    ],
    "calls": [
      { "from": "shop", "to": "sender", "does": "<what goes over, in at most four words>", "was": "<what goes over today>",
        "diff": "changed", "wrong": "<what goes wrong on this way today>" }
    ],
    "flows": [
      { "name": "<one thing that happens, such as a buyer pays>",
        "steps": [{ "from": "shop", "to": "sender", "text": "<what happens here>", "diff": "added" }] }
    ]
  }

- `api` and `owns` list all that the System has once the change is made, and all it loses, never only what is new.
- `diff` is `added`, `removed`, or `changed`, and stands on everything the change touches. What moves from one System to another is `removed` in the first and `added` in the second, with the same words.
- `around` stands on each System that the change does not touch and that calls, or is called by, one it does.
- `main` stands on the one System the point is about.
- A flow has the steps of today as `removed`, and the new ones as `added`. Each follows one of the calls.
- Whatever has nothing to say is left out.

IF the drawing shows no change:
### Leave out every `diff`

IF two Systems solve two problems, such as a process and the tool it uses:
### Draw each one alone, in its own section

## 3. Draw it, and look at it in each state
`python3 ~/.claude/skills/show-me/draw.py <name>.json /tmp/<name>.html`, then `cmod artifacts preview /tmp/<name>.html`, also with `--width 390`.

## 4. Publish it, and place it under the sentence it proves
`cmod artifacts publish /tmp/<name>.html --title "<what it shows>"` prints its id. Put `![<what it shows>](artifact:<id>)` on a line of its own. The text beside it says none of what the drawing shows.
