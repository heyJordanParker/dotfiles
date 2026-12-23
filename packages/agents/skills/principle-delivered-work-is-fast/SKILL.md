---
name: principle-delivered-work-is-fast
description: "Apply before you design, hand over, or accept any work, and before you start a feature in a project whose test suite is slow. Slow software, a slow test suite, and load on the Mac are unfinished work."
user-invocable: false
---

# Delivered Work Is Fast

Tests are how Agents iterate, so a slow suite slows every change after it, and a full machine slows every Agent on it. Work that is correct and slow is not done.

- Speed belongs to the work that touches the code. Remove the cause before you hand over, and never file the slowness as another thread to call your own work done.
- The full test suite runs before each push. No part of it waits for a release.
- A project whose suite is past its limit in /optimize fixes the cause before it starts a feature.
- A test, a tool, or an app that fills the machine is slow for everyone else on it. Find what makes the load, and delete that work.
- Slowness is fixed, and the limit stays. Never propose a looser limit, a skipped or rarer test, or a bigger machine.
- /optimize holds the limits and runs the Process.

Related: principle-solve-the-root-cause, principle-prove-by-running.
