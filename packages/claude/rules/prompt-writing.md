---
paths:
  - "**/Claude.md"
  - "**/CLAUDE.md"
  - "**/Domain.md"
  - "**/SKILL.md"
  - "**/skills/*/references/*.md"
  - "**/agents/*.md"
  - "**/commands/*.md"
  - "**/rules/*.md"
  - "**/Architecture.md"
---

### Write Prompts through /cc and /principle-need-to-know
Use /cc and follow its Process. Read Domain.md and the Prompt Architecture before writing,
and place every block per the Architecture's allowance. Trace every term to Domain.md or the
code. A term that traces to neither is coined, so write plain English instead.

### Write Prompts in the communication style
Prompt text follows every Rule in communication.md, short direct sentences first.

### Keep Evidence out of Prompt text
A Rule carries at most one grounding clause and a pointer to its record.
Measurements, probes, and failed alternatives live in
docs/architecture/decisions/, never inline.
