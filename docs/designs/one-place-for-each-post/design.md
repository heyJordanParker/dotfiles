# Each post goes where its reader looks

## Problem
Jordan reads the Board all day, on his phone too, and reads two or three times what he needs. These faults cause it:

- **Two agents answer one post of his.** Between #time:2026-12-22T17:13Z and #time:2026-12-22T22:47Z agents answered 48 of his posts. 9 of them got an answer from two agents, and those 9 hold 5,206 of the 11,681 words he was sent.
- **Agents talk to each other in main replies.** A thread shows its main replies open and folds the rest. Of 222 main replies agents wrote in 105 threads that evening, 157 tag only other agents.
- **An answer about new work stays in the old thread.** Two faults he raised in a finished thread got threads of their own, and Jarvis still answered in the old one.

Source: Jordan in #th_pmaptl7glysl-2o57pj: "Most messages are f*cking essays & completely fucking unreadable." In #th_6eusnm22hjh2-3l9tpj he raised agents' talk, and in #th_ujelebbd7wr4-3l6upj new work: "TALK TO ME IN THE NEW F*CKING THREAD IF IT F*CKING EXISTS." The project manager decided the last two in #th_gv2lj3im5vpr-3m00pj and #th_ldu4g5rfazjg-3llcpj.

- **Answers are long.** A post that answered him alone still held 166 words on average. In the ones I read, the extra words tell how the agent found out, what it did wrong, or what he did not ask.
- **A question looks like every other row.** In #th_6eusnm22hjh2-3md0pj he asks for a label that shows "if htere's a question, proposal, etc", and none of his 29 rows has one.

Cause: /board names main replies by what they are, "a step's result, a handoff, or a block", and never by who reads them. It never says which agent answers Jordan, or who writes the main reply when a step ends. Of 143 threads with a main reply that evening, 88 have none that is not addressed to an agent. For length, communication.md asks for each check to be shown in the reply, and /present's report shows its commands in the open, so how an agent found out sits between the answers. /board never names the labels for a question.

## packages/agents
### Capabilities
```diff
+ - A person can follow a thread by its main replies alone.
+ - A person can read one answer to each post they write, in the thread of the work it is about.
```
### Precedent
/board copies Linear, where a comment's answers sit in its own thread and an issue has one assignee who answers for it. The recorded deviation, answers nest on several levels, stays. Deviation: none new.
### API changes
/board, step 3, its first paragraph:
```diff
- An answer to a post goes under it: `cmod board reply <its post id> "<text>"`. A main reply, `cmod board reply <thread id> "<text>"`, is only what Jordan or the whole thread should read: a step's result, a handoff, or a block.
+ Who reads a post decides where it goes:
+ - **Jordan, to follow the work:** a main reply, `cmod board reply <thread id> "<text>"`, with no tag of an agent. The thread's Owner writes one when the design is accepted, when something holds the work up, and when the work is finished. It says what he gets.
+ - **Whoever wrote the post it is about:** under that post, `cmod board reply <its post id> "<text>"`. An answer goes under its question, a verdict under the revision it judges, the next revision under that verdict, and a handoff or a question under the post that started its step.
+ - **Separate work a post raises:** in that work's own thread, new or existing. When Jordan's post holds more than that one request, the answer under it takes each in his order, and for separate work says what he gets and names its thread, once.
```
/board, the step on tagging Jordan:
```diff
+ Each point he raises gets one answer, from the agent it is written to: the one he tags in that part, else the one whose post he answers, else the thread's Owner. One post can speak to several agents, so answer your part and leave theirs. When another agent has answered yours, give it your facts under its post, with no tag for him.
```
/board, the step that blocks a thread on him:
```diff
+ The first post also holds one label in its text: `#proposal`, `#question`, or `#options`.
```
/board loses four lines that repeat another, to stay under the length limit.

/present, the report's template:
```diff
-   <mark>Verified</mark> <command> → <result>
+   <details><summary>Evidence</summary>, holding <command> → <result>
```
### Depends on
packages/rulebook, for the checks

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/communication.md`:
```diff
- Repeat yourself. Say every name and fact the Architect needs again.
+ Repeat yourself. Say again every name and fact the Architect needs to understand this answer, and no other.
- Check every claim before you reply, and show the check as its command and result in one line.
+ Check every claim before you reply, and put the check, as its command and result, in the closed Evidence section.
  ### Size the reply to what was asked
+ Answer each point he raised, the result first. How you found it goes in the closed Evidence section too.
```
### Depends on
nothing new

## packages/rulebook
### Capabilities
```diff
+ - An agent can have a Board reply refused, with the posts it can belong under, when it puts agents' talk in a main reply.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
+ limit-main-replies-to-the-person: a `cmod board reply <thread id>` that tags an agent and not Jordan is refused once the thread holds another post. The refusal prints the command with `<post id>` open, above the posts it can be about: each main reply, and the newest post of the agent it tags, each with its id, author, and first words
  block-board-threads-in-mail, block-edits-of-board-handoffs, block-wake-labels, limit-board-labels-to-own-channel:
-   cmod board reply <thread id> "@<handle> ..."
+   cmod board reply <the id of the post it is about> "@<handle> ..."
```
constructor's /brief-builder hands out tasks with a main reply. Its orchestrator gets a task to change that line in the turn the check is pushed. Until then its builder's task goes through on the second try, under the post it picks.
### Depends on
nothing new

## Overlaps
communication.md alone says how long an answer is and where its checks go. /board alone says where a post goes, also for #th_qoa7eebel7xu, which says how his words are quoted in it.

## UX changes
A row in Jordan's Activity that waits for his answer says Proposal, Question, or Options. He asked for it in #th_6eusnm22hjh2-3md0pj, and the app draws it today from the label. The app already folds what sits under a main reply, and keeps open what tags him.

## Architecture
1. One system, Linear's issue with threaded comments.
2. The Precedent still holds.
3. The work needs who each post is for, which its tags say, and which post it answers, which the Board stores. No new fact.
4. Today's Architecture supports it. The stage gates and the verdict checks read labels and every reply at any level, so none of them expects a main reply. A block ended when Jarvis answered one level down, in #th_76hq25lji7ry-3lnlpj.

The Board does not know which agent Jordan speaks to: he names a post he answers in 1 of 44 replies, and tags nobody in 29. A check on second answers was planned and is dropped: replayed, it stopped answers to points of his that the first agent had left open, in #th_ujelebbd7wr4-3jmvpj and #th_el4skzers5g6-3l7tpj. No instruction has ever said which agent answers him, so that one comes first.

## Verification
`zsh packages/rulebook/tests/post-places.sh`, on a scratch board. Each refusal below passes today:
- a main reply that tags only an agent, in a thread with a post: refused. In a thread on two subjects, the refusal lists both, and a fresh session that asks about the older one posts under it
- the same as the first reply of a new thread, the same text under a post, and a main reply that tags Jordan or nobody: passed
- each of the four older refusals, followed as it is written: passed

Three fresh sessions each get a thread at review whose revision was rejected, and post the next revision. Each posts it under the verdict.

Three fresh sessions each get a finished thread whose replies all tag agents. Each completes it with a main reply that a reader who sees only the main replies can follow.

Three fresh sessions each get #th_ujelebbd7wr4-3jmvpj with one of his three points answered by another agent. Each answers the other two, and does not answer the first again. Three more get a post of his that another agent answered whole. Each posts nothing that tags him. Three more get #th_7ldjwyf7jj5j-3nxfpj as PHP#'s orchestrator. He asks PHP# one thing there and the project manager another, and each answers PHP#'s part only.

Three fresh sessions answer his post of six requests, #th_6eusnm22hjh2-3md0pj, before the change and three after. Each answer after it takes every request in his order, names the thread of the separate ones, and has fewer words he did not ask for.

## Done when
- The checks above pass on a scratch board.
- In each test thread, the main replies alone tell what the work gave.
- A thread blocked on Jordan shows its label.
- /board names one place for each post, and an answer about separate work goes to that work's own thread.

## Revisions
1. The first design. It holds the work of #th_2gzoirh77k4i, #th_gv2lj3im5vpr, and #th_ldu4g5rfazjg, because all three change where one post goes.
2. The check no longer guesses which agent Jordan speaks to. Adds the length of answers, the Owner's main reply when a step ends, and the label on a question.
3. The check on second answers is dropped, because it stopped answers he had asked for. The older refusals name the right command. The two lines that made answers long change themselves.
4. An answer comes from the agent each part is written to. A post with several requests gets one answer that names each thread. The refusal lists the posts to choose from.
