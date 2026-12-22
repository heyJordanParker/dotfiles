# The builder owns its work, and every design is one versioned file

## Problem
Commit 45f8300 landed a nine-step Pipeline that Jordan had not approved. It made two changes he rejects in #th_vh6hyteqrh5j-2picpj:
- The Verify step says "The Orchestrator, never the Builder", so a builder does not verify the work it owns.
- A design is a `docs/plans/<name>.md` called a Plan, with the shaping left in the thread. He asked for one design.md that the repository stores and versions.

In #th_cy6je744hvai-2sf4pj he adds that the orchestrator validates the builder's proof and spot checks it, as a safety net, and does not repeat the builder's work.

## Modules
- packages/claude: the global CLAUDE.md's Pipeline, Domain.md, `rules/plan-quality.md`, `rules/roles.md`.
- packages/agents: orchestrator.md, /shaping, /write-plan, /board, /orchestrate, /create-loop, /prove, and each other Prompt that says "Plan" for the design.
- packages/rulebook: require-plan-sections, require-plan-links-on-review, and each rule that says "Plan" for the design.
- docs/architecture/Architecture.md.
- Overlaps: CLAUDE.md, /board, and /orchestrate each say who verifies. CLAUDE.md owns the steps, and the two Skills say how each is done.

## Capability changes
none. These Prompts set how agents work.

## UX changes
- Jordan opens one design.md per piece of work, in its repository, from the thread's first post.
- "Plan" goes as a name. The one document is the design.

## Precedent
A GitHub pull request: the author runs the checks, a second person checks that evidence, and the author merges. The design file copies Kubernetes, which keeps each enhancement proposal in one folder of its repository and versions it with git.

## Architecture
The Pipeline, as CLAUDE.md will read:
```text
1. Triage         orchestrator   the thread: Problem, Source, Module, Capability, User, Done when
2. Shaping        orchestrator   requirements, shapes, and the fit check, written into design.md
3. Design         orchestrator   the finished design.md, and a prototype when the UX changes
4. Design review  Jarvis         the verdict on the design
5. Proposal       Jordan         only for a Capability, a meaningful UX, or the money, and never
                                 for a fix of a failure someone hit that changes neither UX nor money
6. Build          builder        builds it, verifies it the way the User uses it with /prove, runs
                                 the full suite, and hands on its Proof
7. Verify         orchestrator   validates the Proof against Done when, and spot checks the work,
                                 then the builder lands it
8. Release        orchestrator   production moved, thread closed
```
The files:
```text
docs/designs/<name>/
├── design.md        <- the shaping and the design, one file, committed at every revision
└── prototype/       <- the options Jordan tunes, when the UX changes
```

- Validating the Proof: each Done when line has Evidence made after the builder's last edit, and the Evidence shows what the line claims.
- Spot checks: the orchestrator runs what it doubts, and what would hurt Users most if the Proof is wrong. It never reruns the builder's whole verification, and no count is set. A line with no Evidence, or a failed spot check, sends the thread back to build with what failed.
- The check happens before the code lands, as it does today. /orchestrate keeps its ACCEPTED post and its landing step.
- /prove's "The Agent that presents the changeset runs it" becomes "The Agent that lands the code runs it", so the builder runs the full suite and its Proof holds that run.
- /create-loop keeps its order. The worker verifies its item with the verify Skill, the orchestrator validates that Proof and spot checks it in the worker's checkout, and the worker lands it.
- One task has one design. There is no Slices section, as Jordan ruled in #th_pmaptl7glysl-ina.
- Git versions design.md, and its Revisions section says what each version changed. Architecture.md's "Versions are new files, never overwrites" and every `-V<N>` name go.
- /write-plan becomes /write-design, and plan-quality.md becomes design-quality.md. "Plan" becomes "design" in every Prompt, rule name, description, and message that means the design. Claude Code's plan mode keeps its name.
- Finished files in docs/plans stay where they are.

## Verification
- A fresh builder session, given a small design, builds it, verifies it, lands it in a scratch repository, and posts its Proof with nobody telling it to verify.
- A fresh orchestrator session, given a Proof with one false line, finds that line without rerunning every check, and sends the thread back to build.
- `rulebook check` refuses a design.md with a missing section.

## Done when
- No Prompt in packages/agents or packages/claude says the builder may not verify, or tells an orchestrator to rerun a builder's whole verification.
- `grep -rwi plan packages docs/architecture` finds only plan mode, history, and other meanings, listed in the thread.
- No live Prompt or rule names docs/plans, `-V<N>`, or /write-plan.
- `rulebook check` passes in every project with a Board channel.
- Each line of the Pipeline that changes traces to Jordan's words, linked in the thread.

## Revisions
1. The builder verifies, and the orchestrator tests again after. One design.md per piece of work.
2. The whole Pipeline, one version rule, and "Plan" becomes "design" everywhere.
3. The orchestrator validates the proof and spot checks it, and repeats nothing.
4. The builder runs the full suite, /create-loop follows the same order, and the check moves after landing.
5. The four revisions are one file. The Slices section is gone, and bug fixes skip the Proposal, both as Jordan already ruled.
6. The check stays before landing. The move after landing was in no words of Jordan's, and it was the only part left to ask him.
