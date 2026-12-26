# Agents prove each thing a change must do in the form that covers every case of it

## Request

Jordan, 26 December 2026:

> two, review our test writing process & propose how do we organize it so it's effective (in a separate thread); a lot of the dent learnings can be generalized to all tests (i.e. using formal verification alongside tests, writing rules etc); use those

- "review our test writing process": `## Current state` and [trials.md](trials.md).
- "propose how do we organize it so it's effective": one Skill, [/tdd](tdd.md), decides, writes, and breaks each check. One Skill, [/clean-tests](clean-tests.md), keeps the suite small. One file in each project controls both.
- "a lot of the dent learnings can be generalized to all tests": what Dent's result proves moves into the shared Skills.
- "using formal verification alongside tests": proofs that cover every case. In PHP# that is the `law`. In every project it is a type, and a TLA+ model checked by TLC, which pstack's /create-formal-verification-skill writes.
- "writing rules": the list of tests nobody writes, in step 2 of /tdd, and the rulebook rules that keep a mistake out of the code, form 2 of its step 3.

Jordan, 26 December 2026, on the Proposal:

> Our work in Dent is to INFORM this. Dent just nuked its ENTIRE test suite & this is unvalidated.
>
> Also projects need to have a way to control this.

- "Our work in Dent is to INFORM this": Dent's way is the trial. The shared Skills take from it only what Dent's result proves.
- "this is unvalidated": no shared Skill and no other project changes until Dent shows its new checks catch the bugs it fixed.
- "projects need to have a way to control this": each project's `tests.md` decides its forms, tools, limits, the tests it never writes, and what its cleaning deletes. Dent keeps its own Skills.

## Related requests

> also we want to help agents use both laws & tests not just duplicate shit or just use one or the other
> and do so with ONE correct way & no nuance

> Is there ONE tool for every type of test? With CLEAR splits?

> GOOD verification should be at the CORE of systems, nto leaves. We should test entire SYSTEMS almost exclusively, not individual leaves.

> most tests should be laws anyway.

> laws are NEXT to their implementation.

> No. Rulebook runs our RULES. Not f*cking project tests. Rules are a type of static analysis (on steroids). Tests are different.

> TESTS TAKE LESS THAN 2 F*CKING MINUTES. THE FULL F*CKING SUITES.

> I want to time everything in processor seconds, not clock seconds. In all proejcts.

> Use this to create a local Dent skill for writing tests. (your ladder from above, a rule for which tests NOT to write, etc) Add a check before every release that we're not ballooning our test suite (also using the skill) and an aggressive cleanup of anything that is subpar. The test suite is precious.

## Problem

An agent that builds cmod, or any project but Dent, fixes a bug and wants it to stay fixed. It writes a test of the case it just saw. The next bug is another case of the same thing, so the test stays green and the User meets it.

In 14 days, nine projects fixed 1,591 bugs, 977 of those fixes added a test, and the nine suites grew by 1,820 tests. In cmod, "a message enters a session once" was fixed on 17, 23, 24, and 25 December, with eleven tests added on the way.

### Cause

1. The same thing breaks again after its fix, as cmod's four fixes show. Each test holds the one order of events its bug had.
2. The agent had no other form to pick. /plan-tests turns each sentence into "a starting state, a call, and an expected result", which is one example.

**Root cause:** our shared Skills hold one form of proof, a test of one example, and nobody decided when a proof has to cover every case. It stands in /plan-tests, /write-test, and /tdd.
**Also causes:** suites that grow with each bug, and tests of how the code works inside, because no shared Skill says which tests nobody writes.
**Proof:** [trials.md](trials.md). A model finds the bug of 25 December in 0.76 processor seconds, and holds with its fix in place. Generated texts find the crash of 25 December, and one that 42 examples picked by hand had missed.
**Decided by:** Jordan, because it is how we work.

## Why

A bug that is fixed stays fixed, and an agent waits for few tests.

## Goal

none

## Current state

- An agent opens /tdd, which sends it to /plan-tests and to /write-test for each test.
- Only Dent's agents have /dent-tests, with five forms and the tests nobody writes, and /clean-tests before a release.
- Dent deleted all 3,403 of its tests on 26 December, and builds new checks Module by Module. Nothing yet shows that they catch the bugs the old tests caught. Dent fixed 387 bugs in the 14 days before.
- In every other project, a suite only grows.

## Solution

Dent proves its way first: each sentence about what the app must do gets the first form that covers it, the build, a rulebook rule, a model, generated values, or a test of what the User does.

The shared Skills change once Dent's new checks catch the bugs Dent fixed, and only by what that result proves. Each project then decides in its own `tests.md` which forms it uses and how, and the shared /tdd follows that file.

## User's perspective

An agent opens one Skill in every project, gets one answer to "what do I write here" from its project's file, and runs a suite that shrinks before each release. Jordan's Users meet a fixed bug once.

## UX

None.

## Architecture

```text
before                                   after Dent's result
/tdd            the order of work        /tdd            decides the form, writes the check, breaks it
├── /plan-tests   one example each       ├── /rulebook:write-rule                    form 2
└── /write-test   writes one test        └── /create-formal-verification-skill       form 3
Dent only                                /clean-tests    first step of every release
├── /dent-tests   the forms              tests.md        in each project: its forms, tools, limits,
└── /clean-tests                                         tests it never writes, what cleaning deletes
                                         Dent            keeps /dent-tests and /clean-tests
```

The order: Dent's result, then the shared Skills, then each project's `tests.md`, then each project's old tests, Module by Module. [projects.md](projects.md) holds Dent's part and every other project's `tests.md`.

No new check refuses an agent anything.

1. One Precedent, Amazon Web Services' way of proving its systems. PHP#'s laws and tests are its form in PHP#.
2. A proof needs the sentence, once, in `Capabilities.md`, and one check that covers it.
3. An agent makes one call, /tdd.

What it costs: a model runs in 0.6 to 0.8 processor seconds and 100 generated values in 0.1, both under the limit of 1 for a check. The model checker needs Java, which its script installs once on each computer.

Decision, written once Dent's result holds: "Agents fix one case, and the User meets the next one. So each thing the app must do gets the first form that covers every case of it, in the order its project's tests.md gives. One example for each bug was refused, because the suite grows and the same thing breaks again."

## Shared Skills, `packages/agents/skills`

### Capabilities

`packages/agents/Capabilities.md`:

```diff
  - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
  - A person can keep working at their Mac while agents test.
+ - An agent can tell which form of proof covers every case of what a change must do. (not built)
+ - An agent can tell which tests nobody writes in its project. (not built)
+ - An orchestrator can decide how its project tests. (not built)
+ - An orchestrator can keep a project's test suite from growing at each release. (not built)
```

### Precedent

Amazon Web Services' correctness practices: a model for the design of what runs in many orders, random inputs for the code, and ordinary tests under both. Deviations:

- PHP#'s `law` takes the place of a proof language in PHP# projects, because the build proves it in the app's own code.
- No random faults on running servers, because our programs run on a person's own computer.

### API

```diff
  /tdd              decides the form of each check from tests.md, writes it, and breaks it
+ /clean-tests      deletes the weak tests before a release, as tests.md says
- /plan-tests       now steps 1 to 3 of /tdd
- /write-test       now step 4 of /tdd
```

The text stands in [tdd.md](tdd.md) and [clean-tests.md](clean-tests.md), and changes with Dent's result. /build names /tdd in place of /write-test.

### Depends on

rulebook for form 2, pstack for form 3, and Dent's result.

## Related work

Decisions: [Work is timed in processor seconds](../../architecture/decisions/0021-work-is-timed-in-processor-seconds.md) gives the limit its unit. [The full suite runs while agents build](../../architecture/decisions/0009-full-suite-runs-while-agents-build.md) stands.
Designs: Dent's `docs/designs/tests-follow-php-sharp/design.md` holds the five forms on trial. The new setup of our instructions, `profile/designs/one-setup-for-every-agent/design.md` in parkerlabs, also joins the three test Skills into /tdd. This text replaces the one there.

## Overlaps

Which tests nobody writes stood in /plan-tests and in /dent-tests. Each project's `tests.md` owns it.

## Verification

- Dent's result: how many of its 387 fixed bugs, put back, turn a new check red.
- `git grep -nE "/(plan-tests|write-test)\b"` finds no Prompt in dotfiles.
- Each Module's task names, for every check, the break that turned it red.

## Done when

- Dent's result is in its thread, and the shared Skills hold only what it proved.
- An agent in any project opens /tdd and finds the form of each check in its project's `tests.md`.
- The next release thread of each project holds the counts of /clean-tests.

## Revisions

1. The first.
2. Jordan's answer: Dent's result comes first, and each project controls how it tests in its `tests.md`. Dent keeps its own Skills.
