# Shaping documents

Each stands in the Scratchpad (the thread's temp folder today, Infinity's scratchpad once it ships), never inside `docs/designs/<slug>/` and never committed to git.

## 1. Capture the source in `frame.md`

Source is verbatim: quotes, emails, and scenarios stay whole so later agents can reread them, and what arrives later is added to it. Problem and Outcome are distilled from it. "Less about" and "More about" stand only when somebody drew that line, or a wrong kind of solution is easy to head for.

Template:
  ```markdown
  # <Feature>: Frame

  ## Source

  > <the raw material, verbatim>

  ## Problem

  ## Outcome

  ## Less about

  ## More about
  ```

### Trace every line of Problem and Outcome to the source
A line that only follows from it says that it is implied, and by what. A line with no source goes.

## 2. Keep R, X, shapes, and fit check in `shaping.md`

A status is `Core goal`, `Undecided`, `Leaning yes`, `Leaning no`, `Must-have`, `Nice-to-have`, or `Out`. Keep nine top-level Rs at most, and group more as `R3.1`, `R3.2`. An R found by a fit check stands alone, with no shape's words in it.

Template:
  ```markdown
  # <Feature>: Shaping

  ## Questions

  1. Add, remove, refactor, or rewrite? <answer>
  2. Which one system Precedent? <answer>
  3. Which project builds the Capability? <answer>

  ## Energy level

  ## Requirements

  | R | Requirement | Status | Source |
  |---|-------------|--------|--------|
  | R0 | <core goal> | Core goal | <quote> |

  ## Boundaries

  - X1: No R without a quoted source, so no Capability nobody asked for.
  - X2: No R for a case nobody ever hit.
  - X3: The R list of the picked shape is frozen, and a change to it starts here.
  - X4: The simplest shape that passes every R wins.
  - X5: Every UX R passes the principle that only excellent UX ships.
  - X6: The fit check names the Problem the request solves.

  ## Shapes

  ### A: <title>

  | Part | Mechanism | Flag |
  |------|-----------|:----:|

  ## Fit check

  Problem: <the one the request solves>

  | R | Requirement, in full | Status | CURRENT | A | B |
  |---|----------------------|--------|:-------:|:-:|:-:|

  Notes: <why each ❌, and the run that shows it>
  ```
