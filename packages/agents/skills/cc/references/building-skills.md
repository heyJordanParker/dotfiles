# Skill

The Process for writing or fixing a Skill. Every Agent holds each Skill's name and description from session start, and reads the body only after it calls the Skill.

## 1. Fill the Template

Template:
  ```markdown
  ---
  name: <directory-name>
  description: <What the Skill does>. Use when <the moment, and the words the Architect says>.
  ---

  # <Skill Name>

  - <Fact the Agent needs before the Process.>

  ## 1. <First step>

  IF <observable Condition>:
  ### <Rule title, written as the action>
  <Explanation.>
  Example: <correct behavior>
  Never: <the wrong behavior it replaces>

  ## References

  - <Problem this Reference solves> → <reference-file>.md
  ```

## 2. Write the description

It says what the Skill does, then when to use it, and nothing else. The Process stays in the body.
Example: `description: Write and fix Claude Code Prompts. Use when building or editing a Skill, agent, Hook, command, rules file, or Claude.md.`
Never: `description: Use this when needed.`

## 3. Add only the frontmatter keys the Skill needs

<https://code.claude.com/docs/en/skills> holds the current keys. `disable-model-invocation: true` makes the Skill the Architect's alone and drops it from the listing. A Skill that edits code, runs a pipeline, or starts a server is the Architect's to fire, so it sets that key.

## 4. Put live state in front of the Agent

A line of `!` and a backtick-wrapped command runs when the Skill loads and puts its output in the Skill's text. Use it for state the Agent needs before step 1, and for lists that go stale when copied.
Example: `` Current changes: !`git changes` ``
Never: a copied list of files or packages.

## 5. Link the Skill into every session

A new Skill directory needs `python3 scripts/sync.py`, which links it into `~/.agents/skills`, and a line in the README's Talents list.
