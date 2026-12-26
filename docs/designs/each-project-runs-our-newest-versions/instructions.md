# The new lines

Each block is added, and no line of today goes.

`roles/orchestrator.md`, after "Stay in your project":

```diff
+ ### Run the newest version of what our other projects make
+ Each thing of ours your project uses always has one open thread in your channel, for its next
+ version, assigned to the builder whose lane uses it. The Board wakes that builder when the
+ version is out. A day of changes is quick to take in, and a month of them is a project of its
+ own.
```

`skills/build/SKILL.md`, above step 1:

```diff
+ IF the thread is for the next version of something we make:
+ ### Raise the project to the newest, push that, and file the next thread before you close this one
+ Change what the version asks of our code here, with no design of its own. The next thread has
+ this one's text, with its `Part of:` line, and is assigned to you at `stage=todo`. Block it with
+ `--every 24h --by-check 'test "$(<command that prints the newest version>)" != "<the version you
+ run>"'`.
```

```diff
+ IF that version doesn't run here:
+ ### Go back to the last one that does, and file everything that stopped it
+ A fault of the version goes to its project's orchestrator, with an example that runs without our
+ code, and it ends for you with the release that holds its fix. A change of ours too large for
+ this thread goes to yours. Block the thread on those alone, so you try again when they end.
```

`skills/create-orchestrator/SKILL.md`, at the end of step 2:

```diff
+ ### File a thread for the next version of each thing of ours the project uses, as the role says
```
