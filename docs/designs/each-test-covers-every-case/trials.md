# What was tried, and what it showed

Run on 26 December 2026 on copies in `/tmp`, on the M2 MacBook. Times are processor seconds.

## How the nine projects test today

cmod, constructor, cmod-claude-code, cmod-web-ui, cmod-herdr-ui, totalrecall, anyhost, oneclaude, and rulebook, on their development branches, in the last 14 days:

- They hold 6,375 tests: cmod 3,215, constructor 854, totalrecall 461, cmod-web-ui 450, anyhost 400, cmod-claude-code 361, rulebook 248, oneclaude 233, cmod-herdr-ui 153.
- 1,591 commits fixed a bug. 977 of them added a test, and all of them together added 1,820 tests.
- 136 of cmod's 579 fixes changed one file, `core/src/runtime/interfaces.ts`.
- None of them names a library that generates values, or holds a model.

## One sentence, fixed four times

"A message enters a session once" in cmod:

- `3d41bafb`, 17 December: "resent mail enters a session once, keyed by its mail id". No test.
- `d0e257e9`, 23 December: "a message enters a session once, in order, through any kill". Ten tests.
- `64667323`, 24 December: "a message that entered as a note is not sent to a session again". One test.
- `f0fa1a83`, 25 December: "a post enters its session once after cmod serve is killed". Its commit says the delivery test met the bug "only when the kill fell in a short window".

A TLA+ model of the last one has four steps of `wake` in `cli/src/serve.ts` and a kill between any two of them. It was written after the bug was known, so it shows what the checker does with such a bug, and not that an agent would have thought of the model.

- With the code before the fix, TLC finds a session that gets the post twice, in 5 steps: serve picks the session's id as the key, sends the post, is killed, picks the agent's id as the key, and sends the post again. 0.76 s.
- With the fix, TLC tries all 7 states and finds none. 0.63 s.

## One rule over any text

"What a person types comes back as they typed it" in cmod-web-ui, whose test holds 42 drafts picked by hand. A test with fast-check 5.0.1 makes texts from Markdown's signs, an address, and short random strings.

- On `3cc5153`, the commit before the fix of 25 December for an address in brackets that took the page down: the reader throws on the 89th text, and the smallest one is `[https://a.b/c`. 0.12 s.
- On 1.75.1, released today: the reader calls itself without end on a quote inside a list, such as `- > a`. Nobody had reported it, and it was found on the 301st text. The run took 4.3 s, because each such text fills the call stack.
- 100 texts that pass take 0.09 s.

## Dent

- Its old suite of 3,403 tests stopped 21 of 29 small bugs. Five of the 8 others sat in a decision inside a method that reads the database or the request.
- All of them were deleted on 26 December. Each new test names what a User would lose, and was seen red with its code broken.
- One of the new tests found two faults in the first run: a fixture that its rule no longer refused, and three fixtures no rule owned.

## Where it comes from

- [How We Built Cedar](https://arxiv.org/abs/2407.01688), from Amazon Web Services: proving a model found 4 bugs, and random inputs found 21 more, in code that had passed review and unit tests.
