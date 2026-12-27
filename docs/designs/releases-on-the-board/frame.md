# Releases on the Board: Frame

## Source

> one, what is "board-ship"? and since when do we have such a poorly named CLI?
>
> two, this reveals a fundamental issue in our own process – we're assuming threads are shippable individually & our processes reinforce that
>
> releases should be, in some shape, reflected on the board and in our process.
>
> right now our shape allows for a thread & equated that to a push on master & release, blurring the lines of what's what
>
> this isn't fixed by an agent "fixing" the bad state every time. it's fixed by shifting left & looking at what are we doing wrong here fundamentally & fixing it
>
> give me a better proposal
> (Jordan, 27 December, under the proposal that a thread closes when the release that ships it closes)

His earlier words on the same subject:

> 9. Release         orchestrator   ships it to production, and closes the thread
> ?? where the f*ck does this come from?
> why would an individual change/bugfix = release to prod?
> that is incoherent. Releases are in batches & have their own process & validation. Often project dependend. WHy are we shoving them here?
> (22 December, on a Pipeline draft)

> the development branch is where DEVELOPMENT should happen.
> the PRODUCTION branch is where production should happen.
> (22 December)

> Why the fuck are checks done or planned for AFTER release? That is absurd process wise.
> (22 December)

> the point is:
> 1. a worktree builds feature to COMPLETION & to a READY TO RELEASE STATE
> 2. then this goes to master
> 3. master literally only gets complete work
> (27 December)

> His stage list: triage, shape, design, review, build, release, closed ("still not complete but a better starting point").
> | release | Orchestrator | Uses it, checks every UX line, releases |
> | closed | Jordan | Tries it, user-facing products only |
> (17 December, his process, approved again on 27 December)

## Problem

A thread is one piece of work, and a release ships many of them. Our process knows only threads: a builder pushes to the development branch and closes its thread, a release is one more thread whose first post lists `Ships:`, and the daily flow numbers count each closed thread as a release. So a thread reads shipped while no User has it, and agents patch that state after the fact, as `board-ship` would have.

## Outcome

The Board shows each release, what it ships, and where it stands, and each thread shows whether its work is only finished or out to Users. Releases run in batches, by each project's own process and validation.
