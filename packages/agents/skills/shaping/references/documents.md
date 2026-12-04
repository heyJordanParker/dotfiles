# Shaping documents

Every file for a feature lives in `docs/shaping/[feature]/`. `/modeling` writes `affordances.md` and `/slicing` writes `slices.md` and the Slice Plans beside them.

## 1. Capture the source in `frame.md`

Source is verbatim: quotes, emails, and scenarios stay whole so later Agents can reread them. Problem and Outcome are distilled.

Template:
  ```markdown
  ---
  shaping: true
  ---

  # [Feature Name]: Frame

  ## Source

  > [the raw material, verbatim]

  ## Problem

  ## Outcome
  ```

## 2. Keep R, X, shapes, and fit checks in `shaping.md`

Template:
  ```markdown
  ---
  shaping: true
  ---

  # [Feature Name]: Shaping

  ## Energy Level

  ## Requirements

  ## Boundaries

  ## Shapes

  ## Fit Check
  ```

## 3. Write a research Prompt per unknown mechanic

`research-[topic].md` asks where logic lives, what must change, and how the system performs an action. It learns the mechanics and leaves the Decision to Shaping.
Never: an effort estimate, a difficulty question, or a yes/no question.

Template:
  ```markdown
  # [Component] Research: [Title]

  ## Context
  [why we need this, and the Problem it serves]

  ## Questions

  | # | Question |
  |---|----------|
  | X1-Q1 | [a mechanics question] |

  ## Acceptance

  Complete when every question is answered and we can describe [the understanding we will have].
  ```
