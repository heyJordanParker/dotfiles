# Every builder runs on Sonnet 5.5

## Request

Jordan, 2026-12-28, asked by the project manager whether "we move builders to sonnet 5.5 & use it as the default":

> sonnet 5.5 it is; bugs are too dependent on the original design to care that much for

- "sonnet 5.5" is the model `claude-sonnet-5-5`. Our settings already hold an effort entry for it.
- "builders" are the agents with the `builder` role: the shared `engineer`, and the project builders `php-sharp-builder` and `infinity-builder`. Each names the model `sonnet`.
- "the default" is the model the name `sonnet` stands for. Claude Code reads it from `ANTHROPIC_DEFAULT_SONNET_MODEL`, which this design sets.

## Related requests

Jordan, 2026-12-27: "move EVERYTHING to Opus 5.5", "F*CK 5.6", and "ALL f*cking builders should be on sonnet". The commit `chore: every opus agent runs on opus 5.5, and builders on sonnet` did that, and left `sonnet` to stand for Sonnet 5.6.

## Problem

Jordan pays for every builder's tokens. Every builder runs on Sonnet 5.6, which costs 20 to 40% more per task than Sonnet 5.5, and the project manager's count of send-backs shows no quality gap worth that: 2 bugs in 59 Sonnet 5.5 tasks, 2 in 246 Sonnet 5.6 tasks. Every builder started today costs that much more.

## Why

Jordan gets the same builds for 20 to 40% less.

## Goal

None.

## Current state

A builder starts with `model: sonnet`, and Claude Code runs it on `claude-sonnet-5-6`, because the shared settings set `ANTHROPIC_DEFAULT_SONNET_MODEL` to `claude-sonnet-5-6`.

## Root cause

Every builder runs on Sonnet 5.6 because the one place that says what `sonnet` means, `ANTHROPIC_DEFAULT_SONNET_MODEL` in `packages/claude/settings.json`, names `claude-sonnet-5-6`. Each builder's agent file names only `sonnet`, so that line decides the model of all of them.

## Solution

`ANTHROPIC_DEFAULT_SONNET_MODEL` names `claude-sonnet-5-5`. Every agent that asks for `sonnet` runs on Sonnet 5.5 from its next start. These are all of them, from a search of dotfiles and every project's `.agents` and `.claude` folders:

- Builders: `engineer` (`packages/agents/agents/engineer.md`), `php-sharp-builder`, `infinity-builder`, and Dent's builders, which its orchestrator starts with `--agent-type engineer --model sonnet`.
- `explorer` (`packages/agents/agents/explorer.md`): read-only code search, used as a Subagent.
- `tester` (`packages/agents/agents/tester.md`): proves features by running them.
- `researcher` of the copywriter profile (`packages/claude/profiles/copywriter/agents/researcher.md`).
- The rulebook rule `require-true-facts` (`packages/rulebook/rules/require-true-facts.md`), which runs by hand.

No Skill, Subagent call, or Workflow names `sonnet` or a Sonnet version. The cmod, constructor, and infinity orchestrator files say their builders are Sonnet sessions, which stays true.

None of these relied on 5.6: no file names `claude-sonnet-5-6`, and `packages/agents/skills/cc/references/writing-agents.md` tells every agent file to name the category, never a version.

## Ways

| Wants and Capabilities | CURRENT | A: the default names 5.5 | B: each builder file names 5.5 |
|---|---|---|---|
| "sonnet 5.5 it is" for builders | no | yes | yes |
| Sonnet 5.5 as "the default" | no | yes | no |
| One place says which Sonnet we run | yes | yes | no |
| A builder agent keeps its role and tools | yes | yes | yes |

B leaves `sonnet` meaning 5.6 for every other agent and puts the model in three files of three projects. A is picked.

## User's perspective

Jordan's builders cost less per task. Nothing he typed or made changes, and his own session keeps the model he picked.

## UX

None. No screen changes.

## Architecture

Before: the agents and the rule listed under Solution name `sonnet`, and `settings.json` maps `sonnet` to `claude-sonnet-5-6`. After: the same files, and `settings.json` maps `sonnet` to `claude-sonnet-5-5`. `tools-autoupdate` brings the line to every computer. A running builder keeps its model until its orchestrator restarts it, so each orchestrator restarts its builders, as the project manager's request says. No check, file, or Decision is added.

### Breadboard

None.

## claude, `packages/claude`

### Capabilities

None. The package has no Capabilities.md.

### Precedent

Claude Code's own model aliases, configured through `ANTHROPIC_DEFAULT_SONNET_MODEL`.

### API

None.

### Depends on

None.

## Related work

Decisions: none.
Designs: none.
Other projects: each project's orchestrator restarts its running builders.

## Overlaps

None.

## Verification

`grep ANTHROPIC_DEFAULT_SONNET_MODEL ~/.claude/settings.json` prints `claude-sonnet-5-5` on each computer, and a builder started after it reports `claude-sonnet-5-5` in `cmod sessions read usage <session>`.

## Done when

- `git show origin/master:packages/claude/settings.json | grep SONNET` prints `claude-sonnet-5-5`.
- A new `engineer` session runs on `claude-sonnet-5-5`.

## Revisions

- 2: Solution lists every agent that asks for `sonnet`. Refused in 1: it named only the builders.
- 1: first revision.
