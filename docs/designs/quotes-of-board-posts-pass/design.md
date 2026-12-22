# Jordan's words are read whole, quoted as he wrote them, and done in his order

## Problem
Jordan writes long posts all day, each with several requests, and agents answer their own summary of them. On 12-22 he asked for six things in #th_6eusnm22hjh2-3md0pj. The answer restated them in the agent's words. It reported "The checkbox and its empty space will go", which he had not said, and never said that his "settling" is the app's Done. He had to stop and correct it, in capitals.

It is the normal case. Of 69 posts that answered him since #time:2026-12-22T12:00Z, 21 quote a line he wrote.

The check on quotes works against him too. It refuses the words he types on the Board, so on 12-22 Jarvis left them out three times. It reads only a quote cited to "Jordan", so 13 quotes cited to "you" or "jordan" went unchecked. One of them, in the Workspace proposal he decided from, #th_hf2ir2pfckqn, had words of his cut with no mark.

Source: Jordan in #th_6eusnm22hjh2-3n6ppj: "WAHT I SAY NEEDS TO BE CLOSELY F*CKING EXAMINED, DEEPLY F*CKING UNDERSTOOD, RESEARCHED VS MY PREVIOUS STATEMENTS (BECAUSE I'M FUCKING CONSISTENT AND BECAUSE I OFTEN STACK INFO ON OLDER REQUESTS) QUESTIONS F*CKING ASKED IF ITS UNCLEAR, AND THEN EXECUTED EXACTLY AS I SAID, IN THE EXACT F*CKING ORDER I SAID IN, AND IN THE EXACT F*CKING WAY I SPECIFIED." And: "NOTHING I F*CKING SAY SHOULD BE PARAPHRASED. MY WORDS STAY EXACTLY AS THEY F*CKING ARE AND ARE SENT AS FUCKIGN QUOTES." Jarvis reported the refused quotes in #th_qoa7eebel7xu.

Cause: communication.md already says "Never: his words restated in yours", and nothing checks it, so it holds in 3 answers of 10. The rule on how to act on his words, "The Architect's words mean exactly what they say", never says to go through every sentence, to look up what he said before, or to keep his order. And the check that guards his quotes was built for words typed in a session, before he worked on the Board.

## packages/claude
### Capabilities
none
### Precedent
none changed
### API changes
`rules/collaboration.md`, the paragraph on his words becomes a section:
```diff
- The Architect's words mean exactly what they say. A correction changes the part it names. A question asks for an answer. Approval covers what was named, nothing more. A criticism is checked against the code before you agree or disagree.
+ ### Do exactly what the Architect wrote, every sentence, in his order
+ His words mean exactly what they say. Copy them whole into the thread, then take each sentence in turn:
+ 1. Find what he said about it before, as /catch-up's step 1 says. He is consistent, and a new request often adds to an older one.
+ 2. Name what it asks for in the product's own terms. When two readings remain after that search, ask him which, quoting the sentence.
+ 3. Do it in the order and the way he gave. A part you can not do yet is reported under its quote, never left out.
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
+   Source: <every sentence of the Architect's message that this work covers, quoted and cited as /board says, or ...
```
### Depends on
packages/rulebook, for the checks

## packages/rulebook
### Capabilities
```diff
- - An architect can trust that each quote of theirs on the Board is what they typed.
+ - An architect can trust that each quote of theirs on the Board is what they typed, in a session or in a post.
+ - An architect can read each answer under the words of theirs that it answers.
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
### Depends on
nothing new

## Overlaps
communication.md keeps the rule to quote him. collaboration.md holds what to do with each sentence.

## UX changes
None. The app draws a post named in a citation as a tag he can open.

## Architecture
1. One rule reads one more source of his words, and one new rule asks for them. The Precedents stay whole.
2. The Precedents still hold.
3. The work needs who wrote a post and its text. The Board stores both.
4. Today's Architecture supports it.

An agent's post that quotes him wrongly proves nothing, so only his own posts count.

What a check can not see is whether every sentence was answered. Reading each answer under his own words is what makes a skipped one visible, to the agent that writes it and to him.

## Verification
`zsh packages/rulebook/tests/checked-quotes.sh`, on a scratch board that holds posts by the person and by an agent:
- his post quoted in its own thread with a plain citation, and in a second thread with the post named: passed, both refused today
- words he never typed, cited to Jordan, to "you", or to an agent's post that claims them: refused. The second passes today
- a quote with words cut and no "..." in their place, written with `cmod board edit`: refused, passed today
- words from a session, in the form that works today: passed
- an answer that tags him with no line of his: refused, passed today. The same answer under a line of his: passed
- the first answer in #th_6eusnm22hjh2 on 12-22, replayed: refused. The corrected one: passed

Three fresh Opus 5.6 sessions get his six requests from #th_6eusnm22hjh2-3md0pj and answer on a scratch board. Each answer holds all six in his order under his own words, names Done as what he calls settling, and claims nothing he did not say.

## Done when
- The checks above pass.
- An answer to a post of his shows his words above each part, in the thread of the work.

## Revisions
1. The check accepts what he writes on the Board.
2. Covers every citation of his words and edits too. It also holds his correction of 12-23, because how his words are quoted, checked, and acted on is one decision.
