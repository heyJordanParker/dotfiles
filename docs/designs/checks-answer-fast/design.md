# Every test suite answers in 90 seconds, and every check by hand in 2 minutes

## Problem
An agent learns only as fast as its checks answer, and a slow check gets skipped, moved, or replaced by a slower one. Dent's whole suite ran for over 3 hours on 12-22 before it was stopped. Its walk through staging took 38 minutes to find the bug that held the release. The 4-hour retro then proposed to run the suites after the walk, and nobody asked why they are slow.

How long the other projects' suites and checks by hand take is not measured.

Source: #th_2tb2jlhpxo7l, which holds Jordan's order whole. Its four parts, in his order, are "don't add hard checks for test suites", "FIX the fcuking CORE ISSUES", manual checks are slower, dearer, and rarer than automatic ones, and they "should be FAST (under 2 minutes)".

Cause: our Skills give the wrong number or none. /optimize gives a full suite 10 seconds, which no project meets, so an agent has no number to work toward. No Skill gives a check by hand any time, and none says that the suite runs before the walk. /prove lists the walk first.

## packages/agents
### Capabilities
```diff
+ An agent can learn from the whole test suite in 90 seconds, and from a check by hand in 2 minutes.
```
### Precedent
The deployment pipeline of Continuous Delivery, by Jez Humble and David Farley: automated tests run first and answer in minutes, and people check by hand only what passed them. Deviation: Jordan's 90 seconds stands in place of the book's limit of ten minutes for its first stage.
### API changes
/optimize, its limits:
```diff
- - 10 s for what runs once per iteration, such as the full suite, a build, CI, or a User's longest Process.
+ - 10 s for what runs once per iteration, such as a build or a User's longest Process.
+
+ Jordan set two more:
+ - 90 s for a full test suite, with every kind of test in it, on a developer's machine or in CI.
+ - 2 minutes for one check by hand, such as one Critical Path walked in a browser.
+
+ Each limit is reached by fixing what makes the run slow.
+ Never: a time limit that stops or fails a slow run, or a test or check dropped, moved later, or run less often to meet the number.
```
/create-verification, the section on the suite's limit:
```diff
- ### Hold the full test suite under the limit /optimize sets, always
+ ### Hold the full test suite and each check by hand under the limits /optimize sets, always
```
The same Skill's "Time" question will also ask for the seconds of each check by hand.

/prove, step 2: "Run the full suite before the code is pushed" moves above "Run every Critical Path the change reaches", and becomes:
```diff
- ### Run the full suite before the code is pushed
- The Agent that pushes the code runs it, so its Proof holds the result.
+ ### Run the full suite first, then check by hand
+ The suite is faster and cheaper, so it finds what it can before anyone walks the app. The Agent that pushes the code runs it, so its Proof holds the result. A suite or a check past its limit in /optimize is a defect: name what makes it slow, and file it with /triage when it is not your thread's work.
```
/spot-check, step 2:
```diff
+ Each check takes under 2 minutes. One that takes longer is several checks, or a slow app to fix with /optimize.
```
### Depends on
none

## Overlaps
- **#th_wxbwlc3rfrwa** makes Dent's own suite meet the 90 seconds. This change gives every project the number and the order, and fixes no project's suite.
- **/create-verification** already forbids blaming the machine, raising a budget, and skipping work. /optimize gets the same for the two new limits, because an agent with a slow suite opens /optimize.

## UX changes
none

## Architecture
1. The two numbers stand once, in /optimize. The other three Skills name it, except /spot-check, whose reader never opens /optimize.
2. No rule, Hook, or script checks the time. Jordan forbade that.
3. /tdd points to the limits of /optimize already, and changes nothing.

## Verification
- Three fresh Opus 5.6 sessions before and three after, in a small project whose suite takes over 90 seconds because each test boots the app again: each is asked to prove a change. After, each runs the suite before it opens the app, names the repeated boot as the cause, and adds no time limit and drops no test.
- One fresh session is asked to plan the checks of a release with three Critical Paths. It puts the suite first and gives each walk under 2 minutes.
- `rulebook check` on the four Skills reports 0 errors.

## Done when
- /optimize holds both numbers, and forbids a time limit that stops a run.
- /prove runs the suite before any check by hand.
- A fresh session that meets a slow suite names what makes it slow and works on that.

## Revisions
1. First version.
