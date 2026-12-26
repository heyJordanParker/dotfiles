---
name: show-me
description: Draw one topic's Architecture, Public API, flow, Capability, or UX as a diffed tree or a diagram, inside that topic's section of a reply or a Board post. Use on every reply section that explains code, Architecture, a change, a name, or a finding.
---

# Show Me

- The Architect reviews Capabilities, UX, and Architecture, never the lines that changed, and scans a reply instead of reading it word for word.
- This Skill owns every drawing in a reply. communication.md owns its sentences, and /present owns its structure when it holds a Proposal or a report.
- Every drawing in a terminal reply lives in the reply, in a code block the terminal renders or an artifact placed between its lines.
- Each drawing shows one idea, per /principle-rule-of-one, inside the section of its topic, as communication.md groups a reply.

IF the drawing goes into a Board post:
### Draw it in the form the browser app draws
The Architect reads the Board in the browser app, on his Mac and his phone, where box characters and code-block trees read terribly.
- An Architecture, a flow, a sequence, states, or entities: a `mermaid` fence with a `title`, flowing top to bottom, every arrow labeled with its behavior.
- A code, Prompt, or step change: a `diff` fence.
- A tree: a nested list.
- Data, a screen he can try, or anything Mermaid has no diagram for: an artifact, made as step 1 says.
- Who does what, by when, and in which thread: prose, and only what changes something for him.
- A picture, such as a screenshot: `cmod board upload <path>` prints its id, and `![<what it shows>](attachment:<id>)` on its own line draws it inside the post, right under the sentence it proves. Never `--attach` a picture, because it draws below the whole post.
Never: an attached HTML page, box-drawing characters, an ASCII tree, or a file path in place of the drawing.
Example:
  Every access check asks a Group, so a Team and each later kind of group share one check.
  ```mermaid title="One access check"
  flowchart TB
    access["AccessService"] -->|calls includes| group["Group"]
    team["Team"] -->|implements| group
  ```

## 1. Draw each idea under the sentence that states it

Pick the smallest drawing that proves the idea. The sentence above it states the idea in terms of Users, Capabilities, or maintenance. Draw the shape around this topic's change, because the unchanged parts are what the Architect judges the change against.
Never: a map, an index, or an overview drawing of every topic the reply covers.

### Diff every change
Put `+` or `-` as the first character of each added or removed row, in trees, step lists, and code alike. Mark an item edited in place with a `*` suffix.

### Keep drawings vertical
The terminal breaks things placed side by side. Flow every drawing top to bottom, one item per row, with room after each row for a `<-` note.
Never: Mermaid in a session reply, which the terminal shows as source, two boxes on one row, or labels in a column beside their values.

### Show data as an artifact
An artifact is a small live page inside the reply, about one thing. The Architect understands data fastest when he sees it organized, so draw numbers over time or across projects as a chart, and let him press for the detail behind it. The reply stays formatted text, and the artifact adds only what words can't show.
1. Write one self-contained `.html` file in /tmp, and design its look with /design. `cmod artifacts --help` lists the app's colors. Each number says in his words what it counts, and what opens when he points or presses is drawn and formatted as the reply is, never a line of small text.
2. Look at it with `cmod artifacts preview <file>`, also at a phone's width with `--width 390`. A page that changes when he points or presses gets opened with /test-website, and each of its states pointed at and pressed, before he sees it.
3. `cmod artifacts publish <file> --title "<title>"` prints its id. Publish a newer version with `--to <id>`, and it changes in place.
4. Put `![<title>](artifact:<id>)` on its own line, right under the sentence that states its point.
Never: a table, in Markdown, in a code block, or inside the artifact, a whole reply or Proposal in one artifact, or an artifact that repeats the text beside it.

## 2. Draw a topic's Public API as an annotated file tree

One tree serves one file or many. Start it at a folder named by its path from the session's working folder, so cmod links every file row to its file. List every public method of each file this topic's change reaches, changed or not, plus the other methods the change relies on. A note after `<-`, under nine words, says why the row exists or changed.
Example:
  Only a team's owner can delete it now, and one `sync()` replaces two grant methods.
  ```diff
    app/
    ├── Teams/TeamService.php*
  - │   ├── delete(Team $team): void
  + │   ├── #[OwnerOnly] delete(Team $team): void  <- admins deleted teams by mistake
    │   └── create(string $name, User $owner): Team
    └── Billing/
        ├── AccessService.php*                   <- access follows the paid order
  +     │   ├── sync(Order $order): void         <- one path for every purchase
  -     │   ├── grantOrder(int $orderId): void
  -     │   └── grantItem(OrderItem $item): void
  +     └── PriceSnapshot.php                    <- the price at checkout
  +         └── of(Order $order): PriceSnapshot
  ```

The same tree shows a database table with every column, and a name under review among its neighbours.

## 3. Show the lines of code he asks for, or of a Prompt whose wording he decides or corrects, as diffs

Every other change is drawn as the system it leaves, by the sections around this one. Above each diff, write what the diff cannot show, ending in a colon. Open the fence as `diff`, with `lang` set to the file's language and `title` set to its path from the working folder, one file per diff. Summarize the code around the change in comments, and mark skipped lines with `⋯`.
Example:
  The check before any grant:
  ```diff lang="php" title="app/Billing/AccessService.php"
    public function sync(Order $order): void
    {
  -     if ($order->synced_at !== null) {
  +     if ($this->grants->existFor($buyer, $order)) {
            return;
        }
        // grants every product, then emails the buyer
    }
  ```

IF a Prompt change rewrites more than one section:
### Show each rewritten section's diff inside its own topic
Show a smaller Prompt change as its full diff.

## 4. Draw Architecture, flows, and logic as vertical diagrams

Stack boxes from the entry point down to the final effect. Each system, program, or place has its own box with its exact name, and a box lists, one per row, only its own methods or fields the idea needs, never the systems it stands for. Every arrow names its behavior, such as `calls`, `reads`, `writes`, or `emits`. A reshaped Architecture is two diagrams, before above after.

Draw each call where it runs. Callers of one kind that call different programs have no one owner, and the design changes before it is drawn.
Example:
  Every access check asks a Group, so a Team and each later kind of group share one check.
  ```
  ┌──────────────────┐
  │ AccessService    │
  │ ├── check()      │
  │ └── sync()       │
  └────────┬─────────┘
           │ calls includes()
           ▼
  ┌──────────────────┐
  │ Group            │
  └────────▲─────────┘
           │ implements
  ┌────────┴─────────┐
  │ Team             │
  └──────────────────┘
  ```

Draw a paragraph's logic as a call tree or pseudocode. Draw states as a UML state machine, one for each thing whose state changes: a start dot, a rounded box per state, and each arrow named by the event that moves it. A situation such as "a session moves" is an event, never a state.
Example:
  ```
  running
     ├── answer written ──> ok
     ├── non-zero exit ───> failed
     └── cancel ──────────> cancelled
  ```

## 5. Draw a Capability or a UX change inside its topic

Agents leave these out, and the Architect designs with them. Each is a tree, so any row can carry a `<-` note.

### Draw the Capability with its WHY when the topic adds, removes, or changes one
Template:
  ```diff
    Checkout                         <- the Module that owns them
  + ├── retry a failed payment       <- 4% of buyers leave after a decline
    └── pay with a saved card
  ```

### Draw the UX as numbered steps when what the User does changes
Template:
  ```diff
    1. The buyer presses Pay
  + 2. The buyer sees "Card declined" and a Retry button
  + 3. The buyer picks another card and presses Retry
    4. The buyer sees the receipt
  ```
