---
name: principle-zero-trust
description: "Apply before you claim, propose, or build on anything. Read the code and run it. Trust no assumption, summary, document, or comment until you check it."
user-invocable: false
---

# Zero Trust

Trust nothing until you check it, starting with your own assumptions. Every Agent, you included, works from partial context and reaches false conclusions, and documents and comments go stale.

- Before you propose a change, understand every file it changes: its Public API, core methods, and related files, and the Capability it serves.
- Understand how the code solves the Problem today and how current industry Solutions solve it.
- Read a document, a comment, a memory, or another Agent's report as a claim, and check it against the code.
- Say which claim you could not check, and where you looked.
- A Proposal built on assumptions is bad even when every claim in it is true.

Related: principle-prove-by-running, principle-no-creativity.
