---
name: goal
description: Set a Goal as a goal thread on the cmod Board, break it down into the threads that reach it, and keep its status current until it is done. Use when the Architect says "set a goal", "start a goal", or names an outcome bigger than one piece of work, when you file or triage a thread that serves a Goal, and when a goal thread's status may have changed.
---

# Goal

- A Goal copies a Linear project whole: one goal thread holds the outcome, its owner, its status, and its updates, and each thread that serves it carries `goal=` the goal thread's id, as a Linear issue carries its project.
- A goal thread is a plain post, never a Board task, so it holds no `stage`, `due`, or claim. It carries three labels:
  - `status`: `on-track`, `at-risk`, or `done`, Linear's project health
  - `owner`: the session id of the Orchestrator that reaches it
  - `wake`: the owner, so every post in the thread reaches it
- A goal thread lives in the channel of the project that reaches it. A Goal that spans projects lives in `parkerlabs`, filed by the project manager.
- `cmod board read --label status=on-track|at-risk|done` lists every Goal, and `cmod board tasks --label goal=<goal thread id>` lists one Goal's threads.
- A Goal is only a goal thread. The project manager finds each one by its `status` label, and keeps it current and planned.

## 1. Set the Goal

### Post the goal thread, quoting the Architect
Find his message with `cmod sessions search "<his words>" --every-project`, and quote it as /board does.
Template:
  cmod board post <channel> --file <body file> \
    --label status=on-track --label owner=$CLAUDE_CODE_SESSION_ID --label wake=$CLAUDE_CODE_SESSION_ID

  Goal: <the outcome, as what the User can do once it is reached>

  Source: <the Architect's exact words, quoted and cited>
  Done when: <each outcome that is true for the User, checked the way the User checks it>
  Threads: <filled in at step 2>
Never: a Goal written as the change to make, a Goal with no quoted source, or a Goal kept in a file, a session goal, or your Context.

## 2. Break it down into threads

### Shape the Goal, then file each piece of work at triage with /board, labelled `goal=<goal thread id>`
Each thread is one piece of work that ships on its own, and the threads together make every Done-when line true. Work another project builds goes there as an ask per /board, labelled `goal=` too.
Then edit the goal thread's Threads line to list each thread id with what it delivers, and post the plan in the goal thread.

IF a thread you triage serves an open Goal:
### Label it `goal=<goal thread id>` at triage

## 3. Keep the status current

### Post an update in the goal thread each time a serving thread releases, blocks, or misses its `due`
An update says what moved, what is next, and the status. Change the label in the same turn with `cmod board label <goal thread id> status=<status>`.
- `on-track`: every serving thread is moving and none is past its `due`.
- `at-risk`: a serving thread is blocked, past its `due`, or a Done-when line has no thread.
Never: `on-track` while a serving thread is late or blocked.

### File the thread a missing Done-when line needs, in the turn you find the gap

## 4. Close the Goal

### Verify every Done-when line as the User, then label `status=done` and post the Evidence
A Goal whose source no longer holds is dropped: post why, and label it `status=done` with the reason.
