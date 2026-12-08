---
name: references
description: Read another project's source code, ours or a third party's, from a local copy. Use when the Task needs how a library, framework, tool, or another of our projects works.
---

# References

References live in: !`echo "${REFERENCES_FOLDER:-$HOME/Developer/references}"`

Read the code from the local copy, never from a third-party API or the web.

1. When the project is one of ours, read its worktree on `production`, `master`, or `main`, preferring one with no uncommitted work.
2. Otherwise, read it from the references folder. A copy there may hold accidental changes, so delete it and clone the project again with `git clone --depth 1`.
