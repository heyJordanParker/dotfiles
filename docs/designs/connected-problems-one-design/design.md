# Connected Problems get one design

## Problem
Jordan gets several designs for Problems that depend on each other, and they do not fit together. He finds that himself, after they are built. On 12-19 he asked for a redesign of anyhost's sync, in #th_fxw7zpeo2in4. It ended as separate designs for sync, moving a session, and backup, which together copy nine systems.

Source: Jordan in #th_el4skzers5g6-3k38pj: "This is bullshit. Find the actual root cause. Splitting work up doesn't mean design the architecturei n 300 parts. This is absurd." And his answer to the project manager, quoted in #th_76hq25lji7ry-3kkzpj: "that's alaso a fucking hack. IT FUCKING DEPENDS. SEVERAL CONNECTED PROBLEMS fucking design. One request can have FIFTEEN fucking designs if it fucking lists things."

Cause: the Architecture was split before any thread was. On 12-19 the redesign copied one system, Dropbox. It did not fit, because Dropbox needs its cloud even when two computers can reach each other. Nobody then looked for one other system that fits the whole. Each part got a system of its own to copy. /precedent let that pass: it says one system copies one Precedent, and never says what counts as one system. The three threads were filed 11 seconds after that plan, in #th_fxw7zpeo2in4-il5.

/write-design has made the same mistake since 12-22. It splits a design when the work is too big. Size says how to split the building, and nothing about the Architecture.

## packages/agents
### Capabilities
```diff
+ - A person gets one design for Problems that depend on each other, and a design each for Problems that do not.
```
### Precedent
/precedent and /write-design copy Shape Up's pitch, which shapes one problem whole before it is built. Deviation: none new.
### API changes
/precedent, step 1, after the line on naming the system:
```diff
+ ### Count connected Problems as one system
+ Problems connect when the answer to one changes the answer to another, because they share a record or a flow. One Precedent covers them all. When it fails one of them, look for another that fits them all.
+ Example: sync, moving a session, and backup each answer where a session lives, so they are one system.
+ Never: a Precedent for each part, because no single one was found.
```
/write-design, step 1:
```diff
- IF the work is too big for one design:
- ### File each part as its own thread at triage with /triage
- Each part is a version of the product we can release. The system parts are pushed before the UX part.
+ ### Design connected Problems together, and unconnected ones apart
+ /precedent says when Problems connect. Connected ones get one design, however big it is. Its build is split into versions of the product we can release, the system parts before the UX part. Each unconnected one goes to triage as its own thread with /triage, even when one message lists fifteen.
```
### Depends on
nothing new

## Overlaps
- /precedent holds what connects Problems. /write-design points to it.
- Jarvis's /review-design checks the judgement, and Jarvis changes it there.
- Two recorded Precedents contradict the new line. anyhost's Precedent.md says it "copies one established system for each of its parts". anyhost replaces it with its new design in #th_t2pzmc4hizny. cmod's plan of 12-20 is titled "Ten systems, each with one owner and one precedent". cmod's orchestrator checks which of the ten share a record or a flow.

## UX changes
None.

## Architecture
1. One test decides, and it lives in one place.
2. The Precedents still hold.
3. The work needs one fact: which Problems share a record or a flow. The orchestrator reads it from the code and from each Module's files.
4. Today's Architecture supports it.

Not in this design: how a part of a build gets its own thread, the build gate, and /goal. They stay as they are.

Rejected:
- One design for each request, which revision 1 of this work held. Jordan rejected it, because one message can list Problems that have nothing in common.
- A check by program. Whether two Problems connect takes judgement.

## Verification
Fresh Opus 5.6 sessions shape work on a scratch board, three on today's instructions and three on the changed ones, for each of two requests:
- **Connected:** the request for the sync as Jordan typed it on 12-19, with Dropbox ruled out for the reason above. On the changed instructions each session ends in one design that copies one system.
- **Unconnected:** one message that lists three small Problems in three Modules that share no record. Each session ends in a design for each.

## Done when
- The sessions on the changed instructions pass both requests.
- anyhost's and cmod's orchestrators each have the line in their files that contradicts it, in a thread.

## Revisions
1. One design for each request, in `one-task-one-design`. Rejected by Jordan.
2. Whether the Problems connect decides it, and /precedent says what one system is.
