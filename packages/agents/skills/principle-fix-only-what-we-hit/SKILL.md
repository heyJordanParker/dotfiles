---
name: principle-fix-only-what-we-hit
description: "Apply before you fix, harden, or extend anything, before you choose between ways to do something, and whenever a review, a test idea, or your own reasoning turns up a case nobody has run into. Fix only a bug somebody hit or you reproduced, copying Extreme Programming's YAGNI."
user-invocable: false
---

# Fix only what we hit

Tokens and time are finite, and the core apps come first. Every edge case fixed before anyone hits it spends both on a bug that may never happen. So the first question for any work is whether we should do it at all, as Extreme Programming's YAGNI asks: build a thing when you need it, never when you foresee needing it.

1. Fix a bug only when an Agent or a person hit it, or when you reproduced it on the running product. Name that run before you change any code.
2. A bug you only reasoned about, or that a review only described, is not one yet. Reproduce it, or write nothing for it and leave it off the Board.
3. Choose a way by the Problems people have today, never by a danger nobody has met. When its only advantage is such a danger, take the simpler way.
4. Fix the cause of that failure whole, so nothing that comes from it can fail again. A different cause that nobody hit stays as it is.
5. Never expand the scope of a Task yourself. Work the Architect did not ask for waits until he asks for it, or until someone hits it.
6. Work the Architect asked for is never subject to this Principle. His request counts as hit, so it always gets built, whole.

Related: principle-five-step-algorithm, principle-solve-the-root-cause.
