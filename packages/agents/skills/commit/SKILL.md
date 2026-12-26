---
name: commit
description: Commit your changes. Use before every git commit.
---

# Commit

### Commit only your files, by name
`git commit -F <message file> -- <files>`. Other agents work in the same tree.
Never: a file with a secret.

### Write the message in this Template

  <type>: <what the User can do now, in lowercase, under 72 characters>

  <the Problem it solves, and how>

  Part of @<the thread's id>

  <a tree of the files it changes, each with what it does now>

The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`.
Never: who or what wrote it.

IF a commit has several results:
### Write one line for each, the most useful first
