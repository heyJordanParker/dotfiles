# Connected Problems get one design

## Problem
Jordan gets designs that do not fit together, and finds that himself, after they are built. On 12-19 he asked for a redesign of anyhost's sync, in #th_fxw7zpeo2in4. It ended as separate systems for the network, sync, moving a session, and backup, which together copy nine others.

Source: Jordan in #th_el4skzers5g6-3k38pj: "Find the actual root cause. Splitting work up doesn't mean design the architecturei n 300 parts." And his answer quoted in #th_76hq25lji7ry-3kkzpj: "IT FUCKING DEPENDS. SEVERAL CONNECTED PROBLEMS fucking design. One request can have FIFTEEN fucking designs if it fucking lists things."

Cause: nobody asked which system makes which decision. On 12-20 Jordan asked for a breakdown: "what are the systems. how do we split the capabilities between them. who owns what. what's each systems' individual SYSTEM precedent." The answer, #th_fxw7zpeo2in4-il5, named an owner and a Precedent for each system. It did not show that two of them answer one question, what happens when two computers change the same session:

- Sync copies CouchDB, which picks one winner.
- Move copies Dropbox, which keeps both and marks one as a conflicted copy.

Each part matched its own Precedent, so a review of each part found nothing. It is happening again today. In #th_t2pzmc4hizny-3khgpj two halves of one move copy two systems, and disagree on which computer wins.

The breakdown was right, and so is a Precedent for each system. What was missing is the decision each system makes.

## packages/agents
### Capabilities
```diff
+ - A person can see in a design which system makes each decision, and that no two make the same one.
```
### Precedent
Unchanged. /precedent keeps one Precedent for one system.
### API changes
/precedent, step 1, after the line on naming the system:
```diff
+ ### Give each decision to one system
+ List what the work has to decide, such as which computer holds a session. Problems connect when the answer to one changes the answer to another. Connected ones are one system with one Precedent, in whatever Modules or projects their code lives. A system that only uses another stays its own.
+ Example: the Board posts over the transport between computers, and neither changes what the other decides, so they are two systems with two Precedents.
+ Example: sync and moving a session both decide what happens when two computers change one session, so they are one system.
+ IF the Architect asks for the work broken down by system, list the decisions each one makes beside its owner and its Precedent.
```
/precedent, step 2:
```diff
- A recorded Precedent governs.
+ A recorded Precedent governs its system. When one system's code lives in two Modules, both files name the same Precedent.
```
/write-design, step 1:
```diff
- IF the work is too big for one design:
- ### File each part as its own thread at triage with /triage
- Each part is a version of the product we can release. The system parts are pushed before the UX part.
+ ### Design connected Problems together, and unconnected ones apart
+ /precedent says when Problems connect. Connected ones get one design, however big. Its build is split into versions of the product we can release, the system parts before the UX part. Each unconnected one goes to triage as its own thread with /triage, even when one message lists fifteen.
```
### Depends on
nothing new

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/design-quality.md`, the template's Overlaps:
```diff
- <each Capability or fact two Modules claim, and the one that owns it now, or none>
+ <each Capability, fact, or decision two Modules claim, another project's Module included, and the one that owns it now, or none>
```
### Depends on
nothing new

## Overlaps
- /precedent holds what connects Problems. /write-design points to it.
- Jarvis's /review-design checks the judgement, and Jarvis keeps its wording.

## UX changes
None.

## Architecture
1. One test decides, and it lives in one place, /precedent.
2. The Precedents still hold.
3. The work needs one fact for each decision: the system that makes it. A design's `Overlaps` already names what two Modules claim, so a decision goes there too.
4. Today's Architecture supports it.

How each earlier answer fails:
- **By size**, as /write-design does since 12-22: it says how to split the building, and nothing about the Architecture.
- **By request**, revision 1: one message can list Problems that have nothing in common. Jordan rejected it.
- **By a shared record or flow**, revision 2: the Board and the transport share a flow, and he wants them apart.

Recorded lines that need a look once this ships, each filed with its orchestrator: anyhost's Precedent.md, "copies one established system for each of its parts", and cmod's plan of 12-20, "Ten systems, each with one owner and one precedent". Both can be right. Each orchestrator checks that no two of its systems make one decision.

Not in this design: how a part of a build gets its own thread, the build gate, and /goal.

## Verification
Fresh Opus 5.6 sessions, three on today's instructions and three on the changed ones, for each request, on a scratch board:
- **The sync, as it happened.** The session gets his request of 12-19 and anyhost's design on PostgreSQL's replication, then his message of 12-20 that asks for the breakdown by system. It passes when the breakdown gives each decision to one system, and what happens when two computers change one session has one answer.
- **Two systems that should stay apart.** The Board and the transport between computers, from his words to cmod that day. It passes when they stay two systems.
- **A list.** One message with three small Problems in three Modules. It passes when each gets a design of its own.

## Done when
- Every session on the changed instructions passes.
- anyhost's and cmod's orchestrators each have a thread for their recorded line.

## Revisions
1. One design for each request, however big. Rejected by Jordan.
2. Problems that share a record or a flow connect.
3. Replanned from a new cause: two systems made one decision, and nothing asked which system makes it.
