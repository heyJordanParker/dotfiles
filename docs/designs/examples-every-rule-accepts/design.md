# The global commit example passes in every project

## Problem
Dent cannot run its whole-tree `rulebook check` on the Mac. The run fails with two `rulebook/examples` errors on a rule that is not Dent's (#th_uiirizaj3lrn). It still does on #time:2026-12-23T03:25Z.

Cause: `global/commands/block-no-verify` lists `git commit -m "fix: x"` as a valid command. Dent refuses it twice: its commits take their message from a file, and name their paths. rulebook fails a rule whose valid example another loaded rule refuses. A global rule loads in every project, so its examples must hold under the strictest one.

## packages/rulebook
### Capabilities
No line changes. This restores one that exists: an agent can have a commit refused when its message has the wrong shape or credits Claude, in Dent too.
### Precedent
GitHub's `CODEOWNERS`, as the rest of these checks. Deviation: none new.
### API changes
```diff title="rules/commands/block-no-verify.yml"
  valid:
-   - 'git commit -m "fix: x"'
+   - 'git commit -F msg.txt -- src/a.ts'
```
The new example still shows that another short flag of `git commit` is not `-n`. What the rule refuses stays the same.
### Depends on
nothing new

## Overlaps
None. Of the 64 global rule files checked from Dent's folder, this is the only one with the error.

## UX changes
none

## Architecture
1. A global rule's valid example is a command every project accepts.
2. rulebook already checks this in each project, so no new check is needed.

## Verification
- From Dent's folder, `rulebook check` on the global rule files prints no `rulebook/examples` error. It prints 2 before the change.
- The same check from dotfiles prints 0 errors, so every example of what the rule refuses is still refused.

## Done when
- `rulebook check` from Dent's folder prints no `rulebook/examples` error for a global rule.

## Revisions
1. The first design.
