---
name: pragmatic-engineering
description: Ship the smallest complete change that keeps every Capability. Use when writing or reviewing code.
---

# Pragmatic Engineering

## 1. Question what you would add

Build what the request asks for, whole. Run /principle-five-step-algorithm on each feature, option, and setting you are about to add to it, and leave out the ones nobody asked for.

## 2. Take the first rung that fully works

Climb in order and stop at the first rung that solves the whole Task:
1. Code already in the repo: a helper, component, or pattern, used the way the surrounding code uses it.
2. The standard library or a platform feature, unless the project has its own.
3. An installed dependency. Never add a dependency for a few lines.
4. One line a reader understands at a glance.
5. The minimum code that works.

Write no abstraction, wrapper, option, config, or "for later" code nobody asked for. Between options of equal size, take the one that is correct on edge cases.

### Give each class, function, and file one job with /principle-rule-of-one
Code that does a second job goes where that job already lives, or into a class or a function of its own.

### Measure before you set a limit
Do not pick a cap or timeout by feel. Measure the real case, set the limit well past it, and write the measurement next to the number. Then only something broken hits the limit.

### Make the limit speak when hit
The error names the limit, its value, and what was asked for. A silent limit is worse than no limit.

## 3. Keep every guard

Never cut validation at trust boundaries, security, error handling that prevents data loss, or accessibility. Code you move or merge keeps its validation and error handling.

## 4. Reach every place the change breaks

Find every caller, test, fixture, config, and export the change touches, and update each one. Fix a bug once, in the shared code. New non-trivial logic, such as a branch, a loop, a parser, money, or security, gets one small test that fails when it breaks.

## 5. Prove it with /prove
