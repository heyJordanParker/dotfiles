# A changed Prompt is proven by its output, never by a test session

## Problem
On 12-23 the dotfiles agent started about 60 test sessions to prove changed Prompts, up to 19 at once (#th_4kcby4nzngrn). They filled the Mac every project builds on, and each one cost money. Jordan had ruled that out two days before.

> why the FUKC would the DOTFILES fucking agent need FUCKING TESTS? especially on 20 FUKCING SESSIONS????
> <cite>Jordan, 12-23, in the project manager's session</cite>

Cause: the design template asks for "one check at the core of each system the design changes, with its command and expected result". It says nothing about a Prompt, so a test session looks like that check. His ruling stands only in step 5 of /remember, which an agent opens for a correction and not for a design. Two reviews then asked for such runs too, and Jarvis took that out of the review.

## packages/claude
### Capabilities
none
### Precedent
none, one line of the template changes
### API changes
```diff title="rules/design-quality.md"
  ## Verification
- <one check at the core of each system the design changes, with its command and expected result>
+ <one check at the core of each system the design changes, with its command and expected result. For a changed Prompt, where its output is seen and what that shows when it holds, as /remember step 5 says, and never a session started to test it>
```
### Depends on
/remember, for the two ways to judge a Prompt

## Overlaps
/remember keeps the two ways. The template names them where a design writes its proof.

## UX changes
none

## Architecture
1. No system changes, so no Precedent does.
2. /remember still holds.
3. The ruling has one home, /remember, and the template points a design to it.
4. Today the template asks for the opposite.
5. No call changes.

It takes away load: a design that changes a Prompt starts no session.

### Rejected
- A check that refuses a session started as a test. Sessions are also how work is handed over, and a script can not tell the two apart.

## Verification
`rulebook check` finds no error in the file. The next designs that change a Prompt show it, and I read them, because most are this repository's own.

## Done when
- The next five designs that change a Prompt name where its output is seen, and start no session to test it.

## Revisions
1. The first design.
