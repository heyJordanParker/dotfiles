# Slicing templates

The two files Slicing writes, in `docs/shaping/[feature]/`.

## 1. Write `slices.md` as the index

It holds the contract, the WHY, and one row per Slice. Each Slice's detail lives only in its own Plan.

Template:
  ```markdown
  ---
  shaping: true
  ---

  # [Feature Name]: Plan

  > Plan contract: Capability and UX deviations need the Architect's approval.

  WHY: [the business motivation from frame.md]

  Scope: [from Shaping]

  Boundaries:
  - [from Shaping, plus any found during Slicing]

  | # | Slice | Parts | Requirements | Affordances | Demo | Plan |
  |---|-------|-------|--------------|-------------|------|------|
  | V1 | ... | F1, F4 | R0, R3 | U2-U5, N3-N8 | "..." | V1-plan.md |
  ```

## 2. Write each `V*-plan.md` self-contained

An executing Agent reads only this file, so it carries the WHY, its Rs, its Affordances, and every check. Affordance wires to a later Slice stay stubs. Each Task step does one thing and ends in an observable result.

Template:
  ```markdown
  # [Feature]: V[N] [Slice Name]

  > Plan contract: Capability and UX deviations need the Architect's approval. Architecture and code-level adjustments are the executing Agent's call.

  WHY: [the User Problem this Slice solves]
  Demo: "[concrete demo statement]"

  ## Requirements

  | ID | Requirement | Status |
  |----|-------------|--------|
  | R0 | [only the Rs this Slice satisfies] | Must-have |

  ## Modeled Changes

  accounts
  ├── email: string
  ├── password: ?string                  <- NEW nullable
  └── tenant_id: int                     <- FK → tenants

  ## Affordances

  | # | Component | Affordance | Control | Wires Out | Returns To |
  |---|-----------|------------|---------|-----------|------------|
  | U1 | ... | ... | ... | ... | ... |

  ## Task 1: [Component Name] (fulfills R0, R1)

  Files: Create exact/path/new.ext. Modify exact/path/existing.ext.
  Builds on: exact/path/to/pattern, or the locations searched with none found.

  Step 1: [action, with exact code where the Plan constrains Architecture]
  Step 2: [Verification: command, API call, browser check, or observable result]

  ## Task N: Verification (fulfills all Rs)

  Prove the Plan with /prove once every Slice has landed: every Critical Path the Plan reaches through the repository's verify Skill, then the full suite once.

  ## Acceptance Criteria

  - [ ] Functional: ...
  - [ ] Regression: [behavior in exact/path], checked with [command or manual check]
  - [ ] Dependency audit: ...
  - [ ] Boundary: ...

  ## Changes

  app/
  ├── Models/Account.php*              <- +password
  └── pages/SetPassword.tsx*           <- NEW
  ```

Then link each Plan for Plan mode: `ln -s docs/shaping/[feature]/V1-plan.md ~/.claude/plans/[descriptive-name].md`.
