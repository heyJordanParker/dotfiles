# A post links what a commit changed, and never shows its id

## Problem
Jordan meets ids that tell him nothing in the posts he reads. Of the 3,581 Board posts of 12-22 that I hold, 1,087 show a raw id: 1,080 a commit id or a session's short id, 5 a session's full id, and 6 an agent's id. Our own Prompts ask for them: /board's line for a design is `revision <n> at <commit>`, the script of /write-design prints it, the rulebook refuses a design review without it, and /build's report opens with `DONE <the commit>`.

Source: #th_gyfe6lzfkkjd, and Jordan's post #th_zpvlha3ovosy-3arh:
> also what hte shit is "627e508" and why the F*CK am I still seeing random f*cking IDs anywhere?

## packages/agents
### Capabilities
```diff
+ - A person can read a Board post with no raw id in it, and open what it names with a click.
```
### Precedent
Linear, as /board's Precedent.md says: a comment shows a linked commit or pull request by its title. Deviation: none new.
### API changes
/board, the first post's line, and what the script of /write-design prints:
```diff
- Design: [<name>/design.md](<its absolute path>), revision <n> at <commit>
+ Design: [<name>/design.md](<its absolute path>), [revision <n>](<its link on GitHub>)
```
/board, one new line:
```diff
+ ### Name a commit by what it changed, as a link
+ `gh browse <commit> -n` prints its link. Example: "[the test drops its wait](https://github.com/heyJordanParker/dotfiles/commit/f9d522b) is on `master`."
+
+ ### Name a session by its title, and tag it only to call it
+ Example: "the session \"PHP# bugs lane\" lost two prompts", and `@[person+<session id>]` to reach it.
```
/build, step 5:
```diff
- `DONE <the commit> <the Evidence> @<the Orchestrator's handle>`
+ `DONE [<what the commit changed>](<its link>) <the Evidence> @<the Orchestrator's handle>`
```
/commit, its report:
```diff
- Report `Committed: <sha> <subject>`.
+ Report `Committed: [<subject>](<its link>)`, with the link `gh browse <sha> -n` prints.
```
### Depends on
GitHub's command `gh`, which each computer has.

## packages/rulebook
### Capabilities
```diff
+ - An agent can have a reply or a Board post refused when it shows a raw commit, session, or agent id.
```
### Precedent
ESLint's shared config with custom rules. Deviation: none new.
### API changes
```diff
  require-board-reference-forms
+   refuses a raw commit, session, or agent id too, in a Board post, task, edit, and reply
+   fix: [<what the commit changed>](<the link gh browse <commit> -n prints>), a session's title, or @[person+<session id>] to call it
  require-design-links-on-review
-   takes "revision <n> at <commit>"
+   takes "[revision <n>](<a link that holds the commit>)"
```
### Depends on
nothing new

## Overlaps
none. `require-board-reference-forms` already refuses a raw thread id and a raw time, so a commit id joins it.

## UX changes
A post shows "revision 3" or what a change did, as a link, where it shows an id today. Jordan asked for it in the post above.

## Architecture
1. It adds one more raw form to the rule that holds the others.
2. Both Precedents still hold.
3. The work needs one fact: what each id looks like in prose.
4. Today's Architecture supports it.

A raw id is one of these words:
- 7 to 40 characters from 0-9 and a-f that hold a digit and a letter, which is a commit or a session's short id
- a session's full id, in its five groups
- an agent's id, `ag_` and 12 characters, with or without `person+`

A number, such as a CI run, and an English word, such as "defaced", are neither.

These pass, because no person reads them as text, or because the id is the point:
- a link's target
- a fenced code block, and a code span that holds a command
- a quote
- every form cmod draws as a name, such as `@[person+...]`

A code span that holds only an id is refused, because it reads the same.

Not covered: an id of digits only or letters only. 1 commit in 26 has one at 7 characters.

## Verification
`zsh packages/rulebook/tests/reference-forms.sh` replays real posts of 12-22:
- "revision 2 at" an id, "On master as" an id, an id alone in a code span, a session's full id in prose and alone in a code span, an agent's id, and a reply with one: refused
- both link forms, a tag, `git show` and `cmod sessions end` with an id in a code span, a fenced block, a quote, and a CI run's number: passed

`design-links.sh` and `commit-design.sh` cover the new line, from the script to the review label.

## Done when
- The script prints the new line, and `stage=review` passes on it.
- A Board post, reply, task, or edit with a raw commit, session, or agent id is refused, and the refusal names the form to write.
- No Prompt in packages/agents asks for `at <commit>` or `DONE <the commit>`.
- A day after the push, I count that day's posts the same way: 0 with a raw commit, session, or agent id, against 1,087 of 3,581. The count and the rule use the same three patterns.

## Revisions
1. The first design.
2. A session's full id and an agent's id are refused too, a session is named by its title, and the count covers every kind the rule refuses.
