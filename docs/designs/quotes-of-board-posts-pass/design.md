# An agent quotes what Jordan wrote on the Board

## Problem
Jordan starts and corrects work in Board posts all day, and /board has every agent put his exact words above its answer. The quote check refuses those words. On 12-22 it refused Jarvis three times, once for each thread that one post of his concerned, #th_f4f5nrzuzqij. Jarvis then linked the post in place of his words. How often other agents hit it is not counted.

Source: Jarvis, in #th_qoa7eebel7xu.

Cause: the check looks for his words only in what he typed into a Claude Code session. A Board post reaches an agent as a message from cmod, and neither form of citation can name a post.

## packages/rulebook
### Capabilities
```diff
- - An architect can trust that each quote of theirs on the Board is what they typed.
+ - An architect can trust that each quote of theirs on the Board is what they typed, in a session or in a post.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
`require-checked-jordan-quotes` accepts his words from the Board too:
```diff
  <cite>Jordan, MM-DD</cite>                             words he typed in this turn
+                                                        or in a post of the thread the command writes to
  <cite>Jordan, MM-DD, <session id>/<message id></cite>  words from another session
+ <cite>Jordan, MM-DD, #<post id></cite>                 words from a post in another thread
```
The post counts only when the person wrote it, so an agent's post that quotes him wrongly proves nothing. The refusal's fix names the new form.
### Depends on
nothing new

## Overlaps
None.

## UX changes
None. The app draws the post in the citation as a tag he can open.

## Architecture
1. One rule reads one more source of his words. The Precedent stays whole.
2. The Precedent still holds.
3. The work needs who wrote a post and its text. The Board stores both.
4. Today's Architecture supports it.

## Verification
`zsh packages/rulebook/tests/checked-quotes.sh`, on a scratch board that holds one post by the person and one by an agent:
- a reply in that thread quotes the person's post with a plain citation: passed, refused today
- a reply in a second thread quotes it and names the post: passed, refused today
- a quote he never typed, with either citation: refused
- an agent's words, cited as his with the agent's post: refused
- words from a session, in the form that works today: passed

## Done when
- The checks above pass.
- An agent answers a post of his with his words above the answer, in that thread and in the thread that holds the work.

## Revisions
1. The first design.
