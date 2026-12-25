---
name: principle-rule-of-one
description: "Apply before you make, split, or join anything: a Module, an API, a task, a thread, a design, a heading, a paragraph, or a sentence. Each does one thing, and does it really well."
user-invocable: false
---

# The Rule of One

Everything does one thing, and does it really well. A person or an Agent can hold one thing whole, so they can judge it, change it, and finish it. In a thing that does two, one hides behind the other: its reader misses the second, and neither is done well.

The rule holds for everything we make, from a system to a sentence:
- A Module solves one Problem, and solves it perfectly. It specializes deeply, and leaves every other Problem to another Module.
- An API has one consistent shape: the same names, the same kind of call, and the same kind of result throughout. Each call does one action.
- A system copies one popular app, as /principle-one-system-precedent says.
- A task solves one Problem. It has one thread, one design, and one Proposal, and they hold no other task.
- A section has one idea. Its heading states the idea, and its text, examples, and artifacts expand on that idea alone.
- A paragraph has one idea, and so does a sentence.

The test: say what the thing does in one plain sentence. When the sentence needs an "and" between two results, there are two things, so split them.

- A part that other work could use without this work is a thing of its own, also when this work needs it first. Example: the export of a report needs a job queue. Any feature can use the queue, so the queue is one task, the export is another, and the export waits for the queue.
- A step that gives nobody anything until the other steps are done is no thing of its own. The steps of one redesign stay in the one task of that redesign.

Related: principle-one-way, principle-one-system-precedent, principle-good-architecture-deletes.
