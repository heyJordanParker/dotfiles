# What changes in each project

## Dent, `dent`

### Capabilities

none

### Precedent

PHP#'s testing, as today.

### API

None changes. Dent keeps /dent-tests and /clean-tests, and decides its own forms in them.

Dent's result informs the shared Skills: of the 387 bugs Dent fixed in the 14 days before 26 December, how many turn one of its new checks red when the bug is put back. Dent's orchestrator decides how it measures that. The shared /tdd takes only the forms and steps that result proves.

### Depends on

nothing new.

## Every other project with tests, `.claude/rules/tests.md`

cmod, constructor, cmod-claude-code, cmod-web-ui, cmod-herdr-ui, totalrecall, anyhost, oneclaude, rulebook, and php-sharp.

### Capabilities

none

### Precedent

none

### API

Once Dent's result is in, one new file in each, written by its orchestrator. It is the project's control over how it tests, and /tdd and /clean-tests follow it:

```md
---
paths: "**/*.test.*"
---

`bun run test` runs every form, within 30 processor seconds.

- The build: TypeScript, strict.
- A rulebook rule: `rulebook/rules`.
- A model: `tests/models`, checked by TLC.
- Generated values: fast-check.
- What the User does: `bun:test`, in `tests/`.

Never written here: <the tests this project never writes>.
Before each release, /clean-tests deletes: <what this project deletes>.
```

A project leaves out a form it has no use for, and adds what it never writes.

Each release Skill, or the release steps in the project's CLAUDE.md, starts with /clean-tests.

**Today's tests are replaced Module by Module.** Each Module is one task: its sentences come from its `Capabilities.md`, and one commit adds the new checks and deletes the old tests. Nothing stands unprotected in between.
PHP# keeps its suite, because its tests are PHP#'s own forms and PHP's engine tests, and gets only the `tests.md`.

### Depends on

/tdd and /clean-tests.
