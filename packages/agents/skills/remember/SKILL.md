---
name: remember
description: Turn a correction from the Architect into a change that stops every agent from repeating it, made at the strongest level that holds. Use in the turn the Architect corrects you, in chat or on the Board, right after your corrected reply, when he says "remember this", and when /retro hands you a finding.
---

# Remember

- Find whether a mistake repeats, fix it where it already lives at the strongest level that holds, and prove the fix the way its output is observed.
- An agent sees only the files it opened, copies the nearest example, and takes the shortest path. A change that only a careful agent obeys holds for nobody.

## 1. Find the mistake's history and the instructions behind it

A mistake seen before is a repeat, and the instruction that let it through is where the fix goes.

### Search for the same mistake in past sessions and in git history
Search past sessions with /cmod:search-history for the words the mistake would use, and read `git log -p` of the instruction files that should have prevented it. A mistake found before is a repeat.

### Search all your instructions for what caused the mistake
The cause often stands in a line about something else, so read them whole before you change any of them: your agent file and its roles, the user-global CLAUDE.md and its rules, this repository's CLAUDE.md, and each Skill, rulebook rule, and test that ran in the turn of the mistake. For each line, ask whether an agent that follows it makes this mistake. Write down every line that caused it, allowed it, or covers it, with its file. "None caused it" is an answer only once every one of them is read.

## 2. Decide whether the correction needs a change

Every line costs each agent that loads it, so only a mistake an agent would repeat gets one.

Ask each question in order, and stop at the first answer that settles it:

1. Would an agent repeat the mistake without a change? A repeat step 1 found says yes. No: change nothing.
2. Did step 1 find an instruction that is wrong or caused the mistake? Yes: fix or delete that one.
3. Does a Prompt, a rule, or a test already cover it? Yes: enforce that one harder. Put its line in the Prompt the agent has open when it acts, beside the name of the Skill that holds the whole, or turn it into a check when a program can decide it. Never write the whole a second time, or a line beside one that already says it in the same Prompt.
4. Can the code show it, through a name, a type, or one path? Yes: change the code instead of writing a sentence.
5. Would deleting something fix it? Yes: delete it.

## 3. Make the change at the highest level that holds

A deterministic check holds on every run, and a Prompt holds only when the agent reads and obeys it. How an agent writes or answers is speech, and no script understands speech, so that correction goes into the Prompt that causes the writing, at level 4 or 5.
Never: a rule or a script that searches what an agent says for words, counts them, or compares them with the Architect's words.

1. A tool or script in the repository that makes the correct way the easiest way.
2. A rulebook pattern or script rule, written with /rulebook:write-rule, with a test built from the real mistake.
3. A test of the behavior.
4. A step in the repository Skill that runs at that moment.
5. A line in the repository's CLAUDE.md or the Agent's own file, only for a Fact or a Principle the code cannot show.
6. An agentic rulebook rule, only with the Architect's approval, set to `runs: manual`.

## 4. Change the existing Prompt before you write a new one

Each line of a Prompt holds an earlier correction, so a new file beside it or a line cut from it brings an old mistake back.

### Find the Prompt that already covers the behavior
Step 1 found it. Change that one, and write a new Prompt only when none covers the behavior.

### Judge whether its shape is correct and holds for the long term
Check its file type and structure against /cc, and whether it holds this correction and the next ones under its limit of 10,000 characters.

IF the shape holds:
### Update it, and keep every meaning
Read the history of each line you change with `git log -L <line>,<line>:<file>`, and write down its meaning with the correction it came from. Make room by rewording more efficiently, restructuring, and cutting symbols and Fluff, and leave each sentence its subject, its verb, and its reason. Open /cc before you write the new line, because it holds how a line is written. The line is plain and literal, because an Agent copies the language of its Prompts into its replies. It speaks to an Agent that never saw the correction, so it says what holds now and leaves out the work it came from: what went wrong, who refused it, and its numbers.
Never: a line deleted as a duplicate, as old, or to fit the limit.

IF the shape does not hold:
### Redesign it with /cc, carrying every meaning
List each meaning of the whole file with `git log -p`, then build the new shape around them.

### Change the line at each step that holds it
A step can hold one line of another Skill, beside the name of the Skill that holds the whole. Search every Prompt for that Skill's command, as in `/debug`, and make your change in each step that holds the line. A place you miss keeps other Agents on the old line, and the Architect has to correct them again.

### Find every listed meaning in the new text
Point to the line that holds each one. A meaning you cannot point to is lost, so put it back.

## 5. Prove it the way its output is observed

A proof costs runs, so it matches how the Architect sees the change work.

- A check in code: run it against the mistake as it happened and watch it fail, then fix the code and watch it pass.
- A Prompt whose output the Architect sees often and directly, such as an Agent's replies, posts, and Proposals to him: split test it before you push it. Take real posts of his main complaints, which he refused or corrected, and fork each one's session from the message before it, with `cmod sessions start --fork <session> --at <message>`, once on the old text and once with the new. One artifact shows him each refused post beside its reruns, unnamed and in random order, for his blind vote. It has one page a post and shows how many he has done and how many are left, so he never scrolls through look-alike screens. A limit of the app that shows it is fixed in that app, never worked around by splitting the vote into several artifacts. Push the new text once his votes pick it, and his next corrections keep showing whether it holds.
- A Prompt whose output he sees rarely or indirectly, such as code he does not read: change less, redesign only deliberately, and judge each change by its commit. Find when the Prompt was committed, and compare the system's numbers, such as tokens and time per task, before and after it.

Never: a Prompt run in made-up situations to test it.

## 6. Commit it in the repository that owns it

Each repository's Owner commits its own changes.

- This repository: change it here, and commit it with /commit.
- The dotfiles or a global Prompt, from another repository: file it in the `dotfiles` Board channel with /board. Jarvis changes and commits it there itself.
- Another repository we own: file it in that project's Board channel with /board.
- A repository we do not own: change nothing and send no feedback.

## 7. Report

The Architect reads the report with no memory of the correction.

IF he corrected you in a Board thread:
### Give the change to the instructions its own thread, and report only there
A thread holds one task, and he opens it for that task alone. How agents work is another task, so file it with /triage in the turn he corrects you. The thread he posted in gets his thumbs_up, and then its own work, corrected.
Never: a report on instructions, a diff of a Prompt, or "I fixed my instructions" in the thread he posted in.

Write the report with what he said, quoted, then what holds now, and draw how the instructions or the code it changed fit together, as /present says. The lines that caused the mistake and the question that settled it stay in the commit and the thread.
