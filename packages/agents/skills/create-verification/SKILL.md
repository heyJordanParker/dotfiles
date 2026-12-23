---
name: create-verification
description: Write a repository its own verification Skill at `.claude/skills/verify/`, which launches the app, drives it the way a User does, captures Evidence, and times every check against its budget, or bring an existing one back in line with the code. Use when a repository has no `.claude/skills/verify/`, when its verify Skill no longer matches the app, or when its tests or checks run slow.
---

# Create verification

- The generated Skill lives at `.claude/skills/verify/` in the target repository. In a monorepo it lives in the package the work touches.
- A project Skill named `verify` replaces Claude Code's bundled `/verify`, which only the User can invoke, so every Prompt that names `/verify` calls the project one.
- An Agent that has never seen the app reads the generated Skill in the middle of a Task.
- The feature map is `.claude/skills/verify/features/`: a README index and one file per Capability.
- Browsers are driven only through headless agent-browser, or `ardia browse` for sites that need the Architect's logins.
- Past sessions are read only through `cmod sessions search` and `cmod sessions read`.

IF the repository already has `.claude/skills/verify/` or another project Skill with launch, drive, and feature-map sections:
### Maintain it by step 6, and skip steps 1 to 5
Several candidates: maintain the one the code runs most.

## 1. Interview the repository, not the Architect

Answer each question from the code and the repository's docs. Ask the Architect only what the code cannot show.

- Surface: what the User touches, as a web UI, CLI, TUI, desktop app, API, mobile app, or library. Pick the primary one and note the rest.
- Run: the repository's own documented dev command, with its ports, env vars, seed data, and auth.
- Drive: the harness the repository already has (test specs, expect scripts, PTY helpers, curl-able endpoints, a debug port). Otherwise /test-website for web and Electron, /test-app for Mac apps, CLI, and TUI, and HTTP for services.
- Observe: the Evidence the app yields, as screenshots, terminal transcripts, response bodies, logs, exit codes, and database state.
- Isolate: whether two instances run side by side on separate ports, data folders, and profiles.
- Time: the wall-clock seconds of the full test suite, one focused test, each check run before a commit, launch to ready, each walk through the app, and a deploy.

IF the checkout does not build or start:
### Fix it or report it exactly before generating
A Skill written while the app does not start teaches wrong steps. A missing asset the verified path never uses, such as a static folder or a sample config, may be created by the generated Skill, marked as made for verification only, and removed in its cleanup.

IF two instances cannot run side by side:
### Say so in the generated Skill
It refuses to drive a shared instance, because driving it corrupts the Architect's session.

## 2. Write the Skill

Write `.claude/skills/verify/SKILL.md` with `name: verify` and a `description` that names the app, its surface, and when to use it. Without frontmatter the Skill never registers. Leave out `disable-model-invocation`, which stops Agents from calling it. Fill every section from the interview, with no placeholder left:

- Launch: the exact command that starts the app, and the signal that it is ready, such as a log line or a prompt. It reaches a usable state from an empty data folder, migrations and seed data included. Ready means usable: a database health check passes while its init scripts still run. Include teardown. A short-lived CLI or TUI builds once, then starts each drive in its own isolated PTY or tmux session.
- Doctor: one read-only check that the instance is worth driving: process up, right build, port owned by this run, auth valid.
- Drive: the harness commands with this repository's real selectors and commands. Use stable handles such as ARIA labels, data attributes, prompt strings, and route paths, never coordinates or tab order.
- Evidence: what to capture and where to save it. Drive the real User path, never internal setters or test-only endpoints. Capture the action and the resulting state. Check side effects such as files written, rows inserted, and messages sent. Mock only where a production boundary already isolates the external system. Check what a dry run or test mode really skips by watching files, network, and git refs.
- Cleanup: tear down only the instances the run started, by process id, never by process name. Evidence survives cleanup at the location the Skill names.
- Helpers: every script the Skill ships is executable, and the Skill body shows its invocation.
- Timing: every verification command appends `{command, files, seconds, at}` to one log the Skill names, as Vitest's reporter writes its durations. The Skill lists each command's budget beside it. A run whose tests pass stays green however long it took. The log shows its time, and its cause gets a thread.

### Hold the full test suite and the checks by hand under the limits /optimize sets, always
An Agent improves only as fast as its feedback loop, so a command over its budget is a defect. Name the root cause of its time and fix it there: delete a test that proves no Capability, and share a browser, model, or booted app across tests instead of starting one per test.
Never: blaming the machine's load, skipping work to meet a budget, raising a budget to match today's time, or CI on every push for a product with no Users yet.

## 3. Write the first files of the feature map

Write `features/README.md` and one file for each of the top 3 to 5 Capabilities, found from routes, commands, menus, or docs. Copy the shape of [feature-map-example](references/feature-map-example/README.md). Each file says what the Capability is, how the User reaches it, how to drive it, and the end state that proves it, under the H2s `Sub-features`, `How to get to it (user POV)`, `Driving it with <harness>`, and `Gotchas`. Put the Critical Path first.

### Report a journey that fails, never weaken it
When the seed data lacks a precondition, the journey reports a failure and the reason goes in that file's `Gotchas`. A proof that drives one entry point is incomplete when the map lists others.

## 4. Run the generated Skill end to end

Launch, run Doctor, drive one mapped Capability, capture Evidence, and clean up. Then check the Evidence still exists at its named location, and that the timing log holds each command's seconds within its budget. Run the generated cleanup after every failed attempt too, so no process keeps running and no port stays taken.

### Ship only a Skill you ran
A generated Skill that never ran is a draft.

IF you proved it in a stand-in for the real target, such as a container in place of a fresh machine:
### List every setup step the stand-in did that the target will not
Those steps stay unverified until a run on the real target covers them.

## 5. Report with /prove

The Evidence from step 4 goes in the report.

## 6. Maintain an existing verification Skill

Edit only the verification Skill's own folder: its SKILL.md, `features/`, and its scripts. Never edit product code.

1. Index: read `features/README.md` and list its sibling files. Fix missing, extra, duplicate, and dead entries.
2. Source: for each feature file, explain from the source how the Capability works, and record drift with file citations and one live recipe. Never drive the app or edit files in this step.
3. Reconcile: merge the recipes into as few app states as practical. Spot-check cited drift. Search recent commits for User-facing surfaces the map lacks, and name a concrete source path before calling one missing.
4. Live: drive every Capability at least once, even when the source looks clean, with the launch model the Skill's Launch section names.
5. Timing: read the timing log and time each command again. Every command over its budget is a finding with its root cause.
6. Triage: a wrong or missing User description is doc drift, so fix the map. Working behavior the harness cannot drive is a harness gap, so fix the harness and re-drive it live. Broken app behavior is a product gap, so report it to the Architect and keep it out of the map.
7. Report one outcome with /prove: `clean` when every Capability had source and live coverage, every command ran within its budget, and nothing changed, `changed` with the proven corrections, or `blocked` with exactly what blocked it.

### Hold three invariants through the whole live pass
Run Doctor before the first drive, on each fresh session, and after any failed drive. Reset or relaunch a UI that stops answering while Doctor reports it healthy. Evidence survives every cleanup, checked at its location. Stop everything a drive started when the drive ends. On a shared instance, delete only the data the drive created, never the instance.

IF Doctor fails because the Skill drifted from the code:
### Fix the drift and retry once
Restart only what the fix invalidated. A second failure makes the outcome `blocked`.

IF a Capability cannot be reached:
### Mark it unreachable with its prerequisite and the route tried
The prerequisite is the auth, entitlement, OS, or external state it needs. A prerequisite the map omits is drift.
