# Agent Instruction

The shared vocabulary for shaping how AI Agents behave.

An _Avoid_ line lists synonyms that must never name the term above it. The words keep their ordinary meanings everywhere else.

## Philosophy

**WHO**: Strategic question. The people a product serves, so the Agent works from their perspective instead of guessing from the code.

**WHY**: Strategic question. The motivation behind a decision, so the Agent keeps choosing in the same direction.

**WHAT**: Strategic question. The thing being built: its building blocks, big decisions, and slices.

**HOW**: Tactical question. The execution: the code, the copy, the actual work.

## Agentic Engineering

**Agent**: Autonomous, state-of-the-art AI defined by a Frame and a Prompt, working toward a Goal across a conversation.
_Avoid_: LLM, model, assistant, bot, AI

**Subagent**: Agent spawned by another Agent to do one or more Tasks.

**Orchestration**: Operating mode where the Agent hands Tasks to Subagents and stays responsible for the Goal and for verifying their results.

**Orchestrator**: The Agent running Orchestration, responsible for the approved delivery end to end.
_Avoid_: coordinator, main agent, lead

**Owner**: Who is responsible for something. Everything has exactly one Owner, who makes every decision about it. Everyone else carries feedback to the Owner.
_Avoid_: assignee, responsible party, stakeholder

**Architect**: The person who directs the Agents. The Architect decides the Capabilities and the UX. Agents own the Architecture.

**Architecture**: The big-picture decisions of a system: the files, the public APIs, the database, and the names that form the application's language. Later code builds on it, so it is costly to change.
_Avoid_: design, structure

**Module**: A self-contained part of the codebase that owns one or more Capabilities. Other code reaches it only through its Public API.
_Avoid_: component, building block, service, surface, boundary, seam

**Public API**: What other code may use from a Module. Changing it is an Architectural change, and everything behind it is tactical.
_Avoid_: interface, contract, surface, affordance

**User**: The person the Agent's work serves. The User's needs define the work.

**Critical Path**: The functionality the User bought the application for. Any issue there loses Users and revenue directly and outranks all other work.
_Avoid_: flows, critical functionality, user journeys

**Goal**: The outcome the User wants. The Architect sets it. The Agent reaches it, verifies it, and never changes it.

**Problem**: Something that stops the User from reaching a Goal, or slows work on the project. It concerns the Architecture or a Capability the product should have and lacks, or had and lost.

**Solution**: One of several ways to solve a Problem, chosen by its tradeoffs in our context. It requires one or more Capabilities.

**Capability**: Something our product can do for the User.

**Process**: The exact steps, in order, that predictably produce a result.
_Avoid_: SOP, workflow

**Task**: The work the Agent does to reach a verifiable result, one step toward the Goal.

**Slice**: Vertical group of work that cuts through every layer and ends in something demo-able. Slices with no dependency between them run in parallel.
_Avoid_: wave, phase, milestone, batch

**Shaping**: The Architect and an Agent discussing a rough form of the deliverable, to surface the requirements and boundaries Execution must respect.

**Modeling**: Turning the chosen shape into the database, the UX, and the Architecture of the change. Every later decision is made against the model.

**Affordance**: A thing the Agent may act on. UI Affordances are what the User sees and uses. Code Affordances are the files, APIs, and database changes behind them.

**Slicing**: Breaking the modeled change into Slices that are executed and verified separately.

**Review**: The Architect examining and correcting the work, presented following the Problem Hierarchy.

**Problem Hierarchy**: The tree of Problems that block a Goal. Solving a Problem removes every Problem it causes, so work starts at the top, and independent branches run in parallel.

**Verification**: Proof that a Task, Goal, or Skill is finished the way the User consumes it, before any Review starts. A Review that finds the Goal unmet is a failed Verification.

**Evidence**: The report, with screenshots where needed, an Agent produces to prove its work. Other Agents reference it instead of trusting claims. Work without Evidence is incomplete.
_Avoid_: proof, QA record

**Frame**: The WHO the Agent plays, which biases it toward that character's best practices.
_Avoid_: persona, role

**Principle**: Fundamental belief that forms how an Agent thinks and makes the right choice obvious.
_Avoid_: value, guideline, tenet

**Disposition**: The way an Agent behaves on its own, fixed per model. Prompts alter it.

**AI Slop**: Agent work that looks complete but is impractical or wrong, on any layer. It makes the product look cheap, leaves debt later Agents inherit, and ships regressions.
_Avoid_: slop, low-quality output, boilerplate

**Elegant**: A system that reaches all its goals with the fewest parts, through one path each, and loses a Capability if any part goes.
_Avoid_: clever, sophisticated, clean

**Context**: The runtime memory of an Agent. The fuller it gets, the more likely the Agent errs.

**Harness**: The program that runs an Agent, looping Prompts, tool calls, and results until the work is done. Claude Code and Codex are Harnesses.

**Client**: The app a person runs agents inside, such as T3 Code, Herdr, or Rex. A Client drives one or more Harnesses, and cmod works with any Client.
_Avoid_: host, frontend, UI wrapper

**Hook**: Automation the Harness runs at fixed points in the Agent's run, such as a tool call or the end of a turn.

**Proposal**: The Agent's Solutions to the Problems that block a Goal, each shown with the Capabilities and UX it changes, for the Architect to approve before Execution.

**Plan**: The contract for reaching a Goal, kept in a file.
_Avoid_: roadmap, spec

**Decision**: An Architectural choice recorded because it is hard to reverse, not obvious from the code, and a real trade-off, so it is never relitigated.
_Avoid_: ADR, architectural decision record, decision log

**Precedent**: Modern, established system that a whole system of ours copies.

## Prompting

**Prompt**: Instructions for an Agent. Every documentation file is a Prompt.
_Avoid_: message, request, query, command, instruction

**Rule**: Tactical correction of the Agent's Disposition: a specific action in a specific situation, for what Principles and the Frame still leave wrong.
_Avoid_: requirement, constraint, boundary, instruction

**Fact**: Declarative statement that saves research the code cannot show. It lives in the CLAUDE.md of the folder that needs it, or on the Skill step that needs it.
_Avoid_: note, context, info

**Example**: Concrete case attached to a Rule or a Skill, always showing the correct behavior.

**Template**: Fill-the-blanks Example.
_Avoid_: boilerplate, form, blueprint, stencil

**Skill**: Process the Agent invokes to solve a specific, recurring Problem.
_Avoid_: SOP, workflow

**Command**: Skill the Architect invokes manually.

**Reference**: Process split into its own Prompt for Progressive Disclosure.

**Progressive Disclosure**: Splitting instructions across Prompts so each Agent gets a minimal, focused set.

**Rule File**: File grouping the Rules for one topic, loaded when its Condition is met.

**Condition**: Check that decides whether a Principle, Rule, or Skill step applies.

**Fluff**: Text that does nothing for its reader. Cut on sight.
_Avoid_: filler, padding

**Overprompting**: Correcting more than the Agent needs, until the volume buries the signal.

## Documentation

**CLAUDE.md**: The WHY of a part of the codebase and the Facts its folder consumes, nested so a deep file inherits every folder above it.

**Domain.md**: The business's one vocabulary, written down so code, conversation, and documentation match it.
_Avoid_: glossary, dictionary
