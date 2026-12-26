# Every test proves it catches a break before it stays

## Request

Jordan, 26 December 2026:

> two, review our test writing process & propose how do we organize it so it's effective (in a separate thread); a lot of the dent learnings can be generalized to all tests (i.e. using formal verification alongside tests, writing rules etc); use those

> Our work in Dent is to INFORM this. Dent just nuked its ENTIRE test suite & this is unvalidated.
>
> Also projects need to have a way to control this.

> No. You're not blocking on f*cking dent. YOu're designing this from first f*cking pricniples, the mistakes we already did from history & git and the tests we had to nuke & change in similar bursts, the mistakes projects have right now, and so on.
>
> AND following a system precedent.

> also google is struggling as shit to keep up wit hAI development. Is that the best place to learn about tests?
>
> also none of this is practical?
>
> there are PRACTICAL THINGS the agent can do to validate tests. To delete the test or delete the code or logic. To break it on purpose. I don't know. Check.

> what old tests?? what the f*ck are you talking about. We are solving INSTRUCTIONS for testing. not f*cking old test. THis is out of fuckign scope

- "review our test writing process", "the mistakes we already did", "the mistakes projects have right now": [history.md](history.md).
- "from first principles": `## Solution`.
- "a system precedent", "is that the best place to learn about tests?": Meta's mutation-guided test generation, `### Precedent`.
- "PRACTICAL THINGS", "delete the code", "break it on purpose", "delete the test": steps 4 and 5 of /tdd.
- "dent learnings", "formal verification", "writing rules": the five forms of /tdd's step 3.
- "this is unvalidated": no test stays that has not caught a break on purpose.
- "projects need to have a way to control this": each project's `tests.md`.
- "INSTRUCTIONS for testing. not old test": the design changes what agents are told, and touches no suite.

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

**Root cause:** no shared Skill makes an agent prove that a test catches a break. /plan-tests and /write-test ask for one example of each sentence, and a test stays once it passes.
**Also causes:** suites that grow back after each cleanup, and suites split into files to fit their time while the work stays.
**Proof:** every deletion in history.md names one of the five kinds as its reason, and each kind passes today's steps.
**Decided by:** Jordan, because it is how we work.

## Why

A test that never caught a break costs time on every run and catches nothing. A test that caught one keeps the bug fixed.

## Goal

none

## Current state

- /tdd sends an agent to /plan-tests and /write-test, one example per sentence. A test stays once it passes.
- Dent alone has /dent-tests and /clean-tests.
- Nothing checks that a test catches a bug.

## Solution

From first principles, a test exists to turn red when a User loses something, and to stay green through every other change. The only way to know it does is to break the code on purpose and watch it turn red, and to take the test away and watch whether anything else does.

Meta builds tests with agents exactly that way, and /tdd copies it.

## User's perspective

An agent in any project writes a test, breaks the code it covers on purpose, and keeps the test only when it turned red and no other test did. Jordan's Users meet a fixed bug once.

## UX

None.

## Architecture

```text
before                              after
/tdd  one example each              /tdd          five steps, each test proven by a break
├── /plan-tests                     tests.md      in each project: its tools, folders, limits
└── /write-test
```

1. **A test calls what other code calls.** The code itself says what that is, and no prompt or file repeats it. In PHP#, a test runs outside the Module's namespace, so the engine lets it reach only `public` members and throws on every `internal` one. In TypeScript, a test imports only what the package exports. Kinds 1 and 2 go.
2. **A test never sleeps or reads the clock.** It waits for the event it needs, on a clock it controls. Kind 4 goes.
3. **A check takes the first form that covers every case:** a type or a PHP# `law`, a rulebook rule, a model checked in every order of events, generated values, then a test of what the User does. Kind 5 goes.
4. **A test is kept only after it caught a break.** The agent breaks the code the test covers on purpose: it deletes the line, flips the condition, or returns a wrong value. The test turns red, or it is rewritten. Kind 2 goes.
5. **A test is kept only when it alone caught the break.** The agent removes the new test and runs the suite on the broken code again. When another test turns red, the new one is a duplicate and goes. Kinds 2 and 3 go.
6. **Each project controls its testing** in `.claude/rules/tests.md`, which its orchestrator writes: its tool that breaks code on purpose, its folders, its limits, and what it never tests.

The full suite fits two minutes, counted as work in processor seconds over the processors, plus waits. The tool that breaks code runs only on the lines a change touched, so it adds no time to the suite.

Decision: "A test stays only once it turned red on a break made on purpose, and only when no other test did. One example per bug was refused, because suites grew, were deleted whole, and the same bug came back."

## Shared Skills, `packages/agents/skills`

### Capabilities

```diff
  - An agent can learn from the whole test suite in 90 seconds of work and waits.
+ - An agent can tell which form of check covers what a change must do. (not built)
+ - An agent can prove that a test catches a break before it keeps the test. (not built)
+ - An agent can tell which tests nobody writes in its project. (not built)
+ - An orchestrator can decide how its project tests. (not built)
```

### Precedent

Meta's mutation-guided test generation, ACH, from "Mutation-Guided LLM-based Test Generation at Meta" (2025). An agent makes a fault on purpose that no test catches, writes the test that catches it, and keeps only that test. Engineers accepted 73% of its tests. Ours: Dent's /dent-tests.

- Deviation: the agent breaks the code it just covered, and Meta breaks code for one named concern, such as privacy. Our concern is the change itself.
- Deviation: a model checked in every order of events, for two programs on one thing. Meta has no such form. cmod's bug fixed four times needs it.
- Deviation: PHP#'s `law` is the type form in PHP# projects, because its build proves it.

### API

```diff
  /tdd              five steps, each test proven by a break, from tests.md
- /plan-tests       now steps 1 to 3 of /tdd
- /write-test       now steps 4 and 5 of /tdd
```

The text stands in [tdd.md](tdd.md). [projects.md](projects.md) holds each project's part.

### Depends on

pstack's /create-formal-verification-skill for models. Each project's tool that breaks code, named in its `tests.md`.

## Related work

Decisions: [Work is timed in processor seconds](../../architecture/decisions/0021-work-is-timed-in-processor-seconds.md). [The full suite runs while agents build](../../architecture/decisions/0009-full-suite-runs-while-agents-build.md).

## Overlaps

Which tests nobody writes stood in /plan-tests and /dent-tests. Each project's `tests.md` owns it.

## Verification

- /improve-instructions on three situations from history.md: a test of a mock, a duplicate test, and a test of one example. The agent breaks the code, deletes the duplicate, and rewrites the weak test.
- `git grep -nE "/(plan-tests|write-test)\b"` finds no Prompt in dotfiles.

## Done when

- An agent in any project opens /tdd and finds its tools in its project's `tests.md`.
- Every test an agent writes after that turned red on a break made on purpose.

## Revisions

1. The first.
2. Dent's result first, and each project's `tests.md`.
3. Jordan's answer: no project waits for Dent. Designed from what went wrong in every project, on Google's testing.
4. Shorter.
5. Jordan's answer: instructions only, no old tests. Meta's mutation-guided test generation replaces Google's book, and every test proves it catches a break.
