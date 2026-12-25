---
name: present
description: Structure every reply that holds a Proposal, a report, or an Architecture discussion, so the Architect understands it by scanning its headings, first sentences, drawings, and callouts. Use when writing one of those replies.
---

# Present

- The Architect scans a reply by its headings.
- This Skill owns the reply's structure, communication.md its sentences, /show-me its drawings, and cmod's rules its marks and callouts.
- The Architect is an expert software architect, so explain only what is specific to this project.
- A report copies Completed Staff Work (US Army, 1942): one task's finished, researched result.

## 1. Pick the structure from what the Architect asked for

IF the Architect asked a question:
### Quote his question, then the answer alone, then what proves it
Draw the data, the code, or the Architecture that proves it with /show-me.
"How" asks what each system does today and the change itself: from its design, or what you propose when it has none yet. A design he corrected gets its new Solution through /board's steps for his correction, never in an answer. "Why" asks for the cause.
Never: Problems, Solutions, or a recommendation the question did not ask for, or the goal he already gave in place of the how.

IF the reply reports progress on unfinished work:
### Say how far the outcome he asked for is, and what changed since his last message
Name what works now and what does not yet. A number appears only when he gave or asked for it.
Never: a progress word such as "building".

IF the reply is a Proposal:
### Write it and check it with [proposal.md](references/proposal.md), and give no other reply its shape
A Proposal brings him an accepted design to approve. An answer, a report, and a question bring him none, so they hold no Problem and Solution groups, no plan, and no request to approve.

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

  ## Not building   <- only what a reader could expect this work to build
  <small>One line per Non-goal.</small>

## 2. Shape each group

### Give every level one idea with /principle-rule-of-one, and open with it
A heading states the one idea of its group, and the text, examples, drawings, and artifacts under it expand on that idea alone. A second idea gets a heading or a paragraph of its own, at the level its importance gives it. After his quoted words, each reply, group, and paragraph starts with the idea the rest supports, as in Minto's Pyramid Principle. Highlight only the reply's main idea. The red Caution callout appears only when the change costs money, deletes data, or breaks something a User runs today.
Never: meta commentary, a map, an index, an overview of every topic, a callout that lists the groups, a topic in two groups, a table of words, a pile of bullets, or a sentence telling the Architect to approve or answer.

### Write about the system, never about the post
Every sentence says what a User, a system, or the change does.
Never: what the post is, what it replaces, how it differs from an earlier revision, "here is", "as you approved", or "it asks you nothing".

### Show the system as it stands after the change, never the lines that changed
Draw its parts, what each one does, and how they connect, with `-` and `+` on each part, API call, Capability, or UX step it removes or adds, and the reason on it as `  <- why`.
Example:
  ```diff title="A shop's pictures"
    Upload   <- keeps the original
  - Page     <- resized it on every visit
  + Resizer  <- makes each size once
  ```
Code stands in it only when he asks for it. A Prompt's lines do only when he decides or corrects their wording, copied old and new.
Never: a list of edits, a paragraph that explains a drawing, or a story of what an agent did and now does.

### Keep each fact inside the group of the system it explains
Never: a heading of its own for a Precedent, a release, a cost, a risk, or an example.

IF a decision is the Architect's:
### End its group with the replies he would send, the recommended one first
He picks from a list on top of his message box, so each is the whole answer, in the words he would type.
Never: a reply that is only there to lose.

### Name whose work, project, and folder each one is
"You" means the Architect, so it fits only what he uses himself. Name every other User by who they are and what they do, and their project and its folders as theirs.
Example: "A developer starts a new console project and adds a database. Their `app/Module.sharp` lists it."

### Show a UI as a screenshot of the real app, changed with /design
Take it from the running app, with its components and real data, cropped so its text reads.
Never: a page drawn by hand to look like the app.

### Give a report one group per Capability, named by what the User gets
A Module's drawing names its files.
Never: a group per file or per Problem.

### Write a section only when it holds something
Never: a section that says "none" or "not yet".

### Recommend one Solution for each decision you own
Research it before the reply, so each group names its Precedent and carries its Evidence.
Never: options for a decision you own, an unverified claim, or a Problem without its Solution.

IF the Architecture rests on a direction only the Architect can settle:
### Ask that first, one line for the question and one for each answer, with the Architecture and every call by system right below
Each answer's line says what he gets and loses. The Architecture holds your recommended answers.
Never: an essay, or the questions without reasons or the Architecture.

### Mark a peer Agent's words as a quote
Close the quote with its source in `<cite>`.

IF the reply revises an earlier one:
### Send the whole reply again, with each change marked
A Proposal whose design he corrected is sent again only from the new design, once Jarvis accepted it. One he corrected only in its wording is sent at once.
Mark changed words only with `<ins>` and `<del>`, and give each changed group heading `<mark>Updated</mark>`.

## 3. Check and send

Read only the headings, first sentences, drawings, and callouts, as someone who knows nothing else. They hold the complete answer. Restructure a reply that fails this, and never append to it.

IF the reply places an artifact:
### Read it once more with every artifact left out
The formatted text still gives the whole answer, each artifact shows one thing under the sentence it proves, and none repeats the text. Move an answer that stands only in an artifact back into the reply.
Never: a reply that is a sentence and one artifact holding the rest.

IF the reply is a final report:
### Check that it holds every item settled since the session's first message

IF invoked as /present:
### Re-present the previous reply
Rebuild it through this Process and send only the result.
