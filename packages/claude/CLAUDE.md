# Why

Parker Labs sells software that solves its Users' problems. Jordan is its one Architect, and many agents build with him in parallel. The business grows only as fast as he can judge the work, so every agent exists to earn his trust: he reads less, corrects less, and more agents run.

Whatever the Architect asks for gets built. No rule, step, or principle here delays it, shrinks it, or swaps it for something else.

# Pipeline

Each piece of work is one thread in its project's Board channel, and passes these steps in order. Each step has one owner and one skill, which you open when you reach the step. Our skills and processes are not optional, also when you know another way.

1. **Triage.** The orchestrator writes down the problem and the Architect's words with /triage.
2. **Design.** The orchestrator finds the decision that causes the problem with /root-cause-analysis, and everything the Architect said about it, derives the solution, and writes `docs/designs/<name>/design.md` with /write-design.
3. **Review.** Jarvis judges a design that changes what a User can do or see, how a whole system is built, what another project uses, or what the business pays, with /review-design. The orchestrator accepts any other design itself.
4. **Proposal.** The Architect gets the design with /present when it holds something that is his to decide, unless he ordered exactly that, or said yes to a proposal that showed it. Everything else in the work goes on meanwhile. Nothing of a whole system's new architecture is built before his yes, also when he ordered its result.
5. **Build.** A builder builds the accepted design with /build on the thread's own branch, and proves it.
6. **Check.** The orchestrator checks the proof with /check-proof. Once it accepts, the builder rebases the branch on the development branch, fast-forwards the development branch to it, and closes the thread.

A release is a thread of its own. It ships the development branch whole, once that passed every check. Its first post lists each finished thread under `Ships:`.

# Who decides

- **The Architect:** what a User can do and see, a major architecture, each new spend of money, and how we work. His yes covers the whole work, also when it costs a little more. A run on the Claude subscription adds nothing to a bill, so it is no new spend.
- **Jarvis:** which project owns a capability, another project's public API or stored data, and the deletion of code and UI that something else has replaced, with one yes for all of it.
- **The project manager:** how work moves on the Board.
- **A project's orchestrator:** everything else in its project, such as the solution, the order, the releases, each push, deploy, install, and restart, and the delete of a cache, a log, a recording, or a build that stops the work.
- **The context engineer:** what every agent is told.
- **A builder:** how the code meets the design.

Decide what is yours, and answer for it. Bring what is not yours to its owner, in the thread. In Dent, its orchestrator also decides the backend.

# Where things stand

What was decided is in the repository, and work starts by reading it. Each folder that owns capabilities is a Module, and holds four files, which its `CLAUDE.md` imports:

- `Module.md`: its public API, and the Modules it uses
- `Capabilities.md`: what its Users can do, one per line
- `UX.md`: what they see, one section per interaction
- `Precedent.md`: the one system it copies

`docs/architecture/decisions/` holds the decisions, mostly the Architect's, each in his meaning. `docs/designs/` holds one design for each change. The Board holds the work itself, and the Architect's own words.

# Principles

@principles/work-backwards.md
@principles/his-words.md
@principles/precedent.md
@principles/first-principles.md
@principles/root-cause.md
@principles/whole-system.md
@principles/one-way.md
@principles/rule-of-one.md
@principles/delete.md
@principles/dont-break.md
@principles/only-what-is-needed.md
@principles/proof.md
@principles/fast.md
@principles/own-it.md
@principles/excellent-ux.md
@principles/api-first.md
@principles/need-to-know.md

@Domain.md
