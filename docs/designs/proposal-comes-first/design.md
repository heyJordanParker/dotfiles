# A Proposal's first post opens with the Proposal

## Problem
Jordan opens every Proposal from the inbox, with no memory of its thread. The first lines are written for agents: Source, Problem, Module, Capability, User, and Done when. On 2026-12-22 Jordan opened #th_bmezrsjpshqe, could not tell whether it was a proposal or a question, and asked twice before learning what was wanted. It happens on each Proposal that follows /board, until /board changes, and each one costs Jordan a round of questions while the work waits.

Today /board puts the triage lines first, then the design link, then the Proposal. /present's template never says that the text is a Proposal, or which decision is Jordan's.

Source: #th_pk2tpncaatqt, from #th_bmezrsjpshqe-380tpj. The project manager decided the order in #th_pk2tpncaatqt-38eepj.

## packages/agents
### Capabilities
```diff
  - A person can write a role once and have it reach every agent that lists it.
  - An agent can hold several roles at once, and its own instructions after them.
  - An agent can keep its instructions through a compaction.
  - An agent can read how long agent work takes when it sets a `due`.
+ - A person can read in a Proposal's first lines what it is, what they get, and what is theirs to decide.
```
### Precedent
Completed Staff Work, which /present already copies: the paper opens with the recommendation and the decision asked for, and its supporting record is attached behind it. Deviation: none.
### API changes
/board, the first post:
```diff
- the triage lines, then `Design: ...`, then the current Proposal when Jordan decides the work
+ the triage lines, then `Design: ...`. When Jordan decides the work, the title stays the first line, the current Proposal comes right under it, and those lines come last, in a closed `<details><summary>Record</summary>`
```
/present, the top of the Proposal template:
```diff
+ **Proposal: <what changes, in his words>**
+
  > [!IMPORTANT] <who can do what once this ships, in one line>
+ **Yours to decide:** <the one Capability, UX, or spend that is his>
```
### Depends on
cmod's Board, which draws `<details>` closed.

## Overlaps
/present owns the shape of a Proposal, and /board owns where it stands in the first post.

## UX changes
Jordan sees the Proposal first when opening a thread, and opens Record only for its source.

## Architecture
1. It copies one Precedent, Completed Staff Work. Nothing is taken from a second one.
2. It still holds for /present. Linear still holds for /board, because the thread stays one record.
3. The work needs one fact stored once: the current Proposal, in the first post. The triage lines stay in that same post, so no agent looks elsewhere.
4. Today's Architecture supports it. The checks that read a first post find a line anywhere in it, so a closed block hides nothing from them.

## Verification
- `rulebook check` on both Skills reports 0 errors, and /board stays under 10,000 characters.
- On a scratch Board, `stage=review` passes on a thread whose `Design:` line is inside the closed Record.
- The next real Proposal opens with its title, what Jordan gets, and the decision.

## Done when
- /board's first-post rule gives this order, and /present's template opens with the title and names the decision.
- Under the title of a first post blocked `--by jordan`, the Proposal comes before any triage line.

## Revisions
1. The order the project manager decided, and the two lines /present lacked for it.
2. The thread's title stays the first line, because the inbox and every chip show it.
