# Prompt Architecture

The Architect-approved architecture for the prompt system: agents, skills, hooks, commands, rules, and the artifacts Agents produce. `packages/agents/skills/cc/SKILL.md` is the working law that applies this architecture; this file is the architecture itself.

## The allowance per Prompt file

- **`packages/agents/agents/<name>.md`**: description gate, config frontmatter, one Frame, its Principles. No Process. Every Process is a Skill the agent names.
- **`packages/agents/skills/<name>/SKILL.md`**: a description that says what it does and when to use it, one Process as ordered steps, each step its Rules (with Conditions as needed), Examples, and Templates. Steps, tables, catalogs, and Templates stay in SKILL.md. Only a Process becomes a Reference, and a Process another Skill owns stays in that Skill, as "One home per block" says. A `disable-model-invocation` Skill can name others but cannot be named: the Architect fires it, Agents cannot use it.
- **`packages/agents/skills/principle-<name>/SKILL.md`**: one Principle every Agent shares. `user-invocable: false`, a description that opens with "Apply when" and then states the Principle, a paragraph with its WHY, bullets that apply it, and a `Related:` line naming the Principles it leans on. The global CLAUDE.md indexes every one in a line.
- **`packages/agents/skills/<name>/references/<problem>.md`**: one Process that one pointer names. Unreached References are deleted.
- **`packages/agents/commands/<name>.md`**: a Skill's shape; the Architect fires it.
- **`packages/claude/rules/<topic>.md`**: Rules logically grouped by purpose. The `paths:` glob is the file's centralized Condition; any individual Rule may carry its own Condition when it needs one ("IF X:", markdown only, no XML). That is less common, because the glob already scoped the file. A Condition may also name a Skill when the Rules behind it are a whole Process. A rules file may open with the Principles its Rules serve, written to the Agent as "you", before the first Rule.
- **`packages/agents/hooks/<module>.py`**: per-turn and at-action Rules. Deterministic Hook = one Rule, is the Rule; LLM Hook = that event's Rules batched, with a prose fallback. Every Hook fails open, because `scripts/hooks.py` writes no `onFailure`.
- **`packages/rulebook/rules/<rule>`**: one Rule rulebook checks on every write, reply, command, and commit, written with /rulebook:write-rule. A Rule that refuses something checkable, such as a word, a command, or a file's shape, lives here, and its prose is cut.
- **`CLAUDE.md`**: the folder's WHY, the Principles every Agent working under it shares (the global CLAUDE.md indexes them, and each lives in its `principle-<name>` Skill), the Facts that save research in that folder, and the references the WHY rests on: its Decisions (`docs/architecture/decisions/`), a Design.md. The global CLAUDE.md also holds the Pipeline, the order of the Processes every piece of work passes through, because no single Agent runs it. Never Rules, Process, vocabulary, or inline Decisions. A Principle says how to think and holds in every situation, and it may be phrased as an instruction; a Rule names one specific action in one specific situation, and it lives in a rules file, a Hook, or a Skill step.
- **`Domain.md`**: the domain's words, nothing else. The repository root holds the project's, and a Module's root holds the words only it uses.

## Structure shows the Problem Hierarchy

Indentation shows importance: blocks at the same level are equally important, and a block sits under the block it explains. A flat list of thirty items says all thirty are equally important; when they are not, the reader must read every word to find the ones that matter. So write the importance as the structure: a heading holds the subheadings it governs, a list item holds the sub-items that explain it, and a step names another Skill when that Skill owns the work. A flat list is correct exactly when its items are equally important.

## Rules call Skills, and never depend on them

Rules are the main system and Skills are its subsystems. A Rule calls a Skill, such as `Use /show-me` or `Find every option with /discover`, and the Agent goes and runs that Process. A Rule never depends on a Skill: it does not take its wording, its definitions, or any part of its own instruction from one, because a Rule must be obeyable exactly as written by an Agent that never uses the Skill.

Skills depend on Rules freely. A Skill names a Rule, builds on it, and is written to serve it.

## Artifacts outside CLAUDE.md and SKILL.md

1. **Decisions**: `docs/architecture/decisions/000N-<the-decision>.md`: the situation, the choice, and why, in one to three sentences, plus measured scores when an experiment produced them. Its Owner in roles.md writes it in the turn it is decided, every design reads the ones it touches first, and a newer Decision replaces an older one, which is deleted.
2. **Shaping**: `docs/shaping/<feature>/`: frame.md, shaping.md (`shaping: true`), research-<topic>.md. Frontmatter types the artifact, and `sync_shaping.py` fires on the frontmatter. Shaping ends in the design.
3. **Designs**: `docs/designs/<name>/design.md`, Google's design doc for one piece of work, beside its `prototype/`. Git versions the file, and its Revisions section says what each version changed.
4. **Evidence**: `docs/agents/<YYYYMMDD>-<task-slug>/`: one directory per Evidence record, report.md plus screenshots beside it. It is scoped to the Task, not to a design. An Agent producing Evidence off a Proposal or a bare Prompt writes to the same place with the same shape. When a design or Skill step demands Evidence, it names the expected directory.
5. **Session state**: sessions root, `<id>/state.json`, Subagents nested.
6. **Module files**: each Module's root folder holds four small files, and the Module's root CLAUDE.md imports each with `@Module.md`, `@Capabilities.md`, `@UX.md`, and `@Precedent.md`, so they load with the folder. Every step of the Pipeline starts from them. Each has one Skill that writes it and keeps it current. `Module.md` (/module) lists the Module's Public API and the Modules it depends on, one direction only. `Capabilities.md` (/capabilities) lists what the Module lets its Users do, one Capability per line. `UX.md` (/ux) lists each interaction its Users have with it, one section per interaction, grouped by place. `Precedent.md` (/precedent) names the one Precedent the Module copies, with each deviation and the Capability it serves. No file outside a Module records any of the four.
7. **Hierarchical files**: `Domain.md`, `Capabilities.md`, and `UX.md` sit in the repository root and in each Module's root folder, and the CLAUDE.md in the same folder imports each, so a deeper folder inherits every one above it.

## One home per block

A block has exactly one home, which holds it whole. A Process is written once, and any step that needs it says `/skill-name`, so Skills compose. Both Harnesses take the named Skill whole, including its `!` autorun output.

An Agent rarely opens a Skill that the Prompt in front of it only names. So a step that fails without one line of another Skill holds that line itself, beside the name of the Skill that holds the whole. The name is what keeps the two together: whoever changes the line searches for `/skill-name` and changes it at each step that holds it.

| block | home |
|---|---|
| Frame, Principles | agent file, for one Agent's own; a `principle-<name>` Skill indexed in the global CLAUDE.md, for Principles every Agent shares; the top of a rules file, for a Principle its own Rules sit under |
| Rule | rulebook rule (a check that refuses), rules file (grouped by purpose), Hook (per-turn/at-action), or Skill step (part of a Process), with a Condition wherever needed |
| Example, Template | beside its Rule or step |
| Fact | the CLAUDE.md of the folder that needs it, or the Skill step that needs it |
| Condition | the glob for a whole rules file; inline on any Rule; on a Skill step; or a rules-file line naming a Skill |
| Process | Skill / Command / Reference, named by every step that needs it |
| WHY | folder's CLAUDE.md, loading its references |
| Public API and dependencies, Precedent | `Module.md` and `Precedent.md` in the Module's root folder, imported by its root CLAUDE.md |
| The Pipeline: the eight steps every piece of work runs, each step's owner, Skill, output, and label | the global CLAUDE.md, because no single Agent runs the whole Pipeline as one Process |
| Capabilities, domain language, UX | `Capabilities.md`, `Domain.md`, and `UX.md` in the repository root and each Module's root folder, imported by the CLAUDE.md beside each |
| Decision | docs/architecture/decisions/, in the shape the global CLAUDE.md gives |
| Shaping, designs | docs/shaping/<feature>/, docs/designs/<name>/ |
| Evidence | docs/agents/<YYYYMMDD>-<task-slug>/ |
| session state | sessions root <id>/state.json |
