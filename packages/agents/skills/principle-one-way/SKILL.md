---
name: principle-one-way
description: "Apply when you add an API, a term, a convention, a Process, or a Rule. Every thing has one way to do it and one name, and the easiest way is the correct way."
user-invocable: false
---

# One Way

Agents are bad at nuance. Given two ways, they pick one by accident, and the code drifts. So each thing has exactly one way, and that way is the easiest one, so an Agent that takes the easy path takes the correct one.

- Give each thing one way to do it. A second way is rejected, even a convenient one.
- Give each concept one name. A synonym is a second name.
- Give each thing one Owner.
- Write a Rule with no exception clause. When a case needs an exception, change the system so the case needs none.
- Make the correct way the shortest one: a default, a generator, or a type that refuses the wrong shape.

Related: principle-rule-of-one, principle-no-creativity, principle-good-architecture-deletes.
