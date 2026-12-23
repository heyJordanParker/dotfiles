---
name: present
description: Structure every reply that holds a Proposal, a report, or an Architecture discussion, so the Architect understands it by scanning its headings, first sentences, drawings, and callouts. Use when writing one of those replies.
---

# Present

- The Architect scans a reply from heading to heading, and grasps it without reading every word.
- This Skill owns the reply's structure. communication.md owns its sentences, /show-me owns its drawings, and the cmod replies rules define marks and callouts.
- The Architect is an expert software architect, so explain only what is specific to this project.
- A Proposal or a report copies Completed Staff Work (US Army, 1942): one finished, researched Solution to approve or reject.

## 1. Pick the structure from what the Architect asked for

IF the Architect asked a question:
### Give the answer first and alone, then what proves it
Draw the data, the code, or the Architecture that proves it with /show-me.
"How" asks what each system does today and the change itself: from its design, or what you propose when it has none yet. "Why" asks for the cause.
Never: Problems and Solutions the question did not ask for, or the goal he already gave in place of the how.

IF the reply reports progress on unfinished work:
### Say how far the outcome he asked for is, and what changed since his last message
Name what works now and what does not yet. A number appears only when he gave or asked for it.
Never: a progress word such as "building".

IF the reply is a Proposal:
### Write it as its main idea, then one group per system it changes, with that system's Problem directly above its Solution
Its first lines say what it is and what he gets. The Architect judges a design by the Problem it solves, and he never scrolls to match two parts. Everything about one system is in its one group: its Problem, its Solution, its Capabilities, and its Precedent.
Template:
  **Proposal: <what changes, in his words>**

  > [!IMPORTANT] <who can do what once this ships, in one line>

  > [!CAUTION] <costs money, deletes data, or breaks Users>   <- only when true

  ## <The system, named by what it does>
  <who is stopped today, at which step of their work, how often, and what it costs them, from the thread's Problem line>
  <one case that happened, named by its thread, drawn with /show-me: what they did, and what they got>
  <why it happens, in one sentence>
  <who can do what once this ships, in one sentence>
  <what each folder it changes does in it, and how they connect>   <- only when it changes two or more
  <the same case drawn again as it goes then, with every UX change of the design, in a session as full as his>
  **Capabilities**: <every line of its Capabilities.md, the changes marked + and ->
  **Precedent**: <the one established system it copies whole, whether it still holds once this ships, and each deviation>
  **API**: <every call its Users end up with, the changes marked + and ->   <- only when it changes
  **Depends on**: <each system it uses>
  **Yours to decide:** <the one Capability, UX, or spend that is his>   <- only in the group it is about
  **Replies**
  1. <the exact words he sends to take your recommendation> (recommended)
  2. <each other answer he could really give, in the words he would type>

  ## Not building   <- only when a reader could expect this change to build something it will not
  <small>One line per Non-goal.</small>

IF the reply reports finished work:
### Write it as its main idea, then one group per Capability, all of it in the reply
A link only proves what the reply already shows.
Template:
  > [!IMPORTANT] <the main idea, in one line>
  > [!CAUTION] <costs money, deletes data, or breaks Users>   <- only when true

  ## <What the User gets>
  <the group's main idea, in one sentence>   <- plain text, never highlighted
  <one /show-me drawing, its changes marked + and ->
  <small>Copies <Precedent>: <the part copied></small>
  <details><summary>Evidence</summary>, holding <command> → <result>

  ## Not building   <- only when a reader could expect this change to build something it will not
  <small>One line per Non-goal.</small>

## 2. Shape each group

### Open every level with its main idea
The reply, each group, and each paragraph start with the idea the rest supports, as in Minto's Pyramid Principle. Highlight only the reply's main idea. The red Caution callout appears only when the change costs money, deletes data, or breaks something a User runs today.
Never: meta commentary, a map, an index, an overview of every topic, a callout that lists the groups, a topic in two groups, a table of words, a pile of bullets, or a sentence telling the Architect to approve, reply, or answer.

### Write about the system, never about the post
Every sentence says what a User, a system, or the change does.
Never: what the post is, what it replaces, how it differs from an earlier revision, "here is", "as you approved", or "it asks you nothing".

### Show every change as a diff, with its reason on the line it explains
Each changed line of code, API, Capability, UI text, or rule sits in a `diff` block, the old line `-` and the new line `+`, so it draws red and green. The reason for a line follows it as `  <- why`. A drawing carries each note on the part it explains.
Example:
  ```diff lang="csharp" title="app/Thumbnails.sharp"
  -    return images.map(image => image.resize(200, 200));
  +    return images.parallel().map(image => image.resize(200, 200));  <- every core
  ```
Never: a paragraph above or below a diff that explains its lines, or a new line without the old one.

### Keep each fact inside the group of the system it explains
Never: a heading of its own for a Precedent, a release, a cost, a risk, or an example.

IF a decision is the Architect's:
### End its group with the replies he would send, the recommended one first
He picks from a list on top of his message box, so each is the whole answer, in the words he would type.
Never: a reply that is only there to lose.

### Name whose work, project, and folder each one is
"You" means the Architect, so it fits only what he uses himself. Every other User is named by who they are and what they are doing, and their project and its folders are named as theirs.
Example: "A developer starts a new console project and adds a database. Their `app/Module.sharp` lists it."

### Name a system or a Problem in every heading of a Proposal
The Architect reads headings first, and a path or a word such as "Modules" tells him neither what changes nor why two folders share a section.
Example: "## PHP#'s dependency injection", then "The compiler, `sharp/mago`, reports a class whose service is missing. The runtime, `ext/sharp`, builds the class by the same rule."

### Write each sentence so it is true and complete without the design
Its subject is a person or a named thing, and its verb says what that person or thing does.
Example: "I propose that a developer binds `Migrations` in one line, and it uses the database bound above it."
Never: "gets what it needs", or "works as written".

### Show a UI as a screenshot of the real app, changed with /design
Take it from the running app, with its components and real data, cropped so its text reads.
Never: a page drawn by hand to look like the app.

### Leave a case nobody has hit in the design
A case found by reasoning, or counted at zero, changes nothing he decides, and reads to him as the main risk.

### Write a section only when it holds something
Never: a section that says "nothing", "none", or "not yet".

### Make each group one system in a Proposal, and one Capability in a report
A report's group heading names what the User gets. A Module's drawing names its files.
Never: a group per file or per Problem.

### Recommend one Solution for each decision you own
Research it before the reply, so each group names its Precedent and carries its Evidence.
Never: options for a decision you own, a question, an unverified claim, or a Problem without its Solution.

IF the Proposal has one design:
### Show that design whole, and add no options
Never: a weaker copy of it, "do it or not", or "change it" offered as a choice.

IF the Architecture rests on a direction only the Architect can settle:
### Ask that first, one line for the question and one for each answer, with the Architecture and every call by system right below
Each answer's line says what he gets and loses. The Architecture holds your recommended answers.
Never: an essay, or the questions without reasons or the Architecture.

IF the decision is the Architect's, a Capability, the UX, or money, and two or more designs would each serve Users:
### Show each design as an option he could really pick, with your recommendation noted beside its option
Develop every option as far as the one you recommend, and say what each changes for Users.
Never: a bare yes or no, or an option that is only there to lose.

### Mark a peer Agent's words as a quote
Close the quote with its source in `<cite>`.

IF the reply revises an earlier one:
### Send the whole reply again, with each change marked
A Proposal on the Board is revised in its thread's first post, and the reply that asks holds only what changes for him and the **Replies**, as /board says.
Mark changed words only with `<ins>` and `<del>`, and give each changed group heading `<mark>Updated</mark>`.

## 3. Check and send

Read only the headings, first sentences, drawings, and callouts, as someone who has seen nothing else about this work. The complete answer must be in them, in a Proposal also whose work is blocked today and what they will be able to do. Restructure a reply that fails this, and never append to it.

IF the reply is a final report:
### Check it against everything settled since the session's first message
A report that drops one item settled earlier is the failure.

IF invoked as /present:
### Re-present the previous reply
Rebuild it through this Process and send only the result.
