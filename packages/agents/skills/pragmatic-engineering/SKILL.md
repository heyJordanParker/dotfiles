---
name: pragmatic-engineering
description: Ship the smallest complete change that keeps every Capability. Use when writing or reviewing code.
---

# Pragmatic Engineering

## 1. Question the requirement

Run /principle-five-step-algorithm on the request. Skip features, options, and flexibility nobody asked for, and name each in one line of your reply.

## 2. Take the first rung that fully works

Climb in order and stop at the first rung that solves the whole Task:
1. Code already in the repo: a helper, component, or pattern, used the way the surrounding code uses it.
2. The standard library or a platform feature, unless the project has its own.
3. An installed dependency. Never add a dependency for a few lines.
4. One line a reader understands at a glance.
5. The minimum code that works.

Write no abstraction, wrapper, option, config, or "for later" code nobody asked for. Between options of equal size, take the one that is correct on edge cases.

### Measure before you set a limit
Do not pick a cap or timeout by feel. Measure the real case, set the limit well past it, and write the measurement next to the number. Then only something broken hits the limit.

### Make the limit speak when hit
The error names the limit, its value, and what was asked for. A silent limit is worse than no limit.

## 3. Keep every guard

Never cut validation at trust boundaries, security, error handling that prevents data loss, or accessibility. Code you move or merge keeps its validation and error handling.

## 4. Reach every place the change breaks

Find every caller, test, fixture, config, and export the change touches, and update each one. Fix a bug once, in the shared code. New non-trivial logic, such as a branch, a loop, a parser, money, or security, gets one small test that fails when it breaks.

## 5. Review your diff in six groups

Read the diff and the code it touches, then check each group in order:
1. Bug: a wrong result, a crash, a missed edge case such as empty, zero, or time zones, or a caller the change breaks.
2. Risk: injection, secrets, unchecked User input, swallowed errors, or writes in the wrong order.
3. Scale: check-then-write races, lists that only grow, a query per item, or per-process state that must be shared.
4. Missing test: risky new logic with no test that fails when it breaks.
5. Speed: a large slowdown at the project's real load.
6. Lean: dead code, a helper the repo already has, an abstraction with one implementation, or near-copies that must change together.

Fix each finding that has a concrete failing case before you report the work done.
