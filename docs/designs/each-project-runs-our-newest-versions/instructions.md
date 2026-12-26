# The new lines

Each block is added, and no line of today goes.

`roles/orchestrator.md`, after "Stay in your project":

```diff
+ ### Run the newest version of what our other projects make
+ Each thing of ours your project uses has one command. In a fresh copy of the development branch,
+ it raises the project to the newest version, tests it, and pushes it. It fails when that version
+ doesn't run, and passes when there is no newer one. An open thread in your channel waits for it
+ to fail: the Board runs it each day, and then wakes the builder whose lane uses the thing. You
+ answer for that thread always being there. A day of changes is quick to take in, and a month of
+ them is a project of its own.
```

`skills/build/SKILL.md`, above step 1:

```diff
+ IF the thread is for the next version of something we make that doesn't run here:
+ ### Make it run, and file the next thread before you close this one
+ Raise to the newest version in your worktree, change what it asks of our code, with no design of
+ its own, and push both in one commit. The next thread has this one's text, with its `Part of:`
+ line, and is assigned to you at `stage=todo`. Block it with
+ `--every 24h --by-check '! <the raise command>'`.
```

```diff
+ IF something else has to change before that version runs here:
+ ### File all of it, and block the thread on that alone
+ A fault of the version goes to its project's orchestrator, with an example that runs without our
+ code, and it ends for you with the release that holds its fix. A change of ours too large for
+ this thread goes to yours. When they end, raise to whatever is newest then.
```

`skills/create-orchestrator/SKILL.md`, at the end of step 2:

```diff
+ ### File a thread for each thing of ours the project uses, as the role says
```
