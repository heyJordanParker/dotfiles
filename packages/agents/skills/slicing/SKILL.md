---
name: slicing
description: Cut huge work into Slices during build, each a releasable version of the product, as Shape Up's scopes are found while building. Use only when a Plan's work is too big for one Orchestrator's build, never for ordinary work.
---

# Slicing

- Slicing copies Shape Up's scopes: the builders find them while building, after one piece works end to end, and each scope is finished and releasable on its own.
- Most work is one Slice. Every extra Slice adds a review and a release, and a Slice that cannot ship delivers nothing to the User, so cut only work too big to build and verify at once.
- The Slices live in the Plan's `## Slices` section, so the work keeps one document.

## 1. Build one piece end to end before cutting

### Get the core mechanism working through every layer first
Build the smallest path that proves the Plan's core mechanism, from data through the UI, then cut the rest along what that build showed.

## 2. Cut vertical Slices with /principle-work-backwards

### Each Slice is a releasable version of the product
A Slice groups data, logic, and interface into a version a User could receive. The system Slices land before the UX Slice, as the Plan's landing order says.
Example: search returns filtered results through the API and the existing page.
Never: a Slice of only data models, only an API, or only styling.

### Keep a Slice's UX behind a feature flag until it meets /principle-only-excellent-ux

### Name each Slice by what a User can do once it ships
Each Slice names the Plan's requirements it satisfies and the outcome a User sees.

## 3. Give each Slice its Verification

### Verify each Slice the way its User uses it, with /prove
Use the narrowest run that reaches the Slice's diff. Full suites run once, after every Slice lands.

### Name what each Slice must not break
Each Slice names the existing behavior it reaches and the run that shows it still works.

## 4. Write the Slices into the Plan

Template:
  ## Slices

  ### V1: <what a User can do once it ships>
  Satisfies: <the Plan's requirements>
  Changes: <the files and Public API it adds or changes>
  Verification: <the command or User path, and its expected result>
  Must not break: <the existing behavior, and the run that shows it>

### Report a requirement no Slice satisfies
A requirement with no Slice is reported in the thread, never hidden.
