---
name: remember
description: Keep something the Architect said, so that no agent needs it again. Use whenever he rejects, corrects, or pushes back on how you worked or wrote, or says what holds from now on.
---

# Remember a correction

His corrected work comes first. Then find out what the correction says about how agents work.

## 1. Write what he meant
One sentence each: what he wanted to be true, what the agent did, and at which step its thinking failed, such as reading his words, finding the cause, or choosing the Precedent. It is rarely the last text he saw.

## 2. Put it where it belongs

IF he decided something about a product:
### Write it into its Module files with /module-files, or as a decision with /decisions

IF a program can catch the mistake:
### Write that check
It is code, a type, a test, or a rule in the project's checks, and it holds every time.

IF it is about how agents think or write:
### Log the occurrence in `instructions`, and change nothing he did not order
Search `instructions` (`cmod board read instructions --text "<keywords>"`) for an existing thread solving this same problem. Reply to that thread (or open a new thread with `stage=triage` if none exists) with three facts: the Architect's correction post ID, your session ID and the turn right before your bad reply, and the prompt or skill you followed. If an earlier release had closed that thread, reopen it with `stage=triage` and note the regression in your reply.

## 3. Do the rest of your own work by it from this turn on
