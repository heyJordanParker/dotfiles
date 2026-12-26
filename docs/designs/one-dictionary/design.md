# One dictionary holds what each word means, for every project

## Request

> The dictionary doesn't fucking exist. You need to propose what the fuck the dictionary is before you define what it does.
> Jordan, 12-26

> what is the FILE F*CKING STRUCTURE. Or API? or something for me to imagine how THE F*CK does this software looks?
> not just how it INTERACTS with other shit
> Jordan, 12-26

> we're not building new software in typescript. As I said.
> Jordan, 12-26

This design is the dictionary itself. It is written in PHP#, and nothing of it in TypeScript. [software.md](software.md) holds its files, its data, and its commands. [request.md](request.md) holds everything else he asked of it, each with the part that does it.

## Related requests

> I don't have one message defining one word. How can we create such a definition & polish it over time?
> Jordan, 12-26

It needs the dictionary first, so it is a design of its own after this one.

## Problem

An agent names a thing with a word that isn't ours. A Dent agent put "Open card" on a button, and Jordan wrote: "what the F*CK is a card & who told you that we have CARDS in the f*cking UI??" Others wrote of a "redraft", a "tip", and a "score", and he had to ask what each is. His correction stays in its thread, so the next agent can write the same word again.

An agent also takes one of our words for something else. 55 words stand in dotfiles for every project, 46 in Dent, and 24 in design-systems. Ten of them are defined in more than one file: Client, Customer, Design, Fluff, Offer, Problem, Process, Product, Solution, and User.

A Dent agent loads two meanings of Design, and nothing marks which is meant.

### Cause

1. An agent gets our words once, as a text at its start. Nothing compares what it writes later with them, and a word Jordan refused has no place in that text.
2. A `Domain.md` is a text to read whole, so nothing can ask it for a word. Its "Avoid" lines look like a list of wrong words and are none: run over 556 posts, they flagged 1,387 words, nearly all of them right. Jordan: "they are not a ban list."
3. It does not say which project a word belongs to.

**Root cause:** the decision that each repository keeps its words in a text file of its own, loaded whole. It stands in `/domain-design`, "Project language lives in the repo-root `Domain.md`", and in the `@Domain.md` lines of the CLAUDE.md files.
**Also causes:** ten words with two meanings between dotfiles, Dent, and design-systems.
**Proof:** the run over the 556 posts, and `**Design**` and `**User**`, which stand in both files that a Dent agent loads.
**Decided by:** the dotfiles orchestrator, for `/domain-design`. A new system is Jordan's.

## Why

An agent uses a word as Jordan means it, in any project, without him explaining it again.

## Goal

none

## Current state

An agent gets the shared file, and Dent's in Dent, whole at its start. No program reads the words it writes against them. Whoever changes a word edits the file and pushes it.

## Solution

One dictionary, a server in PHP#, keeps every word of every project for all computers. An agent starts with the words of its project, and can look any other word up. Whatever it writes is compared with the dictionary before it goes out, and a wrong word comes back with the right one.

## Ways

One dictionary is the only way in which a changed word holds for every agent at once. An index over the files and one file in one repository both leave the old meaning on each branch and computer that hasn't pulled. [ways.md](ways.md) compares all three by what Jordan wants, and answers the five questions.

## User's perspective

Jordan reads his own words in what agents write. He corrects a wrong word once: the agent he corrected saves it, and no agent of that project can send it again. A word nobody corrected yet still gets through.

An agent of any project can ask what a word means, and still starts with every word it gets today.

Jordan corrects a word by telling any agent, or by opening it in his editor with `dictionary edit <word>`, as he can open the file today.

## UX

Jordan told Dent to say "Duo" and not "short phone". A Dent agent answers him with "I tried the menu on a short phone". The answer doesn't go out, and the agent reads:

```text
Dent has no "short phone". Say "Duo": the iPhone Duo, the one short phone Dent's pages are tried on.
```

It writes "I tried the menu on the Duo", and Jordan reads that.

A word can mean something else in each project, and looking it up shows both:

```text
$ dictionary search design
Design, in every project
  The contract for one piece of work, kept in one design.md.
  Not a synonym: plan, roadmap, spec
Design, in Dent
  The content and styling of a Designable, built in the Designer.
  Not a synonym: layout, template, markup
```

There is no new screen. No `UX.md` changes.

## Architecture

- **Dictionary**, a server on dev-nbg-1: the only one that writes words. It keeps them in SQLite, and answers inside our private network. There is one copy of each word, so a changed one holds for every agent on every computer from the next call on.
- **The `dictionary` command**, on every computer: a client of that server with the same calls. Agents, rulebook, the start hook, and Jordan all use it.
- **The start hook**, in dotfiles: at a start, after a compaction, and in a subagent's first prompt it runs `dictionary list --tag core` and gives the agent what it prints. It runs once for the words of every project and once for the project's own, because Claude Code takes at most 10,000 characters from each hook. Today's words take 7,901 and 6,977. It adds nothing to a message.
- **rulebook**, which exists, already reads each reply, Board post, and file of an agent before it goes out, and can refuse it with a reason. One rule of dotfiles hands the text to `dictionary check`, and refuses with what comes back. Quotes and code are left out, because they hold other people's words.

When the server can't be reached, a text goes out unchecked, and an agent starts without the words and is told so.

`check` compares words and runs no model, so a post with no wrong word costs an agent nothing. It looks only for words saved as wrong. The longest word it knows wins, so "open card" can be wrong while "card on file" and Dent's other cards stay right. The "Avoid" lines are no such words, so an agent reads them as part of a word's meaning.

- **`scripts/sync.py`** stops copying `Domain.md`. Jordan uses no Codex.

There is no mod, because a mod is TypeScript and nothing here needs one: an agent looks a word up with the command, as it reads the Board. [ways.md](ways.md) says why it is a project of its own.

The three `Domain.md` files move into the dictionary with every word tagged `core`, so no agent starts with less. The Skills that name `Domain.md` name the dictionary.

Decision it adds: one dictionary holds the words of every project. Rejected: a file for each project, because an agent can ask it for nothing, and cmod's database, because only TypeScript reaches it.

## Dictionary, in the new project `dictionary`

### Capabilities

- An agent can look up what a word means in every project.
- An agent can check a text for words we don't use, and gets the right one for each.
- An agent can list a project's words by tag.
- An agent can add a word, or change what it means.
- An agent can save a word as wrong in one project or in all, with the one to use.
- An agent can read what a word meant before, and who changed it.
- Jordan can change a word in his editor.

### Precedent

Phrase's term base. A concept holds its terms, a definition, a domain, and a note. A term is allowed or `forbidden`. Its API searches a term base by term, and finds the terms in a text. Its editor shows the terms of the open segment beside it.

Deviation: a project stands where Phrase has a term base of its own for each client, so one search covers all.

### API

- `search(text)`: the words with that name, or with it in their meaning, from every project, each with what it meant before
- `check(text, project)`: each wrong word the text uses in that project, with the right one and its meaning
- `list(project, tag)`: the words of the project and of every project, with that tag
- `save(word)`: adds or changes a word, or saves one as wrong with the one to say, and keeps what it meant before
- `delete(name, project)`: takes a word out

The server answers each over HTTP, and each is a command with the same name. `dictionary edit <word>` opens a word in the editor.

### Depends on

- PHP#: its server, `Sharp.Data`, and `Sharp.System.Commands`

## The start hook, in dotfiles

### Capabilities

- An agent starts with the core words of its project, and has them again after a compaction.

### Precedent

The term pane of Phrase's editor. Its quality check, which reports a forbidden term before a translation is handed over, is the rule in rulebook.

### API

none

### Depends on

- Dictionary, through its command

## Related work

Decisions: totalrecall 0007 keeps instructions out of totalrecall. cmod 0011 keeps mods out of cmod. dotfiles 0022 has new software written in PHP#.
Designs: none
Other projects: Dent and design-systems each drop their `Domain.md` and the line that loads it.

## Overlaps

The ten double words. Each meaning stays a word of its own, with its project.

## Verification

- `dictionary search design` prints both meanings, each with its project.
- A new Dent session holds every word that it gets from the two files today, compared word by word.
- A Dent agent asked to write "short phone" in a post gets "Duo" back, and the post that arrives holds it. An agent of another project can write "short phone".
- The 556 posts are checked again with the words Jordan refused saved as wrong, and each hit is one he would refuse.
- A word saved on one computer is found on another.

## Done when

A word Jordan corrected once in Dent no longer reaches him from any Dent agent, a Dent agent asked what a Design is names both meanings with their projects, and no `Domain.md` is loaded anywhere.

## Revisions

- 6: a server and a command in PHP#. Revision 5 was a TypeScript program with a mod, and kept its words in cmod's database
- 5: the software itself, in software.md: its files, what a word holds, and its commands. Revision 4 told only how it works with other systems
- 1: the dictionary itself, without the features that build on it
- 3: no Codex, and how a word reaches an agent, by push and by pull
- 4: nothing is added to a message. What an agent writes is checked instead, and a word can mean something else in each project
