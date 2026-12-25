---
name: goal
description: Set a Goal as a goal thread on the cmod Board, break it down into the threads that reach it, and keep its status current until it is done. Use when the Architect says "set a goal" or "start a goal", when you file or triage a thread that serves a Goal, and when a goal thread's status may have changed.
---

# Goal

- A Goal copies a Linear project whole: one goal thread holds the outcome, its owner, its status, and its updates, and each thread that serves it carries `goal=` the goal thread's id, as a Linear issue carries its project.
- Only the Architect sets, rewords, or drops a Goal, and he says so in words. A demand he never called a Goal is a thread of its own, or something your role watches for. When you think his Goal no longer holds, ask him.
- A Goal is the outcome he wants, in the words he used for it: what he sees or feels change in his own work. A number stands in it only when he gave that number.
- A goal thread is a plain post, never a Board task, so it holds no `stage`, `due`, or claim. The Orchestrator that reaches the Goal posts it, and so owns it. It carries one label, `status`: `on-track`, `at-risk`, or `done`, Linear's project health.
- A goal thread lives in the channel of the project that reaches it. A Goal that spans projects lives in `parkerlabs`, filed by the project manager.
- `cmod board read --label status=on-track|at-risk|done` lists every Goal, and `cmod board tasks --label goal=<goal thread id>` lists one Goal's threads.
- A Goal is only a goal thread. The project manager finds each one by its `status` label, and keeps it current and planned.

## 1. Set the Goal

### Post the goal thread, quoting the Architect
Find his message with `cmod sessions search "<his words>" --every-project`, and quote it as /board does.
Template:
  cmod board post <channel> "<body>" \
    --label status=on-track

  Goal: <the outcome he wants, in his own words>

  Source: <the Architect's exact words, quoted and cited>
  Done when: <each thing he sees or feels change in his own work, checked the way he checks it, and a number only when he gave it>
  Threads: <filled in at step 2>
Example: he writes that his text input lags and asks for performance goals. The Goal is "my text input does not lag while I type", with no milliseconds.
Never: a Goal written as the change to make, a limit an agent chose, a Goal with no quoted source, or a Goal kept in a file, a session goal, or your Context.

IF his words leave the outcome open:
### Find it in his other words, then ask him in one line before you file any thread
Read what he said around that message and in his earlier posts. When it is still open, ask him the one question in his own words, as /board says.

## 2. Break it down into threads

### Shape the Goal, then file each piece of work at triage with /board, labelled `goal=<goal thread id>`
Each thread is one task that ships on its own, per /principle-rule-of-one, also when he orders several in one post, and the threads together make every Done-when line true. A measure an agent needs for the work, such as a time limit, lives in the thread of that work and starts from the thing he felt. Meeting it never closes the Goal. A thread whose result he could not recognize as part of his outcome does not serve the Goal, and stops.
Work another project builds goes there as an ask per /board, labelled `goal=` too.
Then edit the goal thread's Threads line to list each thread id with what it delivers, and post the plan in the goal thread.

IF a thread you triage serves an open Goal:
### Label it `goal=<goal thread id>` at triage

## 3. Keep the status current

### Post an update in the goal thread each time a serving thread releases, blocks, or misses its `due`
An update says how far his outcome is, in his words, then what is next and the status. It never tags him, and it never asks him about a serving thread's work or reports that work to him. Each serving thread does that itself, once, when what he asked for in it is done. A measure appears only when he asked for it. Change the label in the same turn with `cmod board label <goal thread id> status=<status>`.
- `on-track`: every serving thread is moving and none is past its `due`.
- `at-risk`: a serving thread is blocked, past its `due`, or a Done-when line has no thread.
Never: `on-track` while a serving thread is late or blocked.

### File the thread a missing Done-when line needs, in the turn you find the gap

## 4. Close the Goal

### Verify every Done-when line as the User, then label `status=done` and post the Evidence
Only his words drop a Goal. Quote them in the thread, and label it `status=done`.
