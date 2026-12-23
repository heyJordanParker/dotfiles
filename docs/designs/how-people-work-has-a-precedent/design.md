# How a person works with an agent has a Precedent

## Problem
/precedent accepts only software, so an agent that decides how a person works with it finds no Precedent (#th_yiysjunlsczt). copium designed the brief for its copywriter as fields to fill in, and the review of drafts as marks sorted into two kinds. It named no Precedent for either. People have briefed copywriters and corrected their drafts for decades. How often this happens in other projects is unknown.

> ALL of our processes are precedented & how we work with the copywriter agent is ALSO system precedented by the human way of doing so
> <cite>Jordan, 12-23, #th_renhq2b7ivcq-4b0v</cite>

Two lines cause it:
- /precedent lists what a Precedent covers, "a job queue, an auth flow, a plugin API, or a CLI".
- Its third test asks for "modern, established software".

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
+ - A Precedent covers a system, such as a job queue, an auth flow, a plugin API, or how a client briefs a copywriter. It never covers ...
```
```diff title="skills/precedent/SKILL.md"
- 3. It is modern, established software that solves the Problem the way current software does.
+ 3. It is modern and established. For software, it solves the Problem the way current software does. For how a person works with an agent, it is how people do that work with each other.
```
The examples under the tests gain one:
```diff title="skills/precedent/SKILL.md"
- ... VS Code's extension API for plugins.
+ ... VS Code's extension API for plugins, an agency's creative brief for briefing a writer.
```
### Depends on
nothing new

## Overlaps
None. /present already copies Completed Staff Work, and /goal and /board copy how teams work in Linear, so this writes down what those do.

## UX changes
none

## Architecture
1. The Skill keeps one Process for both kinds of system.
2. Every Precedent picked before still passes the three tests.
3. One fact changes: what counts as established.
4. Today's text leaves out half of the systems agents design. This adds them.
5. No call changes.

Software still copies modern software, and one system still has one Precedent.

### Rejected
- A second Skill for how people work. It would be the same steps with another list of examples.

## Verification
A fresh session gets copium's real task, how Jordan briefs the copywriter and corrects its drafts, and runs /precedent. Three runs with today's text and three with the new one. It passes when all three new runs end at how a client briefs a copywriter and an editor marks a draft.

`rulebook check packages/agents/skills/precedent/SKILL.md` finds no error.

## Done when
- The three new runs pass, before the push.
- /precedent on `master` holds the change.

## Revisions
1. The first design.
