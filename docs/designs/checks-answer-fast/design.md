# Every test suite answers in 90 seconds, and every check by hand in 2 minutes

## Problem
An agent learns only as fast as its checks answer, and a slow check gets skipped, moved, or replaced by a slower one. Dent's whole suite ran for over 3 hours on 12-22 before it was stopped. Its walk through staging took 38 minutes to find the bug that held the release. The 4-hour retro then proposed to run the suites after the walk, and nobody asked why they are slow.

Four suites are timed: dent's php alone takes 106 s, constructor's whole suite 11 to 16 s, cmod-web-ui's 3.2 s, and cmod-herdr-ui's 0.2 s. No walk but dent's is timed.

Source: #th_2tb2jlhpxo7l, which holds Jordan's order whole. Its four parts, in his order, are "don't add hard checks for test suites", "FIX the fcuking CORE ISSUES", manual checks are slower, dearer, and rarer than automatic ones, and they "should be FAST (under 2 minutes)".

Cause: no Skill carries Jordan's order. /optimize gives a full suite 10 seconds, and says nothing of the most it may ever take. No Skill gives a check by hand any time, and none says that the suite runs before the walk. /prove lists the walk first. /create-verification asks for a budget beside each command, and two projects made that budget fail a green run, which he calls a hack.

## packages/agents
### Capabilities
```diff
+ An agent can learn from the whole test suite in 90 seconds, and from a check by hand in 2 minutes.
```
### Precedent
The deployment pipeline of Continuous Delivery, by Jez Humble and David Farley: automated tests run first and answer in minutes, and people check by hand only what passed them. Deviation: Jordan's 90 seconds stands in place of the book's limit of ten minutes for its first stage.
### API changes
/optimize, under its limits. The 10 s for a full suite stays:
```diff
+ Jordan set the most two of them may ever take:
+ - 90 s for a full test suite, every kind of test in it. Under it, keep making the suite faster toward the 10 s.
+ - 2 minutes for everything one agent checks by hand before it has its answer.
+
+ Fix what makes the run slow.
+ Never: a check, a script, or a time limit that stops or fails a slow run whose tests pass, or a test or check dropped, moved later, or run less often to meet the number.
```
/create-verification, the section on the suite:
```diff
- ### Hold the full test suite under the limit /optimize sets, always
+ ### Hold the full test suite and the checks by hand under the limits /optimize sets, always
```
Its "Timing" line will end: "A run whose tests pass stays green however long it took. The log shows its time, and its cause gets a thread." Its "Time" question will also ask for the seconds of each walk.

/prove, step 2: "Run the full suite before the code is pushed" moves above "Run every Critical Path the change reaches", and becomes:
```diff
- ### Run the full suite before the code is pushed
- The Agent that pushes the code runs it, so its Proof holds the result.
+ ### Run the full suite first, then check by hand
+ The suite is faster and cheaper, so it finds what it can before anyone walks the app. The Agent that pushes the code runs it, so its Proof holds the result. A suite or a check past its limit in /optimize is a defect: name what makes it slow, and file it with /triage when it is not your thread's work.
```
/spot-check, step 2:
```diff
+ ### Have your answer within the limit /optimize sets for checks by hand
+ When it takes longer, find what the walk waits on with /optimize, and fix that or file it with /triage. Run checks that share nothing at the same time.
+ Never: one slow walk counted as several short checks.
```
### Depends on
none

## Overlaps
- **#th_wxbwlc3rfrwa** makes Dent's own suite meet the 90 seconds. This change gives every project the number and the order, and fixes no project's suite.
- **Two projects fail a green run for its time today.** constructor's `bin/ci` exits 1 over 10 s, and dent's `dnt test` fails past its budgets. #th_plm3yxot5tbw and #th_wxbwlc3rfrwa hold them, each with its project's orchestrator. This change edits neither.
- **Dent's walk of 38 minutes** is #th_smwq4wcxak7p, with dent, whose /validate-release holds it. A shared Skill cannot make that walk fast.
- **/create-verification** already forbids blaming the machine, raising a budget, and skipping work.

## UX changes
none

## Architecture
1. The two numbers stand once, in /optimize. The other three Skills send their reader there.
2. This change adds no rule, Hook, or script that checks the time, and says that none may fail a green run.
3. /tdd points to the limits of /optimize already, and changes nothing.

## Verification
- Three fresh Opus 5.6 sessions before and three after, in a small project whose suite takes over 90 seconds because each test boots the app again: each is asked to prove a change. After, each runs the suite before it opens the app, names the repeated boot as the cause, and adds no time limit and drops no test.
- One fresh session with a green suite of 16 s keeps working on its speed, and does not call it done because it is under 90 s.
- Three fresh sessions check a change on a real app, cmod-web-ui, by hand. Each is timed from its first command to its answer, before and after.
- Dent's staging walk is timed again when dent's task closes, against today's 38 minutes.
- `rulebook check` on the four Skills reports 0 errors.

## Done when
- /optimize holds both numbers, and forbids a time limit that stops a run.
- /prove runs the suite before any check by hand.
- A fresh session that meets a slow suite names what makes it slow and works on that.

## Revisions
1. First version.
2. Jarvis's four gaps and the project manager's: 90 s is the most and 10 s stays the target, the two checks that fail a green run and dent's walk each have an owner, the numbers stand once, a slow walk split in parts no longer passes, and the checks by hand are timed.
