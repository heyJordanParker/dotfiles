# The texts this design writes

## The Skill, `profile/skills/know-jordan/SKILL.md`

```markdown
---
name: know-jordan
description: Write down again how Jordan works with your project, from everything he wrote since the last time. Use when your daily review asks for it.
---

# Know Jordan

It copies Letta's `human` memory block: one text of limited size about the person, which is written again as a whole and stands in front of the agent in every turn.

The text is `.agents/agents/<project>-orchestrator/instructions/jordan.md`. `git log -1 --format=%cI -- <the text>` says when it was last written.

## 1. Read everything he wrote since then

Read each message whole, and what it answers:

- **On the Board:** `cmod board read <your channel> --by jordan` lists the threads he wrote in, and `cmod board read <thread>` prints one. Read your threads in other channels too.
- **In your session:** `cmod sessions read messages <your session>`.

Without a text yet, read all he ever wrote there. When he wrote nothing new, stop here.

## 2. Write the whole text again, in at most 8,000 characters

- **What he knows here:** part by part, each by its name. What he designed himself, what he follows in detail, and what he needs explained.
- **How he decides here:** what he weighs, what he refuses whatever the reason, and what he checks a design for.
- **What he looks for in a post here:** what he asks for again when it is missing.
- **What he decides here, and what he leaves to you.**

A line says what several of his messages show together, and helps with work nobody has started yet. Merge lines that say one thing, and correct a line that his newer words contradict. A line goes only when a newer or a wider one says it. Say it when you are not sure.

What he decided about the product goes into the project's `Capabilities.md`, `UX.md`, or decisions. What holds in every project stands in the shared instructions already. Neither belongs here, and neither do his quotes, his anger, dates, or the state of the work.

## 3. Hold it against the posts he refused

Take the last posts of yours that he refused or corrected. For each, find the line that would have told you before you wrote it. When there is none, the text misses what he showed you there, so write it.

## 4. Commit it, and restart

Push it with /commit. Your running session keeps the old text, so run `cmod sessions restart $CLAUDE_CODE_SESSION_ID` as the last step of this turn.
```

## The orchestrator role, `profile/roles/orchestrator.md`

```diff
 ### Think before you answer
 
+### Answer him as somebody who has worked with him for weeks
+
+`jordan.md`, among your instructions, says what he knows in your project and how he decides there. Leave out how the parts he knows work, and never what changes in them. A change is always new to him, so name each part it touches, and what that part does before and after. His newest words win over the text.
+
 ### Bring him finished work
```

## `/create-orchestrator`, `profile/skills/create-orchestrator/SKILL.md`

```diff
-`.agents/agents/<project>-orchestrator.md`, where `<project>` is the name of the repository's folder and of its Board channel:
+`.agents/agents/<project>-orchestrator/AGENT.md`, where `<project>` is the name of the repository's folder and of its Board channel. /know-jordan writes `instructions/jordan.md` beside it once Jordan has written in the project:
```

## `/remember`, `profile/skills/remember/SKILL.md`, step 2

```diff
+- **It shows how he works with your project alone:** nothing to write now. /know-jordan reads it with all his other words of the day.
```

## The Decision, `docs/architecture/decisions/0021-an-orchestrator-writes-down-how-jordan-works-with-its-project.md`

```markdown
# An orchestrator writes down how Jordan works with its project

He works with each project differently, and the shared instructions tell every agent the same about him.
So each orchestrator has one text of limited size among its own instructions, and writes it again as a
whole from his new words. Rejected: totalrecall writing it, because totalrecall holds memory and no
instructions. A line added at each correction, because the text would only grow. One text for all
projects, because what he knows and leaves to the agent differs from project to project.
```

