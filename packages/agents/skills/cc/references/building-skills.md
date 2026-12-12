# Skill

The Process for writing or fixing a Skill. Every Agent holds each Skill's name and description from session start and again after each compaction. It reads the body only after it calls the Skill, and the body then stays in the conversation.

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
Example: `description: Write and fix Claude Code Prompts. Use when building or editing a Skill, agent, Hook, command, rules file, or CLAUDE.md.`
Never: `description: Use this when needed.`

The Skill listing cuts a description at 1,536 characters, so the use case comes first.

## 3. Add only the frontmatter keys the Skill needs

<https://code.claude.com/docs/en/skills> holds the current keys. `disable-model-invocation: true` makes the Skill the Architect's alone and drops it from the listing. A Skill that edits code, runs a pipeline, or starts a server is the Architect's to fire, so it sets that key.

Three more keys change where and how the Skill runs:
- `paths` lists globs, relative to the session's primary working directory. The Skill activates only when the Agent reads, edits, or writes a matching file.
- `context: fork` runs the Skill in a Subagent of the type `agent` names. It runs in the background unless `background: false` makes the turn wait for its result.
- `effort` sets the effort for the rest of the turn. `model` applies only when the Architect types `/<name>`, and a Skill the Agent calls keeps the session's model. With `context: fork`, both set the Subagent's.

## 4. Put live state in front of the Agent

A line of `!` and a backtick-wrapped command runs when the Skill loads and puts its output in the Skill's text. Use it for state the Agent needs before step 1, and for lists that go stale when copied.
Example: `` Current changes: !`git changes` ``
Never: a copied list of files or packages.

## 5. Link the Skill into every session

A new Skill directory needs `python3 scripts/sync.py`, which links it into `~/.agents/skills`, and a line in the README's Talents list.

### Validate the frontmatter with `claude plugin validate packages/agents/skills`
A Skill whose frontmatter does not parse still loads its body, but the Agent never matches its description.
