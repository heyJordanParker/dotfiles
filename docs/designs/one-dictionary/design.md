# One dictionary holds what each word means, for every project

## Request

> The dictionary doesn't fucking exist. You need to propose what the fuck the dictionary is before you define what it does.
> Jordan, 12-26

This design is the dictionary itself: what it keeps, its calls, and how an agent reaches it.

> having our own dictionary sounds useful to explore (right now we have disparate Domain.md dictionaries for EACH project & having the dictionary as an actual tools agents can look up thins in and check OR that can pre-inject stuff in messages can be exceptional)
> Jordan, 12-26

It replaces the three files. An agent looks words up with `search(text)`, and `check(text, project)` checks a whole text.

> why the f*ck would the AGENT need my words? doesn't the agent already HAVE my words in my f*cking message?
> the problem is that the AGENT doesn't use my f*cking words. Or correct terms.
> And I might not HAVE ALL the f*cking words the agent needs in my last message. Obviously.
> Jordan, 12-26

Nothing is added to his message. An agent has its project's words from its start, and what it writes is checked before anybody reads it.

> Also keep in mind that SOME words will have different meanings in SOME projects.
> (i.e. "the test suite" might be one thing in a php# project and a different in dent – different stacks, tools, etc)
> Jordan, 12-26

A word belongs to one project or to all, and each project can give the same word its own meaning.

> the dictionary concept can be used to ban words & direct agents to correct versions, classify words & tag them so each project can prefetch core definitions (i.e. the current Domain.md files), and so on
> Jordan, 12-26

A wrong word is an entry of its own with the word to use, each word has its project and its tags, and `list(project, 'core')` gives the core words at a start.

> The avoid words are "don't use this word as a synonym for the defined word".
> Jordan, 12-26

A word's non-synonyms and the banned words are two different things, so they are two different fields.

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

One dictionary keeps every word of every project, copied to all computers. An agent starts with the words of its project, and can look any other word up. Whatever it writes is compared with the dictionary before it goes out, and a wrong word comes back with the right one.

## Ways

One dictionary is the only way in which a changed word holds for every agent at once. An index over the files and one file in one repository both leave the old meaning on each branch and computer that hasn't pulled. [ways.md](ways.md) compares all three by what Jordan wants, and answers the five questions.

## User's perspective

Jordan reads his own words in what agents write. He corrects a wrong word once: the agent he corrected saves it, and no agent of that project can send it again. A word nobody corrected yet still gets through.

An agent of any project can ask what a word means, and still starts with every word it gets today.

Jordan corrects a word by telling any agent, or by opening it in his editor with `dictionary edit <word>`, as he can open the file today.

## UX

A Dent agent answers Jordan with "Open card shows the offer". The answer doesn't go out, and the agent reads:

```text
Dent has no "card". Say "record": one Contact, Offer, or Product in the admin.
```

It writes "Open record shows the offer", and Jordan reads that.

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

- **Dictionary**, a program: the only one that writes words. It keeps them in a `cmod/Database` with `isReplicated`, which anyhost copies to every computer, as it does the Board's.
- **Dictionary in a session**, a mod. At a start, in a subagent's first prompt, and after a compaction it gives the agent the words of its project and those of every project. It offers the tool `search_dictionary(text)`. It adds nothing to a message.
- **rulebook**, which exists, already reads each reply, Board post, and file of an agent before it goes out, and can refuse it with a reason. One rule of dotfiles hands the text to `check(text, project)`, and refuses with what comes back. Quotes and code are left out, because they hold other people's words.

`check` compares words and runs no model, so a post with no wrong word costs an agent nothing. It looks only for words saved as wrong. The "Avoid" lines are no such words, so an agent reads them as part of a word's meaning.

- **`scripts/sync.py`** stops copying `Domain.md`. Jordan uses no Codex.

The program and the mod are apart because scripts and people need the words without a session. [ways.md](ways.md) says why it is a project of its own.

The three `Domain.md` files move into the dictionary with every word tagged `core`, so no agent starts with less. The Skills that name `Domain.md` name the dictionary.

Decision it adds: one dictionary holds the words of every project. Rejected: a file for each project, because an agent can ask it for nothing.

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
- `save(word)`: adds or changes a word, and keeps what it meant before
- `delete(word)`: takes a word out

Each is also a command: `dictionary search [--history]`, `check`, `list`, `edit`, and `delete`.

### Depends on

- cmod: `cmod/Database`, and the program's life

## Dictionary in a session, in the new project `dictionary`

### Capabilities

- An agent starts with the core words of its project, and has them again after a compaction.
- An agent can look a word up with a tool.

### Precedent

The term pane of Phrase's editor. Its quality check, which reports a forbidden term before a translation is handed over, is the rule in rulebook.

### API

- `search_dictionary(text)`: the tool, for the agent

### Depends on

- cmod: `@cmodjs/core`
- Dictionary

## Related work

Decisions: totalrecall 0007 keeps instructions out of totalrecall. cmod 0011 keeps mods out of cmod. cmod 0017 allows cmod only critical fixes, and this needs no change there.
Designs: none
Other projects: Dent and design-systems each drop their `Domain.md` and the line that loads it.

## Overlaps

The ten double words. Each meaning stays a word of its own, with its project.

## Verification

- `dictionary search design` prints both meanings, each with its project.
- A new Dent session holds every word that it gets from the two files today, compared word by word.
- A Dent agent asked to write "Open card" in a post gets the right word back, and the post that arrives holds it. An agent of another project can write "card".
- The 556 posts are checked again with the words Jordan refused saved as wrong, and each hit is one he would refuse.
- A word saved on one computer is found on another.

## Done when

A word Jordan corrected once in Dent no longer reaches him from any Dent agent, a Dent agent asked what a Design is names both meanings with their projects, and no `Domain.md` is loaded anywhere.

## Revisions

- 1: the dictionary itself, without the features that build on it
- 3: no Codex, and how a word reaches an agent, by push and by pull
- 4: nothing is added to a message. What an agent writes is checked instead, and a word can mean something else in each project
