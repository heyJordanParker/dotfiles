# An orchestrator's session is titled with its project's name

## Problem
Jordan finds each project's session by its title, and /create-orchestrator titles it `<project>-orchestrator`. It happens each time an agent starts or resumes a project's orchestrator with the Skill, until the Skill changes. Three running sessions carried that title on 2026-12-22: cmod-claude-code, cmod-web-ui, and cmod-herdr-ui. The project manager renamed them by hand, and the next use of the Skill brings the title back.

The Orchestrator role causes the same mistake. It says an orchestrator is "named `<project>-orchestrator`", without saying that this is the agent's name and not the session's.

Source: #th_bgh5c7hgc62g, from Jordan in #th_qksvod43sxot-36ck:
> our orchestrators shouldn't be NAMED XYZ-ORCHESTRATOR; they should follow MY precedent which is just the project name & no suffix; their AGENTS are called XYZ-ORCHESTRATOR (the agent "preset" name) not the actual running agent

## packages/agents
### Capabilities
none
### Precedent
Claude Code: `--agent` picks the agent preset, and `--name` names the running session. The two are separate names. Deviation: none.
### API changes
/create-orchestrator, both commands in step 4:
```diff
- --title <project>-orchestrator --agent-type <project>-orchestrator
+ --title <project> --agent-type <project>-orchestrator
```
`roles/orchestrator.md`, first line:
```diff
- You are your project's orchestrator, named `<project>-orchestrator` after its repository folder and its Board channel.
+ You are your project's orchestrator. Your session is titled `<project>`, after its repository folder and its Board channel, and your agent is `<project>-orchestrator`.
```
### Depends on
none

## Overlaps
none

## UX changes
none in the product. Each orchestrator's session shows its project's name in the session list.

## Architecture
Two Prompts and one test case change. No rule is added, because the two Prompts are the only source of the wrong title.

## Verification
- `rulebook check` on both Prompts reports 0 errors.
- `packages/rulebook/tests/board-work-dispatches.sh` runs its start-prompt case with `--title dotfiles`, and the case still prints `passed`.
- `cmod sessions list --running` shows no session titled `<project>-orchestrator`.

## Done when
- `grep -rnE -e '--title [^ ]*-orchestrator' packages` in dotfiles finds nothing. It finds three lines today.
- The start-prompt case of `board-work-dispatches.sh` prints `passed`.
