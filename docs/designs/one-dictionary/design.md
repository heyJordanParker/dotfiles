# One dictionary holds what each word means, for every project

## Request

> The dictionary doesn't fucking exist. You need to propose what the fuck the dictionary is before you define what it does. You can't add features to something that is not fucking there.
> Jordan, 12-26

This design is the dictionary itself: what it keeps, its calls, and how an agent reaches it.

> having our own dictionary sounds useful to explore (right now we have disparate Domain.md dictionaries for EACH project & having the dictionary as an actual tools agents can look up thins in and check OR that can pre-inject stuff in messages can be exceptional)
> Jordan, 12-26

- "disparate Domain.md dictionaries for EACH project": three files that agents load today. The dictionary replaces them.
- "an actual tool agents can look up things in and check": `search(text)`, and `searchInText(text, project)` for a whole text.
- "pre-inject stuff in messages": the session part adds the words a message uses to that message.

> the dictionary concept can be used to ban words & direct agents to correct versions, classify words & tag them so each project can prefetch core definitions (i.e. the current Domain.md files), and so on
> Jordan, 12-26

- "ban words & direct agents to correct versions": a banned word is an entry of its own, with the word to use in its place.
- "classify words & tag them": each word has its project and its tags.
- "each project can prefetch core definitions": `list(project, 'core')` at the start of a session.

> The avoid words are "don't use this word as a synonym for the defined word".
> Jordan, 12-26

A word's non-synonyms and the banned words are two different things, so they are two different fields.

## Related requests

> I don't have one message defining one word. How can we create such a definition & polish it over time?
> Jordan, 12-26

It needs the dictionary first, so it is a design of its own after this one.

## Problem

An agent takes one of our words for something else. 55 words stand in dotfiles for every project, 46 in Dent, and 24 in design-systems. Ten of them are defined in more than one file: Client, Customer, Design, Fluff, Offer, Problem, Process, Product, Solution, and User.

A Dent agent loads two meanings of Design: the design.md of one piece of work, and the content and styling of a Designable. Nothing marks which is meant. An agent of another project can't ask what Dent calls an Offer.

### Cause

1. On 12-26 jarvis tested whether the words Jordan refuses can be found in agents' posts. The only list of wrong words was the "Avoid" lines of two `Domain.md` files, so it ran those over 556 posts. They flagged 1,387 words, nearly all of them right, and Jordan wrote: "they are not a ban list. The avoid words are "don't use this word as a synonym for the defined word". Unfortunately agents misunderstand that as you just did."
2. There was nothing else to ask. A `Domain.md` is text for an agent to read whole. It has no place for a banned word, says once at its top what "Avoid" means, and does not say which project a word belongs to.

**Root cause:** the decision that each repository keeps its words in a text file of its own, loaded whole. It stands in `/domain-design`, "Project language lives in the repo-root `Domain.md`", and in the `@Domain.md` lines of the CLAUDE.md files.
**Also causes:** eight more words with two meanings between dotfiles, Dent, and design-systems. Searched in every project's `Domain.md` and on the Board for "Domain.md" and "dictionary".
**Proof:** the run over the 556 posts, and the lines themselves: `**Design**` and `**User**` stand in both files that a Dent agent loads. With words that carry their project and a field for banned words, both questions have an answer.
**Decided by:** the dotfiles orchestrator, for `/domain-design`. A new system is Jordan's.

## Why

An agent uses a word as Jordan means it, in any project, without him explaining it again.

## Goal

none

## Current state

An agent gets the shared file, and Dent's in Dent, whole at its start. Whoever changes a word edits the file and pushes it.

## Solution

One dictionary keeps every word of every project, copied to all computers. An agent starts with the core words of its project, gets a further word together with the message that uses it, and can look any word up.

## Ways

| What Jordan wants, or has today | An index over the files | One file in one repository | One dictionary |
| --- | --- | --- | --- |
| One place instead of a file for each project | no | yes | yes |
| A tool to look a word up | yes | yes | yes |
| A message brings the words it uses | yes | yes | yes |
| Banned words with the right one | yes | yes | yes |
| Tags, and core words for each project | yes | yes | yes |
| A changed word holds for every agent at once | no | no | yes |
| What a word meant before | yes | yes | yes |

An index leaves the ten double definitions in place, and needs every repository on every computer. In both ways with files, an agent on another branch or computer keeps the old meaning until it pulls.

## User's perspective

An agent of any project can ask what a word means. Every word it gets at its start today it still gets there.

Jordan corrects a word by telling any agent, or by opening it in his editor with `dictionary edit <word>`, as he can open the file today.

## UX

A Dent agent reads "the design is broken" and looks the word up:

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
- **Dictionary in a session**, a mod. It puts words into an agent's context in two ways:
  - Push: cmod asks each mod before an agent reads a message, with `beforePrompt`. The mod calls `searchInText(message, project)`, which compares words and runs no model, and returns the words as its `note`, which cmod puts beside the message. At a start and in a subagent's first prompt it adds the core words. It knows which words the session has, and sends one again only once it changed or a compaction took it.
  - Pull: the tool `search_dictionary(text)`.

A post that reaches an agent in the middle of its work comes as context of a tool's result, and `beforePrompt` is not documented to hear it. The builder proves that way first.
- **`scripts/sync.py`** stops copying `Domain.md`. Jordan uses no Codex.

The program and the mod are apart because scripts and people need the words without a session.

It is a project of its own, `dictionary`, built as totalrecall is. dotfiles holds texts, and no programs that serve them. totalrecall holds no instructions, by its decision 0007. rulebook owns checks. cmod knows no mod built on it, by its decision 0011.

No check refuses an agent anything.

The five questions:

1. It copies one system, Phrase's term base. The one part from elsewhere is that Jordan's words arrive by hook, because an agent has no pane beside its text.
2. dotfiles keeps its Precedent. Its `Domain.md` goes.
3. The work needs one fact for each word: what it means, in which project. What a session already has is worked out from what was sent.
4. No, so the files go.
5. Each action is one call: look up, find in a text, list, save, delete.

The three `Domain.md` files move into the dictionary with every word tagged `core`, and each heading above a word as a tag, so no agent starts with less. `/domain-design`, `/module-files`, `/naming`, `/cc`, and `/prompt-audit` name the dictionary in place of the file.

Decision it adds: one dictionary holds the words of every project. Rejected: a file for each project, because an agent can ask it for nothing.

## Dictionary, in the new project `dictionary`

### Capabilities

- An agent can look up what a word means in every project.
- An agent can find each word and each banned word a text uses.
- An agent can list a project's words by tag.
- An agent can add a word, or change what it means.
- An agent can ban a word and name the one to use.
- An agent can read what a word meant before, and who changed it.
- Jordan can change a word in his editor.

### Precedent

Phrase's term base. A concept holds its terms, a definition, a domain, and a note. A term is allowed or `forbidden`. Its API searches a term base by term, and finds the terms in a text. Its editor shows the terms of the open segment beside it.

Deviation: a project stands where Phrase has a term base of its own for each client, so one search covers all.

### API

- `search(text)`: the words with that name, or with it in their meaning, from every project, each with what it meant before
- `searchInText(text, project)`: each word and banned word the text uses, those of the project and of every project
- `list(project, tag)`: the words of the project and of every project, with that tag
- `save(word)`: adds or changes a word, and keeps what it meant before
- `delete(word)`: takes a word out

Each is also a command: `dictionary search [--history]`, `check`, `list`, `edit`, and `delete`.

### Depends on

- cmod: `cmod/Database`, and the program's life

## Dictionary in a session, in the new project `dictionary`

### Capabilities

- An agent starts with the core words of its project.
- An agent gets the words a message uses together with that message.
- An agent can look a word up with a tool.

### Precedent

The term pane of Phrase's editor.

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
- A session gets a word once with a message, not again with the next one, and again after the word changed.
- A word saved on one computer is found on another.

Measured on 84 of Jordan's newest posts: half use at most 1 shared word, and nine in ten at most 6.

## Done when

A Dent agent asked what a Design is names both meanings with their projects, and no `Domain.md` is loaded anywhere.

## Revisions

- 1: the dictionary itself, without the features that build on it
- 3: no Codex, and how a word reaches an agent, by push and by pull
