# What changes in each project

## Every project with tests, `.claude/rules/tests.md`

Dent, cmod, constructor, cmod-claude-code, cmod-web-ui, cmod-herdr-ui, totalrecall, anyhost, oneclaude, rulebook, and php-sharp.

### Capabilities

none

### Precedent

none

### API

One new file in each, written by its orchestrator. It is the project's control over how it tests, and /tdd follows it:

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
- Breaks made on purpose: StrykerJS, over the lines a change touched.

Never written here: <the tests this project never writes>.
```

A project leaves out a form it has no use for, and adds what it never writes. Dent keeps /dent-tests and /clean-tests as they are.

### Depends on

/tdd.
