# The Pipeline is the nine steps Jordan told Jarvis to build, with his later corrections

## Problem
On 12-20 Jarvis showed Jordan nine steps, and he answered "build it". Commit 45f8300 wrote them down with one difference that nobody showed him: the builder waits for the Proof check before it lands its code. Since then he corrected two more parts, and the live Prompts still hold the old text.
- The Verify step says "The Orchestrator, never the Builder".
- A design is an unversioned file called a Plan. He asked for one design.md that the repository stores and versions.

## Modules
- packages/claude: the Pipeline in CLAUDE.md, Domain.md, `rules/plan-quality.md`, `rules/roles.md`.
- packages/agents: orchestrator.md, /shaping, /write-plan, /board, /orchestrate, /create-loop, /prove, /prototype, and each other Prompt that says "Plan" for the design.
- packages/rulebook: require-plan-sections, require-plan-links-on-review, and each rule that says "Plan" for the design.
- docs/architecture/Architecture.md.
- Overlaps: who lands the code, and when, is in four places. `rules/collaboration.md` and Decision 0004 say the builder lands it after validating. CLAUDE.md's step 7 and /orchestrate make it wait. collaboration.md keeps the fact, and the other two follow it.

## Capability changes
none. These Prompts set how agents work.

## UX changes
- Jordan opens one design.md per piece of work, from the thread's first post.
- "Plan" goes as a name. The one document is the design.

## API changes
none

## Precedent
GitLab Flow with its merge request removed, as Decision 0004 records: the author validates and pushes without waiting for anyone, and a production branch follows production. The design file copies Kubernetes, which keeps each enhancement proposal in one folder of its repository and versions it with git.

## Architecture
The steps that change. Steps 1, 2, 4, and 9 stay word for word.
```text
3. Design       orchestrator   the final design.md, and a prototype for a meaningful UX change
5. Proposal     orchestrator   presents to Jordan a Capability change he did not request, a
                               meaningful UX change, a major architectural decision, or major
                               spending. Never a bug fix. System work builds meanwhile, and
                               the UX lands last.
6. Build        builder        builds it, verifies it, lands it on the development branch
                               itself, and hands on its Proof
7. Proof check  architect role checks that the Proof is sufficient
8. Verify       orchestrator   spot checks the landed work before the release, and never
                               repeats the builder's verification
```
Each change and the words it comes from:

| Change | Source |
| --- | --- |
| The builder verifies its own work | #th_vh6hyteqrh5j-2picpj, and 12-20, 0ab74aa1/b56817f2 |
| The builder lands it without waiting | 12-17, 0ab74aa1/636c1c62, #th_nraifsnozqh7, #th_cy6je744hvai-31nxpj |
| The architect role checks that the Proof is sufficient | 12-20, 0ab74aa1/b56817f2 |
| The orchestrator spot checks, after, and repeats nothing | #th_vh6hyteqrh5j-2picpj, #th_cy6je744hvai-2sf4pj |
| One final design.md, stored and versioned in git | 12-14, d784a290/edeba5f2, and 12-17, 0ab74aa1/cf7996e2 |
| Shaping notes stay out of the repository | 12-14, d784a290/82c675de |
| A section for all API changes | #th_smsi3glben4t-e3s, #th_tjel3u2ojqvt-2g4ypj |
| Only Capability changes he did not request reach him | 12-17, 0ab74aa1/cf7996e2 |
| Major architectural decisions reach him, and bug fixes never do | #th_hf654gg7xvb3-2nn2pj |
| Spending reaches him only when it is major | 12-14, d784a290/eda8f92d |
| System work never waits for his UX review | 12-17, 0ab74aa1/deab08ab |

- The Proof check: each Done when line has Evidence made after the builder's last edit, and the Evidence shows what the line claims. A line that fails sends the thread back to build.
- The spot check: the orchestrator runs what it doubts, and what would hurt Users most if the Proof is wrong. No count is set.
- /orchestrate loses its ACCEPTED post and the wait for it. Its builder lands after /prove, then posts DONE with the commit and the Evidence. "Judge a return by running it" becomes the Proof check and the spot check.
- /create-loop follows the same order. Its worker verifies and lands each item, and the orchestrator spot checks it before the ship command.
- /prove's "The Agent that presents the changeset runs it" becomes "The Agent that lands the code runs it", so the builder's Proof holds the full suite.
- No step cuts slices. Work too big for one design becomes separate tasks, each a version we can release, as the nine steps he approved say and /write-plan says today.
- Git versions design.md, and its Revisions section says what each version changed. Architecture.md's "Versions are new files, never overwrites" and every `-V<N>` name go.
- The file is `docs/designs/<name>/design.md`, beside its prototype. /write-plan becomes /write-design, and plan-quality.md becomes design-quality.md. "Plan" becomes "design" where it means the design. Claude Code's plan mode keeps its name.
- The design's shape gains `## API changes` after UX changes: by system, each with its Capabilities.
- Finished files in docs/plans stay where they are.

## Verification
- A fresh builder session, given a small design, builds it, verifies it, lands it in a scratch repository, and posts its Proof with nobody telling it to verify or to land.
- A fresh orchestrator session, given a Proof with one false line, finds that line without rerunning every check, and sends the thread back to build.
- `rulebook check` refuses a design.md with a missing section.

## Done when
- No Prompt in packages/agents or packages/claude makes a builder wait before it lands, says the builder may not verify, or tells an orchestrator to rerun a builder's whole verification.
- `grep -rwi plan packages docs/architecture` finds only plan mode, history, and other meanings, listed in the thread.
- No live Prompt or rule names docs/plans, `-V<N>`, or /write-plan.
- `rulebook check` passes in every project with a Board channel.
- Each line of the Pipeline that changes traces to Jordan's words, and he approves the Pipeline in #th_cy6je744hvai.

## Revisions
1. The builder verifies, and the orchestrator tests again after. One design.md per piece of work.
2. The whole Pipeline, one version rule, and "Plan" becomes "design" everywhere.
3. The orchestrator validates the proof and spot checks it, and repeats nothing.
4. The builder runs the full suite, /create-loop follows the same order, and the check moves after landing.
5. The four revisions are one file. The Slices section is gone, and bug fixes skip the Proposal.
6. Wrong: it made the builder wait for the check before landing.
7. Starts from the nine steps he approved on 12-20 and changes only what his words change. The builder lands without waiting, shaping notes stay out of the file, and API changes get their section.
