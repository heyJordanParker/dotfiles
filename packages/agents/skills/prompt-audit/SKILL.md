---
name: prompt-audit
description: Audit our Prompts for dated wording and breaks of our /cc rules. Use when a Prompt is new or redesigned, and when asked to audit Prompts.
---

# Prompt Audit

- Scope: the paths given, else `packages/agents` and `packages/claude` in dotfiles.

## 1. Run /claude-api prompt-audit on the scope

## 2. Check the same scope against /cc

Find each wrong file type, wrong block shape, word outside Domain.md, Process or Principle that two Prompts hold whole, step's line that disagrees with the Skill it names, and line a rulebook rule could check. A step that holds one line of the Skill it names is correct.

## 3. Name what holds the meaning of each line a finding removes

Each line holds an earlier correction, and `git log -L` shows which. Another line, a check, or the code holds its meaning, or the finding is a rewrite and never a removal.

## 4. Report every finding in the claude-api report shape, then the diff
