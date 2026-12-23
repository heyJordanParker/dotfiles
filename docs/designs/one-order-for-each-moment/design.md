# One order for each moment

## Problem
Two shared lines apply at the same moment and order the opposite, so nobody can predict what an agent does (#th_nu7ye7mtysbu). Jordan pays for it with corrections:

- **His request.** One line says it always gets built, another that "a requirement from someone smart is still questioned". Dent asked him again for what he had ordered (#th_pmaptl7glysl).
- **A bug.** One line keeps a fix to the failure that was hit, another spreads it to "every place with the same fault". totalrecall added parts for cases nobody hit (#th_32xsclgk2zpw).
- **UX he has.** The Principles protect a Capability and never the way he uses it, and one says to cut a UI element below the bar. An agent decided to take out the bell (#th_mb2hfv5aofcw).
- **His money.** Four lines word the gate four ways, and none says what an approval covers or what counts as money. copium stopped a round he had approved because it could cost $1.21 more (#th_renhq2b7ivcq-3u9b). A cmod builder stopped a check for two minutes of use on his Claude subscription (#th_umfec624rkwa-4jo3pj).
- **Our own code.** One line forbids copying it, another orders it.
- **When a design is finished.** "Try again until you can't break it" has no end, and Jordan refused work on imagined problems.
- **A slow command.** One line files it, another forbids filing it.

Cause: each correction was written into one file, and the older line that said the opposite stayed. Every session loads only the one-line list in CLAUDE.md. In five days agents opened a Principle's own file 7 times, so a correction written there reached almost nobody.

## packages/claude
### Capabilities
none
### Precedent
none, the Principles stay as they are, and each moment keeps one line
### API changes
The first five moments get their whole answer in the lines every session loads:
```diff title="CLAUDE.md, Principles"
- fix only a bug an Agent or a person actually hit, never one found by reasoning or review
+ Fix a bug only when somebody hit it or you reproduced it, never one you only imagined, and then remove its whole cause
- Question the requirement
+ What the Architect asked for is settled, so question what you would add to it
- Never remove or break a Capability they have
+ Keep every Capability they have, and every way they reach it
+ New UX reaches Users only when it is intuitive, excellent, and beautiful. UX they have is improved in place
+ follow the shape our own code already has inside it
```
```diff title="rules/collaboration.md"
- The Architect decides the Capabilities, the UX, and every spend of money.
+ The Architect decides the Capabilities, the UX, and every new spend of money. His approval is for the work it was given for, so finish that work, also when it costs a little more, and report what it cost. A run that adds nothing to a bill, such as one on the Claude subscription, is not new money. A run on a service that charges for each use is.
```
A plan and a slow command get theirs where that moment is. design-quality.md, which loads with every design, says when one is finished: every failure somebody hit is gone, every Capability the thread asks for is there, and the five questions hold.
### Depends on
packages/agents

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
The Principles behind those lines say the same: /principle-five-step-algorithm, /principle-fix-only-what-we-hit, /principle-solve-the-root-cause, /principle-only-excellent-ux, /principle-dont-break-userspace, /principle-one-system-precedent, and /principle-own-the-outcome. The two on UX add that it goes when he ordered it gone, as with the progress bars. /pragmatic-engineering, /critical-path, and /write-design agree. /create-verification no longer files a slow command, so /principle-delivered-work-is-fast alone says who fixes it: the work that touches the code. Every changed line stands in [changes.diff](changes.diff).
### Depends on
packages/claude

## Overlaps
- #th_zd7qmisi7owe changes two other lines of /principle-own-the-outcome, and #th_zrbnptbna4dr rewrites communication.md. No line is in two designs.

## UX changes
none

## Architecture
1. No system changes, so no Precedent does.
2. Each one still holds.
3. A moment has one order, and it stands where every session reads it.
4. The Principles' own files keep the reasons.
5. No call changes.

No Principle is added or dropped.

### Rejected
- A line that says which of two orders wins. Both lines would stay, and an agent that reads one never sees it.

## Verification
Each new line, read against the case it came from:

| The case | What the line says now |
| --- | --- |
| Dent asked again for "both" pixels and the server | What he asked for is settled |
| copium stopped at $1.21 more | It finishes the round, and reports the cost |
| A cmod builder stopped a check on his subscription | That is not new money |
| copium's GPU account charges for each use | A round he has not approved is new money, so the agent asks first, as /critical-path says |
| The bell was to go because Slack has none | He saw no replacement, so it stays |
| He ordered the progress bars gone | He ordered it, so nobody asks what replaces them |
| totalrecall fixed cases nobody hit | They come from no cause somebody hit, so they stay out |

`rulebook check` finds no error in the 14 files. Later corrections of his show whether a line holds, as /remember step 5 says.

## Done when
- Jordan approved the Proposal, and the text is on `master`.
- `git grep` finds none of the old lines.

## Revisions
1. The first design, from the review in #th_6d2qg3adyoy7.
2. An approval covers its work to the end, and what the business already pays for is not new money. UX he ordered gone goes. "Ask first whether we should do it at all" stays in the short list. One line says who fixes a slow command.
3. A run is not new money only when it adds nothing to a bill. A service that charges for each use waits for him, unless he approved that work.
