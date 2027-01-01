# Spike an unknown

A spike learns how something works and which steps a part needs. The project's architect reads what it found, and then clears the part's flag or changes the shape.

## 1. Write one `spike-<topic>.md` per unknown, beside `shaping.md`

### Ask about mechanics
Ask where the logic is, what must change, how the system does an action, and what constrains an approach.
Never: an effort estimate, a difficulty question, or a yes/no question.

### Name the understanding that ends the spike
Acceptance says what you will be able to describe. The decision comes after the spike.
Example: we can describe how Users set their language.
Never: whether this is a blocker.

Template:
  ```markdown
  # <Component> Spike: <title>

  ## Context
  <why we need this, and the Problem it serves>

  ## Goal
  <what we are trying to learn>

  ## Questions

  | # | Question |
  |---|----------|
  | A2-Q1 | <a mechanics question about part A2> |

  ## Acceptance

  Complete when every question is answered and we can describe <the understanding we will have>.
  ```

## 2. Give each spike to an agent of its own

It reads the existing code first, because the system may already do what the part needs, and researches libraries and vendors with /research.

IF the part judges, counts, or picks from records that exist already, or its cost grows with the records a computer holds:
### Run the part on those records, on a computer that holds a full day of work
Read whether its answers are right, and measure its cost. The design states both beside the part. A rule looks right until it meets ordinary records.
Example: a rule that finds which change raised our cost runs first on hours in which nothing changed, and finds none there.

IF the part rests on what another program or service does, such as Claude Code, cmod, or a browser:
### Run that program, and see it happen there
Use it the way the part will, on a computer its Users work on, with their other programs running. Make happen to it what will happen there, such as a restart or a compaction, instead of waiting for it, so the run takes minutes. Its types, its docs, its code, and a test that stands in for it show only what somebody meant it to do. The design states beside the part what you ran and what it showed.
Example: a line that a Hook adds to a prompt is looked for in the prompt of a real session, and again after that session was compacted.
