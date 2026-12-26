# The texts this design writes

## The Skill, `profile/skills/know-jordan/SKILL.md`

```markdown
---
name: know-jordan
description: Write down again what Jordan designed, settled, and refused in your project, from everything he wrote since the last time. Use when he corrects you, before you write to him again, and when your daily review asks for it.
---

# Know Jordan

It copies Letta's `human` memory block: one text of limited size about the person, which is written again as a whole and stands in front of the agent in every turn.

The text is your role `works-with-jordan`, in `.agents/roles/works-with-jordan.md` of your project. Its date says when it was last written. It stays out of git, because it is about him and many projects are public. `git check-ignore <the text>` prints its path. When it prints nothing, add `.agents/roles/works-with-jordan.md` to `.gitignore` first, and `works-with-jordan` to the `roles` of your agent's file.

## 1. Read everything he wrote since then

Read each message whole, and what it answers:

- **On the Board:** `cmod board read <your channel> --by jordan` lists the threads he wrote in, and `cmod board read <thread>` prints one. Read your threads in other channels too.
- **In your session:** `cmod sessions read messages <your session>`.

Without a text yet, read all he ever wrote there. When he wrote nothing new, stop here.

## 2. Write the whole text again, in at most 8,000 characters

Write one section for each system of the project he has worked on with you, the ones he wrote about last first. Each section has these lines, and only the ones his messages show:

- **He designed or knows:** the exact parts and ideas he introduced, explained, or corrected you on, each by its name. A post never explains one of these to him.
- **Settled:** each decision he made and each requirement he set, exact enough that you never ask it again. Where a newer one changes an older one, write what holds now. Where two seem to collide, write how both hold.
- **Yours:** each kind of decision he told you to make there.
- **Refused:** what an answer of yours held when he refused it, and what he wanted in its place.
- **Open:** each question of his that no post has answered yet.

Write the case itself, never the general lesson from it. A line that would fit another project is too general, so leave it out: the shared instructions hold those. His quotes, his anger, and dates belong nowhere in the text.

A decision that every agent of the project needs goes into its `Capabilities.md`, `UX.md`, or decisions too.

`wc -m` counts the text. Merge and shorten lines, the oldest system first, until it has at most 8,000 characters.

## 3. Check each line

- **Against the shared instructions:** they stand before your own file. Delete a line they already say.
- **Against his words:** look for a message of his that says otherwise, in every thread you read. Correct the line. That he never spoke about something shows nothing, so no line rests on it.
- **Against the posts he refused:** for each of your last ones, find the line that would have told you before you wrote it. When neither the text nor the shared instructions have one, write it.

## 4. Use it

Write to him by the new text from here on. cmod gives it to you again after each compaction.
```

## The orchestrator role, `profile/roles/orchestrator.md`

```diff
 ### Think before you answer
 
+### Answer him as somebody who has worked with him for weeks
+
+Your role `works-with-jordan` says what he designed, settled, and refused in your project, and what he left to you. When he corrects you, run /know-jordan before you write to him again. Leave out how the parts he knows work, and never what changes in them. A change is always new to him, so name each part it touches, and what that part does before and after. His newest words win over the text.
+
 ### Bring him finished work
```

## `/create-orchestrator`, `profile/skills/create-orchestrator/SKILL.md`

```diff
-roles: [orchestrator, architect]
+roles: [orchestrator, architect, works-with-jordan]   <- /know-jordan writes the last one, and git ignores it
```

## `/remember`, `profile/skills/remember/SKILL.md`, step 2

```diff
+- **It shows how he works with your project alone:** /know-jordan writes it into your role `works-with-jordan`.
```

## The Decision, `docs/architecture/decisions/0021-an-orchestrator-writes-down-how-jordan-works-with-its-project.md`

```markdown
# An orchestrator writes down how Jordan works with its project

He designed, settled, and refused different things in each project, and the shared instructions tell every agent the same about him.
So each orchestrator holds a role of its own about him, limited in size, and writes it again as a
whole when he corrects it. The text stays out of git, because many projects are public. Rejected: totalrecall writing it, because totalrecall holds memory and no
instructions. A line added at each correction, because the text would only grow. One text for all
projects, because what he knows and leaves to the agent differs from project to project. General advice on
how he works, because answers written with it asked him again what he had settled.
```

## An example

Dent's text, written by these steps, is attached to this design's thread, because this repository is public.
