---
name: principle-need-to-know
description: "Apply when you write a Prompt, a dispatch, a reply, or a doc. Give each reader the context its own work needs, and nothing it does not care about."
user-invocable: false
---

# Need to Know

Every Agent works on a need-to-know basis. An Agent gets the context its own work needs, and nothing it does not care about. Each extra line makes a mistake more likely.

- Cut a Prompt line the Agent behaves the same without.
- Give a dispatch the Goal, the Architecture, and the files, never the conversation.
- Give a reply what the Architect needs to decide, repeated in full, never a pointer to an earlier reply.

Related: principle-no-creativity.
