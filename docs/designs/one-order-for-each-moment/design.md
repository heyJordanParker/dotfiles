# One order for each moment

## Problem
Two shared lines apply at the same moment and order the opposite, so nobody can predict what an agent does (#th_nu7ye7mtysbu). Jordan pays for it with corrections:

- **His request.** One line says it always gets built, another that "a requirement from someone smart is still questioned". Dent asked him again for what he had ordered (#th_pmaptl7glysl).
- **A bug.** One line keeps a fix to the failure that was hit, another spreads it to "every place with the same fault". totalrecall added parts for cases nobody hit (#th_32xsclgk2zpw).
- **UX he has.** The Principles protect a Capability and never the way he uses it, and one says to cut a UI element below the bar. An agent decided to take out the bell (#th_mb2hfv5aofcw).
- **His money.** Four lines word the gate four ways, and none says what an approved amount covers. copium stopped with $2.80 of his $8.00 unspent (#th_renhq2b7ivcq).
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
The lines every session loads carry the whole answer:
```diff title="CLAUDE.md, Principles"
- fix only a bug an Agent or a person actually hit, never one found by reasoning or review
+ Fix a bug only when somebody hit it or you reproduced it, and then remove its whole cause
- Before you add anything
+ Before you add anything the Architect did not ask for
- Never remove or break a Capability they have
+ Keep every Capability they have, and every way they reach it
+ New UX reaches Users only when it is intuitive, excellent, and beautiful. UX they have is improved in place
+ follow the shape our own code already has inside it
```
```diff title="rules/collaboration.md"
- The Architect decides the Capabilities, the UX, and every spend of money.
+ The Architect decides the Capabilities, the UX, and every new spend of money. An amount he approved covers every run inside it, so spend it without asking again.
```
design-quality.md says when a design is finished: every failure somebody hit is gone, every Capability the thread asks for is there, and the five questions hold.
### Depends on
packages/agents

## packages/agents
### Capabilities
none
### Precedent
the same
### API changes
The Principles behind those lines say the same: /principle-five-step-algorithm, /principle-fix-only-what-we-hit, /principle-solve-the-root-cause, /principle-only-excellent-ux, /principle-dont-break-userspace, /principle-one-system-precedent, and /principle-own-the-outcome. So do /pragmatic-engineering, /critical-path, /write-design, and /create-verification. Every changed line stands in [changes.diff](changes.diff).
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
`rulebook check` finds no error in the 14 files. A search for each old line finds none left. The output is seen in Jordan's corrections, as /remember step 5 says.

## Done when
- Jordan approved the Proposal, and the text is on `master`.
- `git grep` finds none of the old lines.

## Revisions
1. The first design, from the review in #th_6d2qg3adyoy7.
