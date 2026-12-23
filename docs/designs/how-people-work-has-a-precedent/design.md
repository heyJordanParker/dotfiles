# How people and agents work together has a Precedent

## Problem
An agent that designs how a person works with it copies nothing (#th_yiysjunlsczt). copium designed the brief for its copywriter as fields to fill in, and the review of drafts as marks sorted into two kinds. It named no Precedent for either until Jordan asked. People have briefed copywriters and corrected their drafts for decades. How often this happens in other projects is unknown.

> ALL of our processes are precedented & how we work with the copywriter agent is ALSO system precedented by the human way of doing so
>
> I need to have a sensible brief, not a fill-the-blanks bullshit
> <cite>Jordan, 12-23, #th_renhq2b7ivcq-4b0v</cite>

Two causes:
- copium never opened /precedent. Since 12-22 it opened /round and /verify, and none of the Pipeline's design Skills, because its agent file gave it a flow of its own. copium removed that flow in #th_hyrtfb6fhqxo.
- What every agent loads names only software. The user-global CLAUDE.md says "Before you design, add, or reshape a system" and "Copy one modern industry system". An agent that decides what a brief looks like does not see itself in that line. An agent that does open /precedent finds a third test for "modern, established software", which no Process passes. Our design review copies Google's and the Board's walk copies the Kanban Method, and both fail it.

## packages/claude
### Capabilities
none
### Precedent
none, because the Principle stays the same
### API changes
```diff title="packages/claude/CLAUDE.md"
- Before you design, add, or reshape a system. Copy one modern industry system whole. Never mix several systems.
+ Before you design, add, or reshape a system, or how people and agents work together. Copy one modern system whole, from its industry or its profession. Never mix several systems.
```
### Depends on
/precedent

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can work with an agent the way they work with a professional who does that job.
```
### Precedent
none, because the Skill's own Process stays as it is
### API changes
```diff title="skills/precedent/SKILL.md"
- - A Precedent covers a system, such as a job queue, an auth flow, a plugin API, or a CLI. It never covers ...
+ - A Precedent covers a system, such as a job queue, an auth flow, a plugin API, or how a homeowner works with an architect. It never covers ...
- 3. It is modern, established software that solves the Problem the way current software does.
+ 3. It is modern and established. Software solves the Problem the way current software does. A Process, run by people or agents, is how its profession does that work today.
```
```diff title="skills/principle-one-system-precedent/SKILL.md"
- ... taken whole with minimal adjustment.
+ ... taken whole with minimal adjustment. A Process copies how its profession does that work.
```
### Depends on
nothing new

## Overlaps
Jarvis's design review asks the same since #th_wzgo2tfs2efv, at review. This asks it before the design.

## UX changes
none

## Architecture
1. One Principle holds for software and for a Process.
2. Every Precedent picked before still passes the three tests, and Google's design review and the Kanban Method pass now too.
3. One fact changes: what counts as established.
4. Today's text leaves out half of the systems agents design. This adds them.
5. No call changes.

Working with a copywriter is one system, from the brief to the approved draft, so it has one Precedent.

### Rejected
- A creative brief as the example, as revision 1 had it. A brief is one document inside that work, and an agency's is often the form Jordan refused.

## Verification
Jordan reads each Proposal on how he works with an agent, so the next one shows whether the text holds. /remember rules out running a Prompt in made-up situations.

`rulebook check` finds no error in the four files, and none that is new in each project with a Board channel.

## Done when
- /precedent, its Principle, and CLAUDE.md on `master` hold the change.
- copium's next design of the brief names its one Precedent.

## Revisions
1. The first design.
2. The line every agent loads changes too, because copium never opened the Skill. The third test covers a Process that agents run among themselves, and the example is the whole work with a copywriter.
