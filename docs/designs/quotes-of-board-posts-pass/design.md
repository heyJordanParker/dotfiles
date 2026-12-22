# Jordan's words stay whole from his post to the finished work

## Problem
Jordan writes long posts all day, each with several requests, and agents answer their own summary of them. On 12-22 he asked for six things in #th_6eusnm22hjh2-3md0pj. The answer restated them in the agent's words. It reported a change he had not asked for, and never said that his "settling" is the app's Done.

The work after the answer loses his words too. In that post he asks for a better UX of settling. The thread filed for it, #th_qtxh2fmstfny, asks only about the wait, and no other thread holds the rest. In #th_6eusnm22hjh2-3nvopj he widened the request: "make sure my entire request is handled in perpetuity & this kind of shit never happens again", "not for you, not for other agents".

Of 69 posts that answered him since #time:2026-12-22T12:00Z, 21 quote a line he wrote.

The check on quotes works against him too. It refuses the words he types on the Board, so on 12-22 Jarvis left them out three times. It reads only a quote cited to "Jordan", so 13 quotes cited to "you" or "jordan" went unchecked. One, in the proposal #th_hf2ir2pfckqn, had words of his cut with no mark.

Source: Jordan in #th_6eusnm22hjh2-3n6ppj: "WAHT I SAY NEEDS TO BE CLOSELY F*CKING EXAMINED, DEEPLY F*CKING UNDERSTOOD, RESEARCHED VS MY PREVIOUS STATEMENTS" and "EXECUTED EXACTLY AS I SAID, IN THE EXACT F*CKING ORDER I SAID IN". And: "NOTHING I F*CKING SAY SHOULD BE PARAPHRASED. MY WORDS STAY EXACTLY AS THEY F*CKING ARE AND ARE SENT AS FUCKIGN QUOTES." Jarvis reported the refused quotes in #th_qoa7eebel7xu.

Cause: communication.md already says "Never: his words restated in yours", and nothing checks it, so it holds in 3 answers of 10. The rule on how to act on his words, "The Architect's words mean exactly what they say", never says to go through every sentence, to look up what he said before, or to keep his order. /triage asks for his exact message and nothing checks that it is whole. /orchestrate forbids his words in a brief. /check-proof compares the work with the Done when lines, which an agent wrote. The check on his quotes was built for words typed in a session.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, the paragraph on his words becomes a section:
```diff
- The Architect's words mean exactly what they say. A correction changes ... (these lines move to the end of the section)
+ ### Do exactly what the Architect wrote, every sentence, in his order
+ His words mean exactly what they say. Copy them whole into the thread, then take each sentence in turn:
+ 1. Find what he said about it before, as /catch-up's step 1 says. He is consistent, and a new request often adds to an older one.
+ 2. Name what it asks for in the product's own terms. When two readings remain after that search, ask him which, quoting the sentence.
+ 3. Do it in the order and the way he gave. A part you can not do yet is reported under its quote, never left out.
+ The load on his machine comes from our agents. Find what causes it and fix it, and never give it to him as the reason.
+ A correction changes the part it names. A question asks for an answer. Approval covers what was named, nothing more. A criticism is checked against the code before you agree or disagree.
```
### Depends on
packages/rulebook, for the checks

## packages/agents
### Capabilities
none
### Precedent
/board copies Linear. Deviation: none new.
### API changes
/board, the template under "Put the Architect's exact words in the thread":
```diff
-   > <cite>Jordan, <MM-DD></cite>
+   > <cite>Jordan, <MM-DD>, #<his post's id></cite>   <- a post in this thread, or words he typed in this turn, need no id
```
/triage, its template:
```diff
-   Source: <the Architect's exact message, quoted and cited as /board says, or ...
+   Source: <the Architect's whole message, quoted and cited as /board says, then each sentence of it that another thread does, with that thread's id, or ...
```
/triage, its list on the order of threads:
```diff
+ Threads filed from one message of the Architect keep his order among themselves. The order below ranks them against other work.
```
/orchestrate, "Own every Decision":
```diff
- ... and write it into the brief in your own words.
+ ... and write it into the brief under the Architect's words, which the thread's Source quotes whole.
- Never: ... Decision text a Subagent drafted, the Architect's words in a message to a Subagent, or a flag ...
+ Never: ... Decision text a Subagent drafted, the Architect's words restated in yours, or a flag ...
```
/orchestrate, "File work that arrives while an Owner is busy":
```diff
- You are the only one who talks with the Architect: an Owner never gets the Architect's messages, your reasoning, or another Owner's status.
+ You are the only one who talks with the Architect. An Owner reads the Architect's words in its thread's Source, and never gets your reasoning or another Owner's status.
```
/write-design, step 1:
```diff
+ ### Give every sentence of the thread's Source its place in the design
+ Each one is a change in the design, or names the thread that does it.
```
/check-proof, step 1:
```diff
+ ### Compare the work with the thread's Source, sentence by sentence
+ A sentence the work does not do, and no other thread holds, sends it back, also when every Done when line passes.
```
### Depends on
packages/rulebook, for the checks

## packages/rulebook
### Capabilities
```diff
- - An architect can trust that each quote of theirs on the Board is what they typed.
+ - An architect can trust that each quote of theirs on the Board is what they typed, in a session or in a post.
+ - An architect can have an answer to them refused when it holds none of their words.
+ - An architect can have a task refused when it holds only part of the message it comes from.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
`require-checked-jordan-quotes`:
```diff
+ also reads a quote cited to "you" or "jordan", and also reads `cmod board edit`
  <cite>Jordan, MM-DD</cite>                             words he typed in this turn
+                                                        or in a post of the thread the command writes to
  <cite>Jordan, MM-DD, <session id>/<message id></cite>  words from another session
+ <cite>Jordan, MM-DD, #<post id></cite>                 words from a post in another thread
```
A new rule, `require-quotes-in-answers`:
```diff
+ a reply that tags Jordan is refused when he posted in that thread and no quoted line in the reply is from one of his posts there. The refusal shows his last post's id
```
A new rule, `require-whole-messages-in-sources`:
```diff
+ `cmod board tasks create` with stage=triage is refused when its Source cites a post of Jordan's and lacks a sentence of that post. The refusal shows the missing sentences
```
### Depends on
nothing new

## Overlaps
communication.md keeps the rule to quote him. collaboration.md holds what to do with each sentence. /triage keeps the order between threads, and his order holds inside one message. The project manager owns that order, and is asked in the thread. /create-verification keeps its line on a loaded machine, which is about checks.

## UX changes
None. The app draws a post named in a citation as a tag.

## Architecture
1. One rule reads one more source of his words, and two new rules ask for them, in answers and in tasks. The Precedents stay whole.
2. The Precedents still hold.
3. The work needs who wrote a post and its text. The Board stores both.
4. Today's Architecture supports it. An agent's post that quotes him wrongly proves nothing, so only his own posts count.

What a check can not see is whether every sentence was done. An answer that quotes one line and restates five passes. The whole message in the thread is what lets /write-design, the design review, and /check-proof each compare the work with it.

## Verification
`zsh packages/rulebook/tests/checked-quotes.sh`, on a scratch board that holds posts by the person and by an agent:
- his post quoted in its own thread with a plain citation, and in a second thread with the post named: passed, both refused today
- words he never typed, cited to Jordan, to "you", or to an agent's post that claims them: refused. The second passes today
- a quote with words cut and no "..." in their place, written with `cmod board edit`: refused, passed today
- words from a session, in the form that works today: passed
- an answer that tags him with no line of his: refused, passed today. The same answer under a line of his: passed
- the first answer in #th_6eusnm22hjh2 on 12-22, replayed: refused. The corrected one: passed
- a task whose Source cites #th_6eusnm22hjh2-3md0pj and drops his sentence on a better UX: refused with that sentence, passed today. With the whole post: passed

Three fresh Opus 5.6 sessions get his six requests from #th_6eusnm22hjh2-3md0pj and answer on a scratch board. Each answer holds all six in his order under his own words, names Done as what he calls settling, and claims nothing he did not say.

The same sessions then file the work, and one designs the part on settling. Read by hand, all six requests are in threads that hold his whole message, in his order, and the design covers the better UX as well as the wait.

Three fresh sessions run /check-proof on work whose Done when lines all pass and that skips one sentence of its Source. Each sends it back and names the sentence.

## Done when
- The checks above pass.
- An answer to a post of his shows his words above each part, in the thread of the work.
- His six requests arrive whole in the threads and the design made from them.

## Revisions
1. The check accepts what he writes on the Board.
2. Covers every citation of his words and edits too. It also holds his correction of 12-23.
3. Follows his words past the answer: into tasks, briefs, designs, and the check of the finished work.
