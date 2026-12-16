---
name: discover
description: Find every option that solves a Problem, so the one you propose is the best one and not the first one you thought of. Use before an Architecture Decision the system's Precedent leaves open.
---

# Discover

## 1. Write every option

### Write every option as one line before you understand any
An option stays one line until every option is written. Sources: the patterns in this repo, the system's Precedent (/precedent), and the Architect's words.

## 2. Understand every option

### Give every option the same depth
For each option, trace the files it touches, the callers it changes, and the pattern it builds on. For an external option, read a dated source. Find its failures: a premise the code contradicts, a Capability it removes, a requirement it relaxes, and a simpler shape that meets the same requirements.

## 3. Rank and pick

### Rank every option from step 2, then propose one
Use /rank on every option, then propose the one you would ship.
