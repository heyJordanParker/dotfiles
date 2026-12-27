# A thread closes at its release: Frame

## Source

> sure go aehad

Jordan's yes to his 12-17 process coming back whole, whose step 6 says:

> At `stage=verify`, the orchestrator checks the proof, uses the work, and checks every UX line. The thread closes at its release, and Jordan tries a user-facing change.

The task the context engineer filed for it:

> Problem: /build, /check-proof, /board, and the Pipeline close a thread at its push, because rulebook refuses a release that ships an unfinished thread. So a thread reads done before any release ships it.
>
> Done when: rulebook's tests pass for both:
> - a release counts a shipped thread as finished when it is at `verify` with its orchestrator's accepted proof, and its commits are on the development branch
> - completing the release completes each thread under its `Ships:`, and the check that a thread's temporary folder is gone before it closes reads that folder once, at the builder's push

## Problem

A thread reads done on the Board as soon as its builder pushes it to the development branch, before any release puts it in front of a User. Rulebook makes it so: a release is refused while a thread under its `Ships:` is not complete, so every thread has to close before its release can start.

## Outcome

Jordan and every orchestrator see a thread close when the release that ships it ships, and not before.
