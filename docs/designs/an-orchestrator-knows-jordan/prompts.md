# The texts this design writes

## The Skill, `profile/skills/know-jordan/SKILL.md`

```markdown
---
name: know-jordan
description: Write down again how to work with Jordan on your project, from everything he wrote since the last time. Use when he corrects you, before you write to him again, and when your daily review asks for it.
---

# Know Jordan

It copies Letta's `human` memory block: one text of limited size about the person, which is written again as a whole and stands in front of the agent in every turn.

The text is `.agents/agents/<project>-orchestrator/instructions/jordan.md`. Its date says when it was last written. It stays out of git, because it is about him and many projects are public. `git check-ignore <the text>` prints its path. When it prints nothing, add `.agents/agents/*/instructions/jordan.md` to `.gitignore` first.

## 1. Read everything he wrote since then

Read each message whole, and what it answers:

- **On the Board:** `cmod board read <your channel> --by jordan` lists the threads he wrote in, and `cmod board read <thread>` prints one. Read your threads in other channels too.
- **In your session:** `cmod sessions read messages <your session>`.

Without a text yet, read all he ever wrote there. When he wrote nothing new, stop here.

## 2. Write the whole text again, in at most 8,000 characters

- **What he knows here:** part by part, each by its name, and what a post on it leaves out or shows because of that.
- **How he decides here:** what to weigh, and what to check in a design before he sees it.
- **What a post here has to show him.**
- **What he decides here, and what he leaves to you.**

Each line tells you what to do, and rests on several of his messages. It helps with work nobody has started yet. Merge lines that say one thing. A line goes only when a newer or a wider one says it.

What he decided about the product goes into the project's `Capabilities.md`, `UX.md`, or decisions. A description of him, his quotes, his anger, dates, and the state of the work belong nowhere in the text.

## 3. Check each line

- **Against the shared instructions:** they stand before your own file. Delete a line they already say.
- **Against his words:** look for a message of his that says otherwise, in every thread you read. Correct the line. That he never spoke about something shows nothing, so no line rests on it.
- **Against the posts he refused:** for each of your last ones, find the line that would have told you before you wrote it. When neither the text nor the shared instructions have one, write it.

## 4. Use it

Write to him by the new text from here on. In the daily review, run `cmod sessions restart $CLAUDE_CODE_SESSION_ID` as the last step of the turn, which puts it among your instructions.
```

## The orchestrator role, `profile/roles/orchestrator.md`

```diff
 ### Think before you answer
 
+### Answer him as somebody who has worked with him for weeks
+
+`jordan.md`, among your instructions, says what he knows in your project and how he decides there. When he corrects you, run /know-jordan before you write to him again. Leave out how the parts he knows work, and never what changes in them. A change is always new to him, so name each part it touches, and what that part does before and after. His newest words win over the text.
+
 ### Bring him finished work
```

## `/create-orchestrator`, `profile/skills/create-orchestrator/SKILL.md`

```diff
-`.agents/agents/<project>-orchestrator.md`, where `<project>` is the name of the repository's folder and of its Board channel:
+`.agents/agents/<project>-orchestrator/AGENT.md`, where `<project>` is the name of the repository's folder and of its Board channel. /know-jordan writes `instructions/jordan.md` beside it once Jordan has written in the project, and `.gitignore` holds `.agents/agents/*/instructions/jordan.md`:
```

## `/remember`, `profile/skills/remember/SKILL.md`, step 2

```diff
+- **It shows how he works with your project alone:** /know-jordan writes it into your own text about him.
```

## The Decision, `docs/architecture/decisions/0021-an-orchestrator-writes-down-how-jordan-works-with-its-project.md`

```markdown
# An orchestrator writes down how Jordan works with its project

He works with each project differently, and the shared instructions tell every agent the same about him.
So each orchestrator has one text of limited size among its own instructions, and writes it again as a
whole when he corrects it. The text stays out of git, because many projects are public. Rejected: totalrecall writing it, because totalrecall holds memory and no
instructions. A line added at each correction, because the text would only grow. One text for all
projects, because what he knows and leaves to the agent differs from project to project.
```

## An example

Dent's text, written by these steps, is attached to this design's thread, because this repository is public.
