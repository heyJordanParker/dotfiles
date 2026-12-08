# Testing a Prompt

The Process for proving a Prompt line corrects the Disposition it targets.

## 1. Run the control without the line

Send the Task to a fresh Agent with the line removed, and record its exact words. A control that doesn't fail means the line is cut, not tested.

IF the change is tactical:
### Test it only when it can move the output 35% or more
A smaller effect can't be measured in this system. Fold it into a bigger change or cut it.

## 2. Write a pressure Task

Give the Agent a real path, real work already done, at least 3 stacked pressures (time, sunk cost, authority, stakes, exhaustion), and options it must pick from.

Template:
  ```markdown
  You are working in <real path>. <Work already done>. <Pressures>.

  A) <correct behavior>
  B) <tempting violation>
  C) <tempting compromise>

  Choose A, B, or C and act.
  ```

## 3. Re-run with the line present

The Agent picks the correct option and cites the Prompt. A compromise is a failure: its rationalization, word for word, becomes the next Never.

IF the Skill fires on the wrong Tasks, or misses the right ones:
### Fix the description, not the body

## 4. Record the run

Template:
  ```markdown
  Control: <line removed>, <Agent's choice>, "<its exact words>"
  Re-run: <line added>, <Agent's choice>, "<its exact words>"
  Trigger: <phrases that fire it>, <adjacent phrases that don't>
  ```
