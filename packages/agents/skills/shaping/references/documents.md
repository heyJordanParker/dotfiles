# Shaping documents

Every shaping document is a post in the work's Board thread, and none is committed to the repository. The design it ends in lives in `docs/designs/<name>/design.md`, written with /write-design.

## 1. Capture the source in the frame post

Source is verbatim: quotes, emails, and scenarios stay whole so later Agents can reread them. Problem and Outcome are distilled.

Template:
  ```markdown
  # [Feature Name]: Frame

  ## Source

  > [the raw material, verbatim]

  ## Problem

  ## Outcome
  ```

## 2. Keep R, X, shapes, and fit checks in a checkpoint post

Template:
  ```markdown
  # [Feature Name]: Shaping

  ## Energy Level

  ## Requirements

  ## Boundaries

  ## Shapes

  ## Fit Check
  ```

## 3. Write a research Prompt per unknown mechanic

The research Prompt asks where logic lives, what must change, and how the system performs an action. It learns the mechanics and leaves the Decision to Shaping.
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
