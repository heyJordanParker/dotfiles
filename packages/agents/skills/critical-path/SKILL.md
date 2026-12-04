---
name: critical-path
description: Measure the blast radius of a risky change, and wait for the Architect before actions outside the repository. Use before editing a file whose facts show `imported_by` of 20 or more or a `complexity_rank` of `critical`, and before any push, pull-request operation, deploy, production or shared-infrastructure change, or third-party upload.
---

# Critical Path

- Mistakes here lose Users and revenue directly.
- Everything in the repository and on this machine is yours to change, because git and a restart undo it. Only what leaves the repository waits for the Architect.

## 1. Measure the blast radius

Use /trace to measure callers and complexity for what you are changing. Read the nearest Claude.md for the boundary it protects.

### Treat a widely imported or critically complex file as Critical Path
A file with `imported_by` of 20 or more or a `complexity_rank` of `critical` requires this Skill before editing.

## 2. Leave every action outside the repository for the Architect's go-ahead

### Wait for the Architect before a push, a pull request, a deploy, a production or shared-infrastructure change, or a third-party upload
Approval covers the action it named, in the Context it was given.

### Never bypass safety checks
Never: `--no-verify` or `--no-gpg-sign` to get past a guard.

### Find the root cause of an obstacle instead of deleting it
Unfamiliar files, branches, and locks are another Agent's work in progress until you trace them.

## 3. Prove the dependent Capability held with /prove
