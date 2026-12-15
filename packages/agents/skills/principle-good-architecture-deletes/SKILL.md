---
name: principle-good-architecture-deletes
description: "Apply when you design or reshape Architecture: the files, Modules, Public APIs, and data a change adds, moves, or removes. The simplest shape that keeps every Capability wins. Delete legacy paths, compatibility code, and bespoke logic a generic system already covers."
user-invocable: false
---

# Good Architecture Deletes

The simplest shape that fully does the job wins. Good Architecture deletes the most code while keeping every Capability. Bad Architecture makes every later change slower. Two of its signs:
- Duplication: the same logic written twice, where a better composition would share one copy.
- Complexity: code that is hard to maintain and does nothing for the product's Users.

- Ask why a thing exists in the first place before you change it. The answer often deletes it.
- Replace bespoke logic with the generic system that already does the job.
- Migrate the data and every caller, then delete the old path in the same change. Keep no legacy path, no backwards compatibility, and no shim.
- Add a file, a class, or an abstraction only when it deletes more code than it adds.
- Tactical code is fast to restore from git. If deleted code never needs restoring, not enough was deleted.

Related: principle-one-way, principle-code-sets-the-pattern, pstack:principle-laziness-protocol, pstack:principle-subtract-before-you-add, pstack:principle-minimize-reader-load, pstack:principle-migrate-callers-then-delete-legacy-apis.
