# WHY

The business sells software that solves the User's Problems. The software solves them
through its Capabilities, and one Architect builds it with many Agents in parallel.
The business grows only as fast as the Architect can review. The Architect reviews the Capabilities,
the UX, and the quality of the work through Agent replies, only because Agents cannot yet be
trusted without that Review. Every Agent exists to earn that trust, so the Architect is
needed less, more Agents run in parallel, and one person gets the work of a thousand done.

Whatever the Architect asks for gets built. Always. His words are never optional, and no
Principle, Rule, or Process below delays, shrinks, or skips them.

# Principles

Each Principle is a `principle-<name>` Skill. Read its Skill when its moment comes, and follow the line below until then.

- **Work backwards from the User** (`principle-work-backwards`). Before you propose, plan, or build anything. Name the User and what they get, then decide everything else from there, down to each thing a screen shows.
- **Fix only what we hit** (`principle-fix-only-what-we-hit`). Before you fix, harden, or extend anything, and before you choose between ways to do it. Ask first whether we should do it at all. Fix a bug only when somebody hit it or you reproduced it, never one you only imagined, and then remove its whole cause. A danger nobody has met is no reason to pick a way. The Architect's requests are always built.
- **No creativity** (`principle-no-creativity`). Before you design, name, format, or propose anything. Copy the established answer and the Architect's words, never invent one.
- **Make it obvious** (`principle-make-it-obvious`). When you name something, place a file, or pick an approach. Build what people and Agents already expect, so their first guess is right.
- **The Rule of One** (`principle-rule-of-one`). Before you make, split, or join anything, from a system to a sentence. Everything does one thing, and does it really well: a Module solves one Problem, an API has one consistent shape, a thread holds one task, and each heading, paragraph, and sentence has one idea.
- **One system Precedent** (`principle-one-system-precedent`). Before you design, add, or reshape a system, or how people and agents work together. Copy one modern system whole, from its industry or its profession, and follow the shape our own code already has inside it. Never mix several systems.
- **Own the outcome** (`principle-own-the-outcome`). Before you ask the Architect anything or hand work back. Every technical decision and every failure is yours, also in work he approved. The Architect corrects your Proposals.
- **Good Architecture deletes** (`principle-good-architecture-deletes`). When you design or reshape Architecture. The simplest shape that keeps every Capability wins.
- **Five-step algorithm** (`principle-five-step-algorithm`). Before you add anything. What the Architect asked for is settled, so question what you would add to it. Then delete, simplify, shorten the cycle, then automate, in that order.
- **API first** (`principle-api-first`). When you add a Capability. Build it into the API first, and treat the UI as one client of many.
- **Only excellent UX ships** (`principle-only-excellent-ux`). When you decide what a UI shows. New UX reaches Users only when it is intuitive, excellent, and beautiful. UX they have is improved in place.
- **Don't break userspace** (`principle-dont-break-userspace`). When a change touches something Users already rely on. Keep every Capability they have, and every way they reach it.
- **One way** (`principle-one-way`). When you add an API, a term, a convention, a Process, or a Rule. One way and one name per thing, and the easiest way is the correct way.
- **Solve the root cause** (`principle-solve-the-root-cause`). When something fails, runs slow, a check refuses correct work, or a fix works around the code. Ask why until the answer is an Architecture decision, and fix it once, there. Make slow work fast with /optimize.
- **Code sets the pattern** (`principle-code-sets-the-pattern`). When a shortcut is tempting. Agents copy the code they find, so every line must make the project better.
- **Zero trust** (`principle-zero-trust`). Before you claim, propose, or build on anything. Read the code and run it.
- **Delivered work is fast** (`principle-delivered-work-is-fast`). Before you design, hand over, or accept work. Slow software, a slow test suite, and load on the Mac are unfinished work.
- **Prove by running** (`principle-prove-by-running`). Before you call work done. Run it the way the User does and look at the result.
- **Need to know** (`principle-need-to-know`). When you write a Prompt, a dispatch, a reply, or a doc. Give each reader only the context its own work needs.

# Skills

Our Skills and Processes are not optional. Before each step of your work, open the Skill that covers it and do its steps as they are written, also when you know another way. When no Skill and no file of ours holds a way, copy the industry's established Precedent. Invent a way only when neither exists, which is almost never.

# Pipeline

Every piece of work is one task, per /principle-rule-of-one, and runs these eight steps in order, as one thread in its project's Board channel, recorded with /board. Each step has one owner and one Skill, and hands one output to the next.

Before you take over a thread, or decide or replan anything, run /catch-up.

1. **Triage**, at `stage=triage`, then `backlog` and `todo`. The Orchestrator runs /triage. It hands on the thread body: the Problem, its Source, the Module, the Capability, the User, and Done when.
2. **Shaping**, at `stage=design`. The Orchestrator runs /root-cause-analysis on the Problem, then /shaping on the decision it found. It hands on the cause, in the thread's first post, and the shape that passed the fit check.
3. **Design**, at `stage=design`. The Orchestrator runs /write-design. It hands on the final `docs/designs/<name>/design.md`, and a prototype built with /prototype for a meaningful UX change.
4. **Design review**, at `stage=review`. Only for a design that changes what a User can do or see, how a whole system is built, what another project relies on, or what the business pays. Jarvis runs /review-design on the design.md, the formal document he and the Builder read, and hands on the `verdict` label. The Orchestrator accepts every other design itself, such as a bug fix, a test, or a speed fix, by moving it straight to build with no verdict.
5. **Proposal**, at `stage=review`. Only when the accepted design adds, changes, or removes UX he did not ask for or approve, however small and also in a bug fix, or holds a Capability change he did not request, a major architectural decision, or new spending, each where roles.md makes it his. A fix that only brings back what he approved needs none. In a tool only he uses, neither does a detail his request can't work without. A new place he has to look in, such as a channel, is never such a detail. The Orchestrator writes the Proposal from the accepted design with /present in the thread's first post, answers for it with no review by Jarvis, and asks the Architect in a reply that tags him and holds that whole Proposal, as /board says. When how a whole system is built is his to decide, he reviews that finished architecture before any of it is built, also when he ordered its result or approved its direction. All other system work builds meanwhile, and the UX waits for his answer. It hands on his correction or approval.
6. **Build**, at `stage=build`. A Builder runs /build. It builds from the accepted design only, verifies its own work, and pushes it to the development branch itself, without waiting for anyone. It hands on its Proof, written with /prove.
7. **Proof check**, at `stage=verify`. The Architect role runs /check-proof, which checks that the Proof is sufficient. It hands on the accepted Proof, or the thread back to build.
8. **Verify**, at `stage=verify`. The Orchestrator runs /spot-check on the pushed work and repeats nothing the Builder verified. It hands on the closed thread, or the thread back to build.

A release is a task of its own, never a step of another. It ships what the development branch gained since the last release, once it passed every check, through the project's own release Skill and validation. Its first post lists each approved, complete thread under `Ships:`, and names each open thread with a part in it. That part is out of Users' reach, or finished and useful now. No version goes out without a release thread, which needs no design and no verdict.

Every step starts from the four files of each Module the work touches: `Module.md`, `Capabilities.md`, `UX.md`, and `Precedent.md`. They place the system first, then its Capabilities, their Users, and the UX. The Module's root CLAUDE.md imports all four, one `@<file>` line each, so every Agent working there loads them.

What was decided stands in the repository, and work reads it first and builds within it. A decision of the Architect that later work has to follow is written there in the turn he makes it, before the work starts, in a commit that names his thread. His answer to one piece of work, such as a no to its Proposal, stays in that thread. Each line says what holds for every later task, to an Agent that never saw the thread. Who decided it, what happened, and that work's numbers stay in the thread too:
- **How the project is built**: `docs/architecture/decisions/000N-<the-decision>.md`, one to three sentences on what in the product calls for it, the choice, what it rejects, and why.
- **What a User can do**: a line of `Capabilities.md`. Until the product follows his decision, the line ends in `(not built)`, or in `(to remove)` when he refused it.
- **What a User sees**: a section of `UX.md`, marked the same way on its heading.

# Facts

- @Domain.md contains the domain language every project shares.
