---
name: remember
description: Turn a correction from the Architect into a change that stops every agent from repeating it, landed at the strongest level that holds. Use when the Architect corrects you or says "remember this", and when /retro hands you a finding.
---

# Remember

- It copies pstack's /correct: fix each mistake at the highest level that works, and prove the fix fails on the real mistake.
- An agent sees only the files it opened, copies the nearest example, and takes the shortest path. A change that only a careful agent obeys holds for nobody.

## 1. Decide whether the correction earns a change

Ask each question in order, and stop at the first answer that settles it:

1. Would an agent repeat the mistake without a change? No: change nothing.
2. Does a Prompt, a rule, or a test already cover it? Yes: enforce that one harder, by turning its prose into a check or moving it to the moment the agent acts. Never add a second copy.
3. Can the code show it, through a name, a type, or one path? Yes: change the code instead of writing a sentence.
4. Would deleting something fix it? Yes: delete it.

## 2. Land it at the highest level that holds

1. A tool or script in the repository that makes the correct way the easiest way.
2. A rulebook pattern or script rule, written with /rulebook:write-rule, with a test built from the real mistake.
3. A test of the behavior.
4. A step in the repository Skill that runs at that moment.
5. A line in the repository's Claude.md, only for a Fact or a Principle the code cannot show.
6. An agentic rulebook rule, only with the Architect's approval, set to `runs: manual`.

### Prove the check fails on the real mistake
Run the new check against the mistake as it happened and watch it fail, then fix the code and watch it pass.

## 3. Land it in the repository that owns it

- This repository: change it here, and commit it with /commit.
- The dotfiles or a global Prompt, from another repository: file an issue on the dotfiles repository with /gh-issue.
- Another repository we own: file an issue on that repository with /gh-issue.
- A repository we do not own: change nothing and send no feedback.

## 4. Report

Reply with the correction, the question that settled it, the level, the change, and the failing run followed by the passing run.
