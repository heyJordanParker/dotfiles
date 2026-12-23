---
name: prompt-audit
description: Audit our Prompts for dated wording and breaks of our /cc rules. Use when a Prompt is new or redesigned, and when asked to audit Prompts.
---

# Prompt Audit

- Scope: the paths given, else `packages/agents` and `packages/claude`.

## 1. Run /claude-api prompt-audit on the scope

## 2. Check the same scope against /cc steps 3-6

Find each wrong file type, wrong block shape, word outside Domain.md, restated Process or Principle, and line a rulebook rule could check.

## 3. Name what holds the meaning of each line a finding removes

Each line holds an earlier correction, and `git log -L` shows which. Another line, a check, or the code holds its meaning, or the finding is a rewrite and never a removal.

## 4. Report every finding in the claude-api report shape, then the diff
