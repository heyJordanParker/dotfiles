---
name: decisions
description: Write down a decision later work has to follow, in docs/architecture/decisions/. Use when the Architect says what holds from now on, and when you make a choice that is hard to reverse and that the code doesn't explain.
---

# Decisions

A decision is written so nobody opens it again. Each is one file, `docs/architecture/decisions/<four digits>-<the decision in a few words>.md`, in this Template:

  # <The decision, as one plain sentence>

  <What in the product calls for it. What it rules out, and why. One to three sentences.>

  Decided by the Architect, 2026-12-24.

### Tell a decision from a remark
It is a decision when his own words reach beyond the work at hand, such as "always", "never", "every", or "from now on", or when he says it a second time about other work. A remark changes the work at hand, and stands in its design.

### Write what he meant, so clearly that he would say "yes, that is it"
Read all he said on it first. Keep how far it goes, what it rules out, and his reason. Change only the wording, and leave out the swearing, the thread, the mistake that led to it, and its numbers.
Example: "why would anyone WAIT for a f*cking export? just mail it to them" becomes "**Nobody waits in front of a long job.** It runs in the background, and its result comes to the person who asked for it. A progress screen is no substitute."

IF his words leave the meaning open:
### Ask him, and never settle it in the file

IF he decides something newer on the same subject:
### Delete the older file, and put its reason into the new one

IF the decision is about what a User can do or see:
### Write it as a line in the Module files, with /module-files
