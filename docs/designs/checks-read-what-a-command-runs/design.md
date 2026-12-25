# An agent can write any text through a shell command, and is refused only for what the command runs or posts

## Request

> No. Broken checks need to be fixed, redesigned or fuckign removed. Not f*cking silently ignored. F*ck you and FIX YOUR GODDAMN F*CKING PRINCIPLES & WAY OF F*CKING THINKING>
> <cite>Jordan, 12-23</cite>

- **"fixed, redesigned":** five checks stop searching the raw command. One reader takes it apart.
- **"or fuckign removed":** the patterns inside them, and in seven checks the part that refuses an unread line.
- **"FIX YOUR GODDAMN F*CKING PRINCIPLES":** a Decision holds for every later check.

## Related requests

> 2. there should be a close to zero chance of a check giving a false positive/false negative - that is the WORST kind of issue with those checks because it teaches agents to NOT trust the system
> <cite>Jordan, 11-14</cite>

> can we delete this one AND keep the delete guards (& the trash replacement) reliably working?
> <cite>Jordan, 11-17</cite>

He asked the same for git. Both guards stay, and judge more commands.

> why would anything refuse a line the parser can't read? that makes no sense; fix the parsing & read the lines.
> <cite>Jordan, 11-17</cite>

Seven checks still do.

> how many fucking times did I motherfucking ask you to  DO FUCKING STRING COMPARISON AND USE FUCKING CODE STRUCTURE FOR THIS FUCKING RULE?
> <cite>Jordan, 11-25, on the check on waiting</cite>

> why are we using regex again? and not AST or something structured?
> <cite>Jordan, 12-16</cite>

> We can use rules to help us enforce something sensible, as long as they're intelligent.
>
> (i.e. regexing or lookign for hardcoded words definitely isn't
> <cite>Jordan, 12-24, the start of a longer sentence</cite>

After this, only the check on displays looks for words in a script:

> STOP F*CKING WITH MY FCUKING SCREEN YO UFCUKING F*CK.
>
> No. It's not about "stop running the tests". NEVER FUCKIGN BUILD TESTS LIKE F*CKING THAT.
> <cite>Jordan, 12-23</cite>

> And do NOT fucking make virtual screens or any other bullshit.
> <cite>Jordan, 12-24</cite>

Such code stays refused, written or run, as he was told.

> make sure I motherfucking know about those checks if you plan to fcuking add them.
> <cite>Jordan, 12-23</cite>

None is added. UX names where one refuses more.

## Problem

A check refuses a shell command for words in a text it carries, or never sees that text.

- **Correct work is refused.** Of 12,013 different commands that agents ran or tried, today's browser check refuses 35, and 33 of those start no browser.
- **Text goes unread.** For 797 of 4,830 posts, a check got a variable's name or part of a document. For 62 of 528 commit messages, it read nothing.

**One case.** On 12-24 a builder changed the line `from 'playwright'` in a file with a Python script, and was refused.

### Cause

cmod's `parseShell` drops the text of each document and variable, so five places search the raw command with their own patterns.

In a copy of `parseShell` that keeps the text, all 33 pass, and the two that start a browser stay refused.

## Why

Agents trust the checks, and stop rewording documents to get past them.

## Goal

none

## Current state

An agent whose document names a browser rewrites the words or stops.

## Solution

One reader hands each check what a command does. A browser's name in a script's string no longer counts.

## User's perspective

- **What an agent can do now:** write any text through the shell.
- **What stays:** a command that does what a check forbids is refused.
- **What it gives up:** a script in Ruby, PHP, Perl, or AppleScript that starts a browser is no longer refused. None of the 158 that agents ran or tried did. No other check loses a script.

## UX

The builder's script runs. One that launches a browser is refused with today's message.

The checks refuse more in five places, four of them for real commands:

- **A command behind `taskpolicy`:** 2 with a `sleep`, 2 with a `git checkout` of files, and 1 delete.
- **A delete in a line the reader can't read today:** `rm -r ~/Documents/x` passes when the next line holds `${(f)y}`.
- **A post whose words stand in a variable:** 9 of 7,968 commands posted an id that /board forbids, and passed.
- **A commit message in a file the same command writes.**
- **A display script in `python3 -c` or printed into `swift -`:** no agent ran one.

`UX.md`: none.

## Architecture

```diff
 a command an agent runs
 └─ cmod's parseShell            becomes the only reader of shell
    ├─ gives: words, folders, paths
+   └─ gives: each word filled in, the document each program is fed,
+             the text of each file the line writes, its loops
       └─ rulebook               hands it to each rule
+         └─ adds the syntax tree of a script that python, node, or bun is fed
            └─ our checks        decide what is refused
-              ├─ browsers, posts, commits, waiting, displays: patterns over the raw line
+              └─ ask for the part they judge
```

**What the reader has to read:**

- A document fed to a program, an argument, or a file, also through a variable, a pipe, or several commands.
- A command behind `taskpolicy`, or `docker exec app sh -c`, and a document sent to `ssh <computer> bash`.
- A `while` or `until` loop, with the commands of its condition.
- Every line the shell runs. Today it reads nothing in 16 of the 12,013. zsh runs 12 of those, and bash runs the other 4 up to the broken place.

**What still protects the files.** Seven checks, on `git reset`, `git stash`, `git restore`, `git clean`, `git checkout` of files, `pkill`, and browsers, refuse their command wherever the reader finds it. It found the first six and a delete around all 16 lines, wherever a shell would run them. All they refuse today stays refused.

**What each check does with it:**

- **Browsers:** a program is judged by its name. A Python, JavaScript, or TypeScript script is refused when its tree imports a browser driver, calls a launch, or starts a program and names a browser's file.
- **Deletes:** one inside a container passes, as today.
- **Posts, commits, waiting:** as today, on what the reader gives.
- **Displays:** a script in any language that names a call which changes a display is refused, as a code file is today. So is a written file, except a `.md` or `.txt` that nothing in the line runs. A tree would miss Python that writes the Swift file. Each of 22 commands I tried that run or write such code is refused. Of the 12,013, today's check refuses one, for a note, and it passes.

**Speed:** on this Mac under load, the reader takes 0.21 ms today and 0.24 after. The tree adds 0.08. Of the commands that need one, 1 in 100 waits over 9 ms.

**The five questions:**

1. **One Precedent:** ESLint, whose processors hand rules the code inside another file.
2. **It still holds for each Module:** yes.
3. **First principles:** a check needs what runs and what is written.
4. **Today's Architecture:** no, so the reader changes first.
5. **One simple call:** yes, for each thing a rule judges.

**The Decision it adds,** `0018-one-reader-takes-a-command-apart.md`:

> # One reader takes a command apart
>
> cmod's `parseShell` is the only reader of shell. A script in a command is judged by its syntax tree, or not at all. Only the check on displays reads a script's words, because one it misses turns a person's monitor off. A line is never refused for being unread, because the reader learns to read it. Rejected: a pattern over the raw command, which can not tell what runs from what is written, and tree-sitter's shell grammar, which misread 84 commands where `parseShell` missed 16.

## Command checks, `packages/rulebook`

### Capabilities

```diff
 - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
 - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
 - An agent can have a git command refused when it would throw away another agent's work.
 - An agent can have a delete refused outside the folders agents may clean.
 - An agent can delete its temporary folders on another computer it tests on.
 - An agent can have a command refused when it only waits.
 - An agent can have a commit refused when its message has the wrong shape or credits Claude.
 - An agent can have a Board command refused, with the right command, when it breaks the flow /board gives.
 - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
 - An orchestrator can move a fix it owns to build itself, and a design it handed to review, or a part of one, once Jarvis accepted it or Jordan approved it.
 - An agent can have a push to the development branch refused when it builds a design nobody accepted.
 - A reviewer can send work back to build when its Proof falls short.
 - An orchestrator can move a release to build once every thread it ships is approved and finished.
 - An agent can have a release refused when it ships work nobody finished checking.
 - An agent can have a Prompt refused when it is too long to survive compaction.
 - An agent can read how to make room in a Prompt when its length is refused.
 - An architect can let an agent other agents start read a project and never change it.
 - An architect can keep an agent other agents start off other machines, unless its file allows them.
 - An agent can trust that no Subagent changes the branch of the folder they share.
 - An agent can switch to any branch or tag by its name.
 - An agent can have a Module file or a design refused when it lacks a section.
 - An agent can read which Capabilities and calls its design leaves out, when the design is refused.
 - A builder can commit a design in the shape it was accepted in, from any worktree.
 - An architect can keep working in their own browser while agents drive a headless one.
 - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
 - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
 - An agent can have a report to a person refused in another agent's task, and read where it belongs.
 - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
 - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
 - An agent can close a thread once that thread's work is on the development branch.
 - An agent can read which temporary folder its thread left on the disk when it closes the thread.
 - An agent can close a post once its work is finished, with no stage on it.
 - An agent can have a task refused when it is filed without saying how important it is.
 - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
+- An agent can write any text through a shell command, and is refused only for what the command runs or posts.
```

### Precedent

ESLint, https://eslint.org/docs/latest/, through rulebook. This work adds the Module's missing `Precedent.md` and `Module.md`. Deviations: none.

### API

The Module's checks are its whole API, and none is added or removed.

```diff
 the rules in `rules/` and `rules/commands/`: what each refuses, one file a rule
 `rulebook.config.ts`: which files the rules cover
```

Deleted behind it: the second reader in `lib/shell.ts`, and the patterns in `lib/board.ts` and `lib/commit.ts`.

### Depends on

- rulebook: the parsed command, and the tree of a script in it.
- cmod: the Board's threads, as today.

## The mod library, `cmod/core`

### Capabilities

```diff
 - A mod author can define a mod with its state, options, hotkeys, setup, and listeners.
 - A mod author can keep values for a session, a project, and a computer.
 - A mod author can keep a mod's secrets out of its files.
 - A mod author can give a person options to set.
 - A mod author can draw views, pages, and widgets that every app shows.
 - A mod author can show an HTML page.
 - A mod author can change how a reply is drawn.
 - A mod author can add a command, a tool, permission rules, a schedule, and a program.
 - A mod author can read, search, and follow every session.
 - A mod author can start a session, wait for one, and end one.
 - A mod author can keep a list of sessions current.
 - A mod author can keep something moving for as long as a person can see it.
 - A mod author can reach the agent behind a session, whichever session it runs in now.
 - A mod author can keep a tool, a Skill, or an agent type from an agent.
 - A mod author can see what started a session.
 - A mod author can use files, programs, the network, and a model.
 - A mod author can do everything on the Board that a person can.
 - A mod author can hear and change what an agent does on the Board.
 - A mod author can draw a file of the Board where a text names it.
 - A mod author can publish, read, follow, and delete artifacts.
 - A mod author can draw the artifacts of a post or a reply, and redraw one when it changes.
 - A mod author can offer an interface to other mods, and call theirs.
 - A mod author can find what a text names, such as an agent or a thread, and open it.
 - A mod author can show a time as every app shows it.
 - A mod author can reach the mod's program on another computer.
 - A mod author can draw a view with no session running, and notify the person.
 - A mod author can test a mod without Claude Code.
+- A mod author can read what a shell command runs, what each program is fed, and which text it writes into which file.
```

### Precedent

VS Code's extension API, as today. `parseShell` is a tool beside it.

### API

A suggestion. cmod's orchestrator decides the names and the shape.

```diff
 `parseShell(line)` from `@cmodjs/core/shell`
   each command's words, its folder, what feeds it, and what runs it
+  each word with the variables and documents of the line filled in
+  the text a command is fed, and the variables set for it
   the paths the line writes, reads, and fetches
+  the text of each file the line writes
+  each loop, with the commands of its condition
   whether the whole line was read
 every other entry point of `@cmodjs/core`, unchanged
```

### Depends on

As today.

## rulebook, `rulebook`

### Capabilities

```diff
 - An agent can read every rule that covers a file before it writes that file.
 - An agent can have its write refused, with the line it broke, before the file changes.
 - An agent can have its final reply refused, so it writes the reply again.
 - An agent can have a shell command, a tool call, or a Board post refused before it runs.
 - An agent can have its write or commit refused when the rule file it holds has a syntax error.
 - A developer can have a commit refused for an error the commit adds.
 - A developer can check a whole project, or only the files they name.
 - A developer can have JavaScript and TypeScript checked for types, mistakes, and format, with no other checker to install.
 - A developer can run a project's own linters through the same check as its rules.
 - A developer can fail a pull request that weakens a rule without a reason.
 - A developer can let one refused call through once.
 - A developer can see how often each rule fired.
 - A developer can see how long each check takes.
 - A developer can keep a slow rule out of an agent's writes.
 - A developer can set how long a check may take.
 - A developer can ban comments that switch a rule off.
 - A developer can use the same rules in every agent harness rulebook hooks.
 - A rule author can write a rule as a pattern, a script, or a check an agent runs.
 - A rule author can have Jev check a rule in place of Claude.
 - A rule author can check any file, in any language.
 - A rule author can compare a file with what it held before the write.
 - A rule author can choose whether a rule refuses a write or only warns.
 - A rule author can turn a rule on for one folder, one project, or every project.
 - A rule author can turn a rule on for only the agents that hold a role.
 - A rule author can name what a rule found in its message and its fix.
 - A rule author can prove a rule with the examples it must flag and the ones it must leave alone.
 - A mod author can set which rules check each session.
 - A mod author can have rules check the messages their mod sends.
 - A mod author can read the results of a `/rulebook` run, and hear when they change.
+- A rule author can check a script inside a shell command as code.
```

### Precedent

ESLint, as today.

### API

A suggestion. rulebook's orchestrator decides the names and the shape.

```diff
 - `@cmodjs/rulebook`: `defineConfig`, `defineRule`, `recommended`, and the types a config or a rule is written with.
 - `rulebook check`: the findings of files, a commit, or text on stdin, and the time each rule, linter, and step took, as text or JSON.
 - `rulebook inspect rules`: the rules on in each folder, with the files they cover, as JSON.
 - `rulebook init`: a project's config, each harness's hooks, and optionally the git pre-commit hook and a GitHub workflow.
 - `rulebook/Rules`: the rules a mod turns on for its sessions, through cmod.
 - `rulebook/Results`: the results of the session's last `/rulebook` run, through cmod.
 - `/rulebook:write-rule`: the steps an agent follows to write a rule.
+  its `Command` and `Shell` types carry what `parseShell` newly gives
+  a `Command` that runs a script carries the script's language and syntax tree
```

### Depends on

- cmod: the mod runtime, the Board's writes, and `parseShell`, all from `@cmodjs/core`, as today.

## Related work

Decisions:

- [A broken check is fixed, redesigned, or removed at once](../../architecture/decisions/0010-broken-checks-are-fixed-at-once.md) is why this is built.
- [cmod is the platform](../../architecture/decisions/0007-cmod-is-the-platform.md) keeps what we forbid out of cmod.

## Overlaps

cmod and the browser check both read shell. cmod alone will.

## Plan

1. cmod: `parseShell` gives the parts above and reads the lines named. Today's fields stay.
2. rulebook: a rule gets those parts, and the tree of a script.
3. dotfiles: the five places read them, and what this deletes goes. An agent has the whole result now.

## Verification

- **Real commands:** the 12,013 run through both once more, and only the differences named here come out.
- **Tests:** each existing test passes unchanged, except two in `packages/rulebook/tests/browsers.sh`, whose line no shell runs.
- **New tests:** one command for each part, and the 22 on displays.

## Done when

- `rulebook check --command` passes a Python script that replaces `from 'playwright'` in a file, and a Markdown note that names a call which changes a display.
- It refuses a Python script that imports `playwright.sync_api`. It refuses a question to Jordan with no word, whether its document ends in `END` or `END-OF`.
- It refuses each of the 22 display commands.
- No check in `packages/rulebook` searches the raw command.

## Revisions

- 1: the first.
- 2: no pattern judges a script, the git and delete guards are tried, and the tree is timed.
- 3: the check on displays loses no script, and the reader follows a pipe.
