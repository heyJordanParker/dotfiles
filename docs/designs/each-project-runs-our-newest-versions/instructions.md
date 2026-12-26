# The new lines

Each block is added, and no line of today goes.

`roles/orchestrator.md`, after "Stay in your project":

```diff
+ ### Run the newest version of what our other projects make
+ Each thing of ours your project uses has one command that raises the project to its newest
+ version, tests that, and pushes it, or puts the old one back and fails. An open thread in your
+ channel waits for that command to fail. The Board runs it each day, and wakes the builder whose
+ lane uses the thing when a version doesn't run. You answer for that thread always being there. A
+ day of changes is quick to take in, and a month of them is a project of its own.
```

`skills/build/SKILL.md`, above step 1:

```diff
+ IF the thread is for the next version of something we make that doesn't run here:
+ ### Make it run, and file the next thread before you close this one
+ Change what the version asks of our code here, with no design of its own, and run the raise
+ command. The next thread has this one's text, with its `Part of:` line, and is assigned to you at
+ `stage=todo`. Block it with `--every 24h --by-check '! <the raise command>'`.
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
