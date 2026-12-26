# Every project checks its code the way Google's engineering does

## Request

Jordan, 26 December 2026:

> two, review our test writing process & propose how do we organize it so it's effective (in a separate thread); a lot of the dent learnings can be generalized to all tests (i.e. using formal verification alongside tests, writing rules etc); use those

> Our work in Dent is to INFORM this. Dent just nuked its ENTIRE test suite & this is unvalidated.
>
> Also projects need to have a way to control this.

> No. You're not blocking on f*cking dent. YOu're designing this from first f*cking pricniples, the mistakes we already did from history & git and the tests we had to nuke & change in similar bursts, the mistakes projects have right now, and so on.
>
> AND following a system precedent.

- "review our test writing process", "the mistakes we already did", "the mistakes projects have right now": [history.md](history.md).
- "from first principles": `## Solution`.
- "a system precedent": Google's testing, `### Precedent`.
- "dent learnings", "formal verification", "writing rules": the five forms of /tdd's step 3.
- "this is unvalidated": every Module proves its new checks on its own past bugs before its old tests go.
- "projects need to have a way to control this": each project's `tests.md`.
- "not blocking on dent": no project waits for another.

## Related requests

> GOOD verification should be at the CORE of systems, nto leaves. We should test entire SYSTEMS almost exclusively, not individual leaves.

> most tests should be laws anyway.

> No. Rulebook runs our RULES. Not f*cking project tests. Rules are a type of static analysis (on steroids). Tests are different.

> TESTS TAKE LESS THAN 2 F*CKING MINUTES. THE FULL F*CKING SUITES.

> I want to time everything in processor seconds, not clock seconds. In all proejcts.

> The test suite is precious.

## Problem

Agents in every project write tests that cost more than they catch. [history.md](history.md) shows five kinds:

1. Tests of how the code is built. Two of Dent's suites and Constructor's were deleted whole, because a change to the code meant rewriting them.
2. Tests that catch no bug: a mock was called, a copy of the code, a duplicate. anyhost deleted 244 of 451 and lost 0.1% of its coverage.
3. Checks that refuse every change, such as Dent's API freeze.
4. Tests that read the clock or wait. Twelve commits in five days fixed correct tests that failed on a busy Mac, and 78 files still sleep.
5. Tests of one example. cmod fixed one bug four times in nine days, with a new example each time.

### Cause

**Root cause:** no shared Skill says where a test may touch the code, what it may depend on, or what a test is for. /plan-tests and /write-test ask for one example of each sentence, and nothing more.
**Also causes:** suites that grow back after each cleanup, and suites split into files to fit their time while the work stays.
**Proof:** every deletion in history.md names one of the five kinds as its reason.
**Decided by:** Jordan, because it is how we work.

## Why

A bug that is fixed stays fixed, a change to the code changes no test that still holds, and the full suite stays under Jordan's two minutes.

## Goal

none

## Current state

- /tdd sends an agent to /plan-tests and /write-test, one example per sentence.
- Dent alone has /dent-tests and /clean-tests. It deleted its suite on 26 December and writes new checks Module by Module.
- Every other suite grows, and nothing checks that its tests catch a bug.

## Solution

From first principles, a check exists to turn red when a User loses something, and to stay green through every other change. So it calls only what the Module's `Module.md` lists, it depends on nothing that varies between runs, and it is seen turning red on a real break.

Google's engineering runs that system at scale, and every project copies it.

## User's perspective

An agent in any project opens /tdd and learns which check to write and where. A refactor changes no test. Jordan's Users meet a fixed bug once.

## UX

None.

## Architecture

```text
before                              after
/tdd  one example each              /tdd          the form, the size, the check seen failing
Dent: /clean-tests                  /clean-tests  shared, first step of every release
                                    tests.md      in each project: its tools, folders, limits
Dent: /dent-tests                   Dent          keeps /dent-tests, adds its tests.md
```

1. **A test calls only the Module's public API.** What `Module.md` lists is what a test may call. Kinds 1 and 2 go.
2. **A test has a size.** A small test runs in one process, reads no clock, sleeps never, and touches no network. A medium test may start processes, a database, or a browser on the same computer. Large tests reach other computers or production, and run in the release. Kind 4 goes.
3. **A check takes the first form that covers every case:** a type or a PHP# `law`, a rulebook rule, a model checked in every order of events, generated values, then a test of what the User does. Kind 5 goes.
4. **A check is seen failing.** Its code is broken on purpose and it turns red, as Google's mutation testing shows a reviewer each break no test catches.
5. **No change-detector test.** A check states what must hold, never that nothing changed. Kind 3 goes.
6. **Each project controls its testing** in `.claude/rules/tests.md`, which its orchestrator writes: its tools for each form, its folder for each size, its limits, and what it never tests. /tdd and /clean-tests follow it.

The full suite fits two minutes, counted as work in processor seconds over the processors, plus waits.

Each Module replaces its old tests in one task: its last month's bug fixes are put back one at a time, each turns a new check red, and the same commit deletes the old tests. Dent runs the same step on the Modules it already rewrote.

Decision: "A test calls only a Module's public API, has a size, and is seen failing. One example per bug was refused, because suites grew, were deleted whole, and the same bug came back."

## Shared Skills, `packages/agents/skills`

### Capabilities

```diff
  - An agent can learn from the whole test suite in 90 seconds of work and waits.
+ - An agent can tell which form and size of check covers what a change must do. (not built)
+ - An agent can tell which tests nobody writes in its project. (not built)
+ - An orchestrator can decide how its project tests. (not built)
+ - An orchestrator can keep a project's test suite from growing at each release. (not built)
```

### Precedent

Google's testing, as "Software Engineering at Google" (chapters 11 to 14) describes it: tests through public APIs, test sizes, unchanging tests, no change-detector tests, static analysis before tests, fuzzing, and mutation testing. Ours: Dent's /dent-tests and /clean-tests.

- Deviation: a model checked in every order of events, for two programs on one thing. Google has no such form. cmod's bug fixed four times needs it.
- Deviation: PHP#'s `law` is the type form in PHP# projects, because its build proves it.
- Deviation: rulebook stands for Google's Tricorder.

### API

```diff
  /tdd              the form, the size, the check seen failing, from tests.md
+ /clean-tests      deletes weak tests before a release, as tests.md says
- /plan-tests       now steps 1 to 3 of /tdd
- /write-test       now step 4 of /tdd
```

The text stands in [tdd.md](tdd.md) and [clean-tests.md](clean-tests.md). [projects.md](projects.md) holds each project's part.

### Depends on

rulebook for rules, pstack's /create-formal-verification-skill for models.

## Related work

Decisions: [Work is timed in processor seconds](../../architecture/decisions/0021-work-is-timed-in-processor-seconds.md). [The full suite runs while agents build](../../architecture/decisions/0009-full-suite-runs-while-agents-build.md).

## Overlaps

Which tests nobody writes stood in /plan-tests and /dent-tests. Each project's `tests.md` owns it.

## Verification

- Each Module's task names every past fix it put back and the check that turned red.
- `git grep -nE "/(plan-tests|write-test)\b"` finds no Prompt in dotfiles.
- Each release thread holds the counts of /clean-tests.

## Done when

- An agent in any project opens /tdd and finds its tools in its project's `tests.md`.
- Every Module's old tests are replaced, each proven on its past fixes.

## Revisions

1. The first.
2. Dent's result first, and each project's `tests.md`.
3. Jordan's answer: no project waits for Dent. Designed from what went wrong in every project, on Google's testing.
