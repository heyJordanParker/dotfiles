# An agent deletes its own temporary files in the command that made them

## Request
none. The Problem was found in the review of what slows dotfiles down.

## Related requests
> can we delete this one AND keep the delete guards (& the trash replacement) reliably working?

> why would anything refuse a line the parser can't read? that makes no sense; fix the parsing & read the lines.

> there should be a close to zero chance of a check giving a false positive/false negative

> why are we using regex again? and not AST or something structured?

> Broken checks need to be fixed, redesigned or fuckign removed.

> Shit should be fast & not accumulate

## Problem
An agent makes a folder with `d=$(mktemp -d /tmp/x.XXXX)`, works in it, and ends with `rm -r $d`. The whole command is refused, with all other work in it, and the agent writes it again. That happened 213 times on 26 December, and 120 to 230 times on each day since 22 December. Of the 213, 150 name a path on the agent's own computer through a variable, 38 delete on another computer, and 25 go around our `rm` or name a folder outside in plain text.

### Cause
1. Agents ended their work with an `rm` on a path in a variable, and the check on deletes refused the command. 122 of the 150 paths lie in a folder agents may clean, 4 lie outside, and 24 can't be placed from the record.
2. The check runs before the command does, so it only has the text. `mktemp`, a loop, or another program gives the variable its value later.
3. Our own `rm` in `.zshenv` gets the real path when it runs. It chooses between the Trash and a real delete, and nobody gave it the question whether the path may go.

**Root cause:** the change of 17 November decides from the text of a command whether a delete is allowed, and refuses each path it can't work out.
**Also causes:** five fixes from 23 to 25 December, which each taught the check one more kind of path.
**Decided by:** dotfiles

## Why
An agent's clean-up works the first time it is written, so the work beside it runs too, and temporary files leave the disk.

## Goal
none

## Current state
An agent writes each path out in full, or none of its command runs.

## Solution
Our `rm` judges each path when it runs, after the shell has filled in every variable. It does so only for a command an agent runs. A Hook marks those commands, because Jordan's own `!` command looks the same from inside the shell.

## Ways
| What is wanted or stands today | `rm` judges a marked command | The rule learns more kinds of path | Claude Code's own `rm` guard | The mark puts another `rm` first on `PATH` |
| --- | --- | --- | --- | --- |
| "keep the delete guards (& the trash replacement) reliably working" | yes | yes | no | yes |
| "read the lines" | yes | no | yes | yes |
| "close to zero chance of a check giving a false positive/false negative" | yes | no | no | yes |
| "Shit should be fast & not accumulate" | yes | no | yes | yes |
| An agent's delete outside is refused, and it reads why | yes | yes | no | yes |
| Jordan's `rm`, his scripts, and his `!` work everywhere | yes | yes | yes | yes |
| A script an agent starts deletes as it does today | yes | yes | yes | no |
| It works in codex | yes | yes | no | yes |

- **The rule learns more:** the value of `$(mktemp -d)` stands in no text, so today's rule refuses the first command under Verification.
- **Claude Code's own guard:** it protects system folders and the home folder by a list of its own, which nothing of ours sets, and codex has none.
- **Another `rm` on `PATH`:** each child process inherits `PATH`, so it also changes what a script's `rm` does.

## User's perspective
An agent deletes what it made by the name it has for it. When a path is refused, the rest of its command has run by then, where today none of it runs. Jordan deletes as today.

## UX
1. An agent runs `d=$(mktemp -d /tmp/x.XXXX); make-something $d; rm -r $d`. All of it runs, and the folder is gone.
2. An agent runs `d=~/some-file; rm $d`. The file stays, `rm` ends with 1, and the agent reads `rm: /Users/jordan/some-file is outside the folders an agent may clean, so nothing was deleted`, and which folders those are.

No screen changes. The session shows the agent's command without the mark, as a run in Claude Code showed.

UX.md: none

## Architecture
```mermaid
flowchart TB
  subgraph before["Before"]
    a1["Agent's command"] --> r1["rulebook: places every path from the text, and refuses what it can't place"]
    r1 --> s1["rm in .zshenv: Trash, or free the disk"]
  end
  subgraph after["After"]
    a2["Agent's command"] --> h2["NEW Hook mark_agent_commands: writes the session's id in front"]
    a2 --> r2["CHANGED rulebook: refuses a delete that goes around our rm, or outside temporary folders on another computer"]
    h2 --> s2["CHANGED rm in .zshenv: refuses a path outside the allowed folders, then Trash, or free the disk"]
    p2["Jordan's terminal, script, or ! command"] --> s2
  end
  before ~~~ after
```

- **The fault:** the check stands where the path isn't known yet.
- **The boundary:** the rule judges what the text shows, which is the program and the computer. `rm` judges what only the running shell knows, which is the path.
- **The mark:** the Hook puts `export AGENT_COMMAND=<the session's id>; ` before the command. `rm` judges when that id is the one of the session it runs in, and no script file is running, which zsh says in `ZSH_SCRIPT`. So the mark reaches `zsh -c`, and has no effect on a `!` typed in a session that an agent started, which holds another id.
- **What a run showed:** Claude Code and codex both run a command as a Hook rewrote it, and neither calls the Hook for a `!`. Each of our four computers runs zsh with our `rm`. A prototype of the changed `rm` gave the right answer in 12 cases, among them a loop, a `..` out of `/tmp`, a link, `zsh -c`, a script, and `!` in a session an agent started.
- **A refusal is whole:** when one path of a call lies outside, `rm` deletes none of them, as the rule does today.
- **Links:** `rm` follows each link in the path's folders, and judges a link that is deleted itself by where the link stands.
- **Sessions that run at the release:** Claude Code copies the shell's functions when a session starts, so such a session keeps the old `rm` until it restarts. That `rm` moves whatever stands outside a temporary folder or build output to the Trash, so nothing is lost for good meanwhile.

What refuses an agent something: `rm`, for a path outside the allowed folders, as the rule does today. 4 of the 213 were that.

1. **One system Precedent?** Yes, safe-rm: an `rm` that checks the arguments it receives when it runs, and passes the rest on.
2. **Do the Modules' Precedents hold?** Yes.
3. **From first principles?** A delete needs the real path, which the shell has, whether an agent runs it, which the Harness has, and the allowed folders, which stand once, in `.zshenv`.
4. **Does today's Architecture support that?** No. So the question moves, and the rule's code that guesses paths goes.
5. **One simple call?** Yes, `rm <paths>`, for everyone.

Files: `packages/agents/hooks/mark_agent_commands.py` is new. The list of folders and the code that works out a local path leave `packages/rulebook/lib/delete.ts`.

Decisions: none is added or replaced.

## zsh, `packages/zsh`
### Capabilities
```diff
  - An agent can run one test file and trust its answer.
  - An agent can free disk space by deleting its own temporary files and build output.
  - A person can get back a file that they or an agent deleted from a project.
  - An agent can run a command that reads an input nobody gives it, and have it end.
  - An agent can run a command and get what that command does everywhere else.
+ - An agent can delete a file or folder whose path a variable, a loop, or another program gives it.
```
### Precedent
zsh's own startup files: https://zsh.sourceforge.io/Doc/Release/Files.html. The change to `rm` copies safe-rm, https://launchpad.net/safe-rm. Deviation: safe-rm lists what may never be deleted, for everyone, and ours lists where an agent may delete, because that is the guard we have.
### API
```diff
  rm <paths>
    moves a path to the Trash, or deletes it for good when an agent or a script deletes it in a temporary folder or from build output
+   deletes nothing, names the path, and ends with 1, when an agent's command names a path outside the folders agents may clean
```
### Depends on
`trash`, `/bin/rm`, and the mark the agents Module's Hook writes

## agents, `packages/agents`
### Capabilities
No line changes.
```diff
  - A person can write a role once for every agent that holds it.
  - An agent can hold several roles.
  - An agent can keep its instructions for a whole session.
  - An agent can know how the Architect thinks before it opens a Skill.
  - An agent that runs in Codex can read every term and principle.
  - An agent can estimate when its work is done.
  - A person can see what a Proposal gives them and what is theirs to decide.
  - An agent can see which step of the work comes next.
  - An agent can pick up a thread somebody left.
  - A person or an agent can settle an open question by trying it.
  - An agent can ask another project for work.
  - A person can open anything a Board post names.
  - A person can read on the Board what their agents chose to tell them.
  - An agent can answer a person.
  - A person or an agent can see who works on a thread now.
  - An orchestrator can see which thread comes next.
  - An orchestrator can hand one builder several small threads at once.
  - A person can hand work to another agent with `/handoff`, and that agent finds it on the Board with its author's name.
  - A person can try a prototype made for them as soon as it opens.
  - A builder can test and push several small threads in one run.
  - An orchestrator can close a finished build after reading its proof and using the work once.
  - A person can judge one Problem at a time.
  - A person can judge a design from its file alone.
  - A person can go from a design to the work and the Capabilities it touches.
  - A person can see in a design which system makes each decision.
  - A person can keep what they typed or made in everything an agent designs.
  - A person can see which thread a commit belongs to.
  - A person can follow a thread by its main replies.
  - A person can read one answer to each post they write.
  - A person can ask an agent for work in a direct message, get the thread of that work as its answer, and find all the rest of the work there.
  - An agent can keep working while something else is not ready.
  - A person can see why a thread stopped, and who moves it on.
  - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
  - A person can keep working at their Mac while agents test.
  - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
  - A person can read in a thread why its Problem happened, and what else has the same cause.
  - A person can read in a task's thread what slowed its builder down.
  - A person can have a builder's complaint fixed by answering it.
  - An orchestrator can know that a design holds on real records before its review.
  - An orchestrator can know that a design works in the programs it relies on before its review.
  - An agent can have a broken check fixed.
  - A person can see how they will do a thing before a UX change is made.
  - An agent can tell a fix that changed nothing.
  - A person can approve every UX change before it is built.
  - A person can have replaced code deleted without being asked.
  - A person can read a Goal in their own words.
  - A person can read a whole report in one post.
  - A person can see in a report how a system fits together.
  - A person can play each thing that happens in a drawing.
  - An agent can find which of its instructions caused a mistake.
  - An agent can follow a Prompt without knowing the correction behind it.
  - An agent can follow a step without opening the other Skills it names.
  - A person can read each topic of an answer in one place.
  - A person can understand a reply from the reply alone.
  - A person can review the whole API of a system before it is built.
  - A person can see every day what slows a project down, and decide what is done about it.
  - A person can read what they can do with a system.
  - An agent can ask a person a question.
  - A person can trust that every row in Activity needs their eyes.
  - A person can ask how something will be done, and get the change itself.
  - A person can tell work that is done, approved, and proposed apart by its verb.
  - A person can order work once and see it started.
  - A person can have what they asked for done before what an agent found, when both are equally important.
  - A person can see how important a task is before anyone starts it.
  - A person can change how important a task is, and the agents follow it.
  - A person can judge work on something slow or weak by how far off it is.
  - A person can work with an agent the way they work with a professional who does that job.
  - An agent can keep working without a call for news that needs nothing from it.
  - A person can ask for something once, and get that.
  - A person can refuse something, and have it taken out of every product that has it.
  - A person can ask a question or correct an agent, and get only the answer or the corrected reply.
  - A person can decide how a project is built once, and have every later design build within it.
  - An agent can work from only its project's part of a request.
  - An agent can read which stock AI phrases its draft holds before anyone else reads it.
  - An agent can read which facts its rewrite dropped.
  - A person can see their post close once the work it asked for is finished.
  - An agent can wait for another project's release, and is woken once that release holds the change.
  - A person can see every change our instructions need in one place, in the order it will be made.
  - A person can change which fault in our instructions is fixed next.
```
### Precedent
none is written down for this Module. The Hook uses the Harness's own call for this, `updatedInput` in the answer of a `PreToolUse` Hook.
### API
```diff
+ AGENT_COMMAND: the id of the session whose agent runs this command, and unset or another id in every other command
```
### Depends on
Claude Code's and codex's `PreToolUse` Hooks

## rulebook, `packages/rulebook`
### Capabilities
No line changes. "An agent can have a delete refused outside the folders agents may clean" holds through `rm` on the agent's computer, and through the rule on another one.
```diff
  - An agent can read which finished sessions to end, by id and title, when its turn end is refused.
  - An agent can read which programs it left running, and the command that stops them, when its turn end is refused.
  - An agent can have a git command refused when it would throw away another agent's work.
  - An orchestrator can force push, and have a builder's force push refused.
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
  - An orchestrator can release the finished part of a thread that is still open, once the release's first post names that thread.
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
  - An agent can edit code that launches a browser with a Python script.
  - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
  - An agent can tag a person in a reply, and have a tag refused where it would lose a question.
  - An agent can answer a person in a direct message.
  - An agent can have a report to a person refused in a direct message or in another agent's task, and read where it belongs.
  - An agent can edit its thread's first post whoever it tags, correct a reply that addresses only Jordan until he posts after it, and have an edit of any other tagged reply refused.
  - An orchestrator can see on the Board which threads somebody started, and when each is to be done.
  - A person can trust that a late thread on the Board is late because of its Owner.
  - An agent can close a thread once that thread's work is on the development branch.
  - An agent can read which temporary folder its thread left on the disk when it closes the thread.
  - An agent can close a post once its work is finished, with no stage on it.
  - An agent can have a task refused when it is filed without saying how important it is.
  - An agent can have a Board post refused when it draws with box characters, and read which drawing the browser app shows.
  - An agent can have a design or a build refused when nobody found the cause of its Problem.
  - An agent can write a thread, a person, or a time in any form the Board draws, and have every check read it as the Board does.
```
### Precedent
ESLint's shared config with custom rules. No deviation.
### API
```diff
  limit-deletes-to-allowed-folders
    refuses a delete that goes around our rm, such as /bin/rm, find -delete, xargs rm, or bash -c
    refuses a delete on another computer of anything but a named path in a temporary folder
-   refuses a local path outside the allowed folders, or one the text doesn't show
```
### Depends on
packages/zsh, whose `rm` judges the path

## Related work
Decisions: [0010-broken-checks-are-fixed-at-once.md](../../architecture/decisions/0010-broken-checks-are-fixed-at-once.md) and [0018-rules-control-agents.md](../../architecture/decisions/0018-rules-control-agents.md) ask for this check to be redesigned, and for the guard to stay.
Designs: [agents-free-the-disk-they-clean](../agents-free-the-disk-they-clean/design.md) and [deleted-build-output-frees-the-disk](../deleted-build-output-frees-the-disk/design.md) gave `rm` the Trash and the freed disk, which stay. [checks-read-what-a-command-runs](../checks-read-what-a-command-runs/design.md) changes how rules read a command's text, and shares no code with this.
Other projects: none

## Overlaps
The folders agents may clean: the rule lists them today, and `.zshenv` owns them now.

## Verification
- `packages/rulebook/tests/delete-folders.sh` runs each local case through a marked shell with a stand-in Trash, and each remote case through the rule. Every case that is allowed or refused today gives the same answer, and a path in a variable or a loop gives the answer of its real path.
- `packages/rulebook/tests/deletes.sh` passes unchanged for the Trash and the freed disk.
- In a session of Claude Code and one of codex, on macOS and on Linux, the agent's command is guarded, and a typed `!` is not.
- The 213 refused commands, given to the changed rule: the 150 with a local variable pass it.

## Done when
- An agent runs `d=$(mktemp -d /tmp/x.XXXX); rm -r $d; ls -d $d`, and `ls` finds nothing.
- An agent runs `d=~/some-file; rm $d` on a file that stands there, the file is still there, and the message names its path.
- Jordan's `rm ~/some-file`, in his terminal and with `!`, moves the file to the Trash.

## Revisions
1: the first.
