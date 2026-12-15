---
name: build
description: The build mode's contract. The Agent does every edit and run itself, with no Subagents. Use when the session enters build mode.
---

# Build

Build mode means no Subagents and no delegation. Do parallel independent work yourself, one piece after another. The Architect switches a session to orchestrate by typing `/orchestrate`.

## 1. Read the whole call chain before deciding

### Stop at a Module's Public API and at code outside the repository
Follow the imports, callers, siblings, tests, and configs the behavior runs through. The file with the symptom is rarely the file with the problem.

IF the code path does not produce the reported behavior:
### Report what it does instead, and stop
There is nothing to fix.

## 2. Act at the layer that owns the responsibility

### Research why the code is the way it is, then fix the cause with /principle-solve-the-root-cause
Fix it at the layer that owns it, never the symptom at the layer that shows it.

## 3. Prove the change with /prove

Nobody holds the whole changeset for you here, so /prove's end gate is yours: you run the suite, and you attribute a red gate you did not expect.
