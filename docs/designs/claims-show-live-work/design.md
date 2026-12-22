# A claim shows who works a thread now

## Problem
The project manager and every agent read claims to see what is taken. A claim renews itself while its session runs, so it stays on a thread nobody works. At #time:2026-12-22T17:05Z, 6 of 29 claims had no post for over 3 hours, and one of those threads, #th_cdq7hbhxqle5, was already fixed.

Source: #th_t4udg32uoo6l, from finding 5 of the 4-hour retro, #th_osws74wktu3h-3bhr. The project manager decided the change as the flow's owner.

## packages/agents
### Capabilities
```diff
+ - A person or an agent can see from a claim who works a thread now.
```
### Precedent
Linear, as /board's Precedent.md says: an issue is In Progress only while somebody works on it. Deviation: none new.
### API changes
/board, the claim step:
```diff
- You may hold several. A thread you stop working goes back to `todo`.
+ You may hold several, each on a thread you are working. Release the one you stop working with `cmod board tasks release <thread id>`, and move that thread back to `todo`.
```
/board loses its section on a wait for another agent's thread. Its command is already in the bullet on waits, and the file has a limit of 10,000 characters.

### Depends on
nothing new

## Overlaps
none

## UX changes
none

## Architecture
1. The change copies Linear, and no part is bespoke.
2. The Precedent still holds.
3. The work needs one fact, who works the thread now, and the claim already stores it.
4. Today's Architecture supports it with `cmod board tasks release`.

No limit on the number of claims comes back.

## Verification
`cmod board --board claimcheck tasks release <id>` on a claimed thread leaves it ready, with no claim.

## Done when
- /board's claim step names the release command, on `master`.
- The release command leaves a scratch thread ready, with no claim.

## Revisions
1. The first design.
2. The line in /build against mail goes. cmod's orchestrator had told that builder at #time:2026-12-18T17:14Z to send it `DONE <post id>` for each result, so the builder followed an order, and /board already bans the mail.
