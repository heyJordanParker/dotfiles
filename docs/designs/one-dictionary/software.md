# The dictionary as software

It is a command, `dictionary`, in a repository of its own, `~/Developer/dictionary`. A small mod beside it runs in each Claude Code session. TypeScript on Bun, laid out as totalrecall is.

## Files

- `cli/`: the command
  - `src/word.ts`: what one word holds
  - `src/dictionary.ts`: the API, which is the only code that reads or writes words
  - `src/store.ts`: the words in cmod's database, `mod:dictionary`, one document a word
  - `src/editor.ts`: opens one word as a text file in the editor, and saves what comes back
  - `src/main.ts`: the commands
  - `tests/dictionary.test.ts`
- `src/mod.ts`: gives a session its project's words, and the tool `search_dictionary`
- `hooks/`, `setup/`, `.claude-plugin/`: what cmod needs to load the mod and install the command

In dotfiles, one rule is new: `packages/rulebook/rules/block-wrong-words.ts`, which runs `dictionary check`.

## What a word holds

```ts
type Word = {
  name: string
  project: string | null   // null is every project
  meaning: string
  notSynonyms: string[]
  tags: string[]
  before: { meaning: string; by: string; until: string }[]
}
type WrongWord = { name: string; project: string | null; say: string }
```

The database keeps only the newest body of a document, so a word holds in itself what it meant before.

## API

```ts
search(text: string): Entry[]
check(text: string, project: string): Finding[]
list(project: string, tag?: string): Entry[]
save(entry: Entry): void
delete(entry: Entry): void
```

`Entry` is a `Word` or a `WrongWord`. A `Finding` holds the line, the wrong word, the one to say, and its meaning.

## Commands

```text
dictionary search <word> [--history]
dictionary list [--tag <tag>]
dictionary check [<file>]
dictionary save <word> <meaning>
dictionary save <word> --say <word>
dictionary edit <word>
dictionary delete <word>
```

`--project` names the project, and the folder's own is the default. `check` ends with 1 when it found a wrong word.

## What was tried

A throwaway version with the 125 words of the three `Domain.md` files ran `search`, `list`, `save`, and `check`. `search design` printed both meanings. `check` found "short phone", and left a quote and "card on file" alone. It took about 0.05 seconds as a built program.

In one Dent thread, agents wrote "card" 117 times, mostly for cards Dent's screens really have, so a wrong word is saved as precisely as it was refused.
