# Agents prove each thing a change must do in the form that covers every case of it

## Request

Jordan, 26 December 2026:

> two, review our test writing process & propose how do we organize it so it's effective (in a separate thread); a lot of the dent learnings can be generalized to all tests (i.e. using formal verification alongside tests, writing rules etc); use those

- "review our test writing process": `## Current state` and [trials.md](trials.md).
- "propose how do we organize it so it's effective": one Skill, [/tdd](tdd.md), decides, writes, and breaks each check. One Skill, [/clean-tests](clean-tests.md), keeps the suite small. One file in each project names its tools.
- "a lot of the dent learnings can be generalized to all tests": the sentences worth a check, the forms in order, the break, and the cleaning before a release move out of Dent's own Skills into the shared ones.
- "using formal verification alongside tests": proofs that cover every case. In PHP# that is the `law`. In every project it is a type, and a TLA+ model checked by TLC, which pstack's /create-formal-verification-skill writes.
- "writing rules": in Dent this is both the list of tests nobody writes and the rulebook rules that keep a mistake out of the code. Step 2 of /tdd holds the first, and form 2 of its step 3 the second.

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
2. The agent had no other form to pick. /plan-tests turns each sentence into "a starting state, a call, and an expected result", which is one example, and its last step replies with "the tests to write".

**Root cause:** our shared Skills hold one form of proof, a test of one example, and nobody decided when a proof has to cover every case. It stands in /plan-tests, /write-test, and /tdd.
**Also causes:** suites that grow with each bug, and tests of how the code works inside, because no shared Skill says which tests nobody writes.
**Proof:** [trials.md](trials.md). A model finds the bug of 25 December in 0.76 processor seconds, and holds with its fix in place. Generated texts find the crash of 25 December, and one in today's release that 42 examples picked by hand had missed.
**Decided by:** Jordan, because it is how we work.

## Why

A bug that is fixed stays fixed, and an agent waits for few tests.

## Goal

none

## Current state

- An agent opens /tdd, which sends it to /plan-tests and to /write-test for each test.
- Only Dent's agents have /dent-tests, with five forms and the tests nobody writes, and /clean-tests before a release.
- In every other project, a suite only grows.

## Solution

Each sentence about what the app must do gets the first form that covers it: the build, a rulebook rule, a model, generated values, or a test of what the User does. A sentence that breaks although a check states it moves to an earlier form.

## User's perspective

An agent opens one Skill in every project, gets one answer to "what do I write here", and runs a suite that shrinks before each release. It gives up tests of our own everyday commands, of how the code works inside, and of what a declaration already says. Jordan's Users meet a fixed bug once.

## UX

None.

## Architecture

```text
before                                   after
/tdd            the order of work        /tdd            decides the form, writes the check, breaks it
├── /plan-tests   one example each       ├── /rulebook:write-rule                    form 2
└── /write-test   writes one test        └── /create-formal-verification-skill       form 3
Dent only                                /clean-tests    first step of every release, in every project
├── /dent-tests   the forms              .claude/rules/tests.md   in each project: its tool, folder,
├── /clean-tests                                                  and command for each form
└── .claude/rules/tests.md
```

The fault is that one decision, how a thing is proven, stood in two places: the shared Skills said "a test", and Dent's said "the first form that fits". What holds in every project goes into the shared Skill. What names a tool, a folder, or a command goes into the project's `tests.md`.

No new check refuses an agent anything.

1. One Precedent, Amazon Web Services' way of proving its systems. PHP#'s laws and tests are its form in PHP#.
2. dotfiles' Skills have no Precedent of their own for tests today.
3. A proof needs the sentence, once, in `Capabilities.md`, and one check that covers it.
4. The Skills support that once the form is a decision in them.
5. An agent makes one call, /tdd.

What it costs: a model runs in 0.6 to 0.8 processor seconds and 100 generated values in 0.1, both under the limit of 1 for a check. The model checker needs Java, which its script installs once on each computer.

Decision, `docs/architecture/decisions/0022-a-proof-covers-every-case.md`: "Agents fix one case, and the User meets the next one. So each thing the app must do gets the first form that covers every case of it: the build, a rule, a model, generated values, and only then a test of one example. One example for each bug was refused, because the suite grows and the same thing breaks again."

## Shared Skills, `packages/agents/skills`

### Capabilities

`packages/agents/Capabilities.md`:

```diff
  - An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
  - A person can keep working at their Mac while agents test.
+ - An agent can tell which form of proof covers every case of what a change must do.
+ - An agent can tell which tests nobody writes.
+ - An orchestrator can keep a project's test suite from growing at each release.
```

### Precedent

Amazon Web Services' correctness practices: a model for the design of what runs in many orders, random inputs for the code, and ordinary tests under both. Deviations:

- PHP#'s `law` takes the place of a proof language in PHP# projects, because the build proves it in the app's own code.
- No random faults on running servers, because our programs run on a person's own computer.

### API

```diff
  /tdd              decides the form of each check, writes it, and breaks it
+ /clean-tests      deletes the weak tests before a release
- /plan-tests       now steps 1 to 3 of /tdd
- /write-test       now step 4 of /tdd
```

The whole new text stands in [tdd.md](tdd.md) and [clean-tests.md](clean-tests.md). `packages/claude/rules/tools.md` and /build name /tdd in place of /write-test.

### Depends on

rulebook for form 2, pstack for form 3.

## Dent, `dent`

### Capabilities

none

### Precedent

PHP#'s testing, as today.

### API

```diff
- /dent-tests       its steps are in /tdd, its tools in `.claude/rules/tests.md`
- /clean-tests      the shared one replaces it
```

`.claude/rules/tests.md` gets Dent's five tools: a `law` in `app/<Module>`, a `[Test]` with a parameter, a `[Test]` that sends the request, Vitest for a screen, and Playwright in `tests/e2e`. It keeps the 30 processor seconds of the `php` suite and `tests/cli/release`.

### Depends on

/tdd and /clean-tests.

## Every other project with tests, `.claude/rules/tests.md`

cmod, constructor, cmod-claude-code, cmod-web-ui, cmod-herdr-ui, totalrecall, anyhost, oneclaude, rulebook, and php-sharp.

### Capabilities

none

### Precedent

none

### API

One new file in each, written by its orchestrator:

```md
---
paths: "**/*.test.*"
---

`bun run test` runs every form.

- The build: TypeScript, strict.
- A rulebook rule: `rulebook/rules`.
- A model: `tests/models`, checked by TLC.
- Generated values: fast-check.
- What the User does: `bun:test`, in `tests/`.
```

Each release Skill, or the release steps in the project's CLAUDE.md, starts with /clean-tests.

**Today's tests are replaced Module by Module.** Each Module is one task: its sentences come from its `Capabilities.md`, and one commit adds the new checks and deletes the old tests. Nothing stands unprotected in between.
PHP# keeps its suite, because its tests are PHP#'s own forms and PHP's engine tests, and gets only the `tests.md`.

### Depends on

/tdd and /clean-tests.

## Related work

Decisions: [Work is timed in processor seconds](../../architecture/decisions/0021-work-is-timed-in-processor-seconds.md) gives the limit its unit. [The full suite runs while agents build](../../architecture/decisions/0009-full-suite-runs-while-agents-build.md) stands.
Designs: Dent's `docs/designs/tests-follow-php-sharp/design.md` holds the five forms this carries to every project. The new setup of our instructions, `profile/designs/one-setup-for-every-agent/design.md` in parkerlabs, also joins the three test Skills into /tdd. This text replaces the one there.
Other projects: PHP# builds tests over generated values, so Dent lists those values by hand until then.

## Overlaps

Which tests nobody writes stood in /plan-tests and in /dent-tests. /tdd owns it. The limit of one test stood in /write-test and in /dent-tests. /tdd owns it.

## Verification

- `git grep -nE "/(plan-tests|write-test|dent-tests)\b"` finds no Prompt in dotfiles or Dent.
- Each Module's task names, for every check, the break that turned it red.
- cmod's model of a message goes red with the key of `f0fa1a83` taken out, and cmod-web-ui's generated texts go red on 1.75.1.

## Done when

- An agent in any project opens /tdd and finds there the form of each check, and in the project's `tests.md` the tool for it.
- The next release thread of each project holds the counts of /clean-tests.
- Each Module with a `Capabilities.md` has its task, and its old tests are gone when that task closes.

## Revisions

1. The first.
