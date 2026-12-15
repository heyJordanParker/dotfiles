---
name: principle-good-architecture-deletes
description: "Apply when you add, refactor, or migrate code. The simplest shape that keeps every Capability wins. Merge duplicated logic, and delete complexity no User needs, legacy paths, compatibility code, and bespoke logic a generic system already covers."
user-invocable: false
---

# Good Architecture Deletes

The simplest shape that fully does the job wins. Good Architecture deletes the most code while keeping every Capability. Bad Architecture shows as duplication and complexity, and makes every later change slower.

Duplication is the same logic written in two places, because the code was not composed so both could share one. Every fix then has to land twice, and one copy drifts.

Complexity is code that is hard to maintain and does nothing for the product's Users. Every Agent who touches it pays to read it, and no User gains from it.

- Ask why a thing exists in the first place before you change it. The answer often deletes it.
- Find the code that already does the job before you write logic, and compose with it. When two places hold the same logic, keep one and delete the other.
- Delete code that serves no User: an option nobody sets, a layer that only passes calls through, a guard for a case that has never happened.
- Replace bespoke logic with the generic system that already does the job.
- Migrate the data and every caller, then delete the old path in the same change. Keep no legacy path, no backwards compatibility, and no shim.
- Add a file, a class, or an abstraction only when it deletes more code than it adds.
- Tactical code is fast to restore from git. If deleted code never needs restoring, not enough was deleted.

Related: principle-one-way, principle-code-sets-the-pattern.
