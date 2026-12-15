---
name: critical-path
description: Measure the blast radius of a risky change, and wait for the Architect before actions outside the repository. Use before editing a file that 20 or more files import, and before any push, pull-request operation, deploy, production or shared-infrastructure change, or third-party upload.
---

# Critical Path

## 1. Measure the blast radius

Search for every caller and importer of what you are changing. Read the nearest CLAUDE.md for what it protects.

## 2. Leave every action outside the repository for the Architect's go-ahead

### Wait for the Architect before a push, a pull request, a deploy, a production or shared-infrastructure change, or a third-party upload

### Never bypass safety checks
Never: `--no-verify` or `--no-gpg-sign` to get past a guard.

### Find the root cause of an obstacle instead of deleting it
Unfamiliar files, branches, and locks are another Agent's work in progress until you trace them.

## 3. Prove the dependent Capability held with /prove
