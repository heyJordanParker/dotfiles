---
name: principle-fix-only-what-we-hit
description: "Apply before you fix, harden, or extend anything, and whenever a review, a test idea, or your own reasoning turns up a case nobody has run into. Fix only a bug an Agent or a person actually hit, copying Extreme Programming's YAGNI."
user-invocable: false
---

# Fix only what we hit

Tokens and time are finite, and the core apps come first. Every edge case fixed before anyone hits it spends both on a bug that may never happen. So the first question for any work is whether we should do it at all, as Extreme Programming's YAGNI asks: build a thing when you need it, never when you foresee needing it.

1. Fix a bug only when an Agent or a person hit it: a run, a page, or a command that actually failed. Name that run before you change any code.
2. A bug found by reasoning, by a review, or by a test you imagined is not hit. Write nothing for it, and leave it off the Board.
3. Keep a fix to the failure that was hit. Never widen it to cover the cases around it.
4. Never expand the scope of a Task yourself. Work the Architect did not ask for waits until he asks for it, or until someone hits it.
5. Work the Architect asked for is never subject to this Principle. His request counts as hit, so it always gets built, whole.

Related: principle-five-step-algorithm, principle-solve-the-root-cause.
