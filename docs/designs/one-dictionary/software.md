# The dictionary as software

It is a program, `dictionary`, in a repository of its own, `~/Developer/dictionary`, written in PHP#. One server on dev-nbg-1 keeps the words. The command on each computer calls it.

## Files

- `sharp.toml`: the project's settings
- `app/Words/`
  - `Word.sharp`: what one word means, in one project or in all
  - `WrongWord.sharp`: a word we don't use, and the one to say
  - `Earlier.sharp`: what a word meant before
  - `Finding.sharp`: a wrong word found in a text
  - `Dictionary.sharp`: the API, the only code that reads or writes words
  - `DictionaryData.sharp`: the words in SQLite, through PHP#'s `DbContext`
- `app/Web.sharp`: the server, which gives the API to every computer
- `app/Commands.sharp`: the command, which calls the server
- `app/Module.sharp`: which class gets which
- `app/Migrations/`: the tables
- `tests/Words/DictionaryTests.sharp`
- `bin/dictionary`: starts the command, and opens a word in the editor, because a PHP# program can't open one yet

Two things stand in dotfiles. One hook at a session's and a subagent's start runs `dictionary list --tag core`, once for every project and once for the agent's own. One rule of rulebook runs `dictionary check`. That rule is TypeScript, as each rule of rulebook is.

## What a word holds

```csharp
public class Word
{
    public string name { get; }
    public string? project { get; }          // null is every project
    public string meaning { get; set; }
    public List<string> notSynonyms { get; set; }
    public List<string> tags { get; set; }
    public List<Earlier> before { get; set; }
}

public class WrongWord
{
    public string name { get; }
    public string? project { get; }
    public string say { get; set; }
}

public struct Earlier { string meaning; string by; Instant until; }
public struct Finding { int line; string wrong; string say; string meaning; }
```

## API

```csharp
public class Dictionary
{
    public async List<Word|WrongWord> search(string text);
    public async List<Finding> check(string text, string project);
    public async List<Word> list(string project, string? tag = null);
    public async void save(Word|WrongWord word);
    public async void delete(string name, string? project);
}
```

The server answers each of these over HTTP, inside our private network only.

## Commands

```text
dictionary search <word>
dictionary list [--tag <tag>]
dictionary check <file>
dictionary save <word> <meaning>
dictionary save <word> --say <word>
dictionary edit <word>
dictionary delete <word>
```

`--project` names the project, and the folder's own is the default. `search` also prints what a word meant before. `check` ends with 1 when it found a wrong word.

## What was tried

A throwaway version in PHP# 0.24.219, on the MacBook, with the words of the three `Domain.md` files.

- `search offer` printed both meanings. After `save` changed Dent's, it printed the old one too, with its time.
- `check` found "short phone" for Dent and not for design-systems, and left a quote alone.
- The server answered `check` in 4 ms and took 71 MB. The command took 0.08 processor seconds and 39 MB. A call to dev-nbg-1 and back adds 66 ms, as infinity measured.
- The launcher opened a word in an editor. A PHP# program that started `nvim` itself showed nothing.
- `sharp migrations add` failed in this project, so its tables were made by hand. PHP#'s orchestrator has the case.

Not tried: the server on dev-nbg-1, and the two parts in dotfiles.

In one Dent thread, agents wrote "card" 117 times, mostly for cards Dent's screens really have, so a wrong word is saved as precisely as it was refused.
