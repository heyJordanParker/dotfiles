# A build is pushed only once its design is accepted

## Problem
An agent can push a build to the development branch before anyone accepted its design (#th_5uphm6lyudcf). cmod-web-ui built a red number twice that way and released it, and Jordan got a grey number nobody had checked with him.

> and dont' fuckign skip REVIEWS from jarvis. @cmod-web-ui
> <cite>Jordan, 12-23, #th_gkeq3w7z7wcz-48wfpj</cite>

In 36 hours, 9 builds in the product repositories went up while their thread had not reached build, and only one of those had an accepted design.

Cause: the rulebook refuses the label `stage=build` and a release without an accepted design. The push between those two is not covered, so an agent that skips the label meets nothing until the release. The test shows it both ways: a build whose thread stands at triage goes through without the check, and is refused with it.

## packages/rulebook
### Capabilities
```diff title="packages/rulebook/Capabilities.md"
+ - An agent can have a push to the development branch refused when it builds a design nobody accepted.
```
### Precedent
GitHub's branch protection, which refuses a push to a protected branch until its review is approved. Deviation: the review stands on the Board, so the check reads the thread the commit names.
### API changes
One rule, `require-builds-behind-pushes`. A push is refused when a commit it adds to the development branch names a thread as `Part of #<thread>` that stands before `stage=build` with no accepted design.

These pass:
- a push to `land/`, `designs/`, or `prototype/`
- a commit that names no thread
- a commit that changes only an agent's own instructions, a Module file, or a doc
- a fix its orchestrator accepted alone, because it moved that thread to build
- dotfiles and parkerlabs, whose product is instructions
### Depends on
`lib/verdicts.ts`, which already says what an accepted design is

## Overlaps
none. The label, the push, and the release read one definition.

## UX changes
none

## Architecture
1. One Precedent, branch protection.
2. It holds for the label and the release too.
3. The fact is the thread's stage and verdict, stored once on the Board.
4. The push parsing for releases is shared, so no second copy exists.
5. No call changes.

Each push reads the threads its commits name, once each.

### Rejected
- Refusing a commit that names no thread. Of 1,310 product commits in two days, 45 name one, and nobody lost anything to the others yet.

## Verification
`zsh packages/rulebook/tests/pushed-builds.sh` runs 11 pushes: a build is refused three times, at triage with both forms of a push and at review, and the other eight pass. `release-threads.sh` gives the same 39 answers as before.

## Done when
- A push to the development branch is refused while a thread its new commits name has no accepted design, and the refusal names that thread.
- No product commit of the last two days would be refused by its thread as it stands now.

## Revisions
1. The first design.
