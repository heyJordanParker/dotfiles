# Git on mac-studio gets its password from a background service

## Problem
A person who starts a session on mac-studio, in a private repository that has no checkout there, gets no code. It fails every time. anyhost's background service runs the clone, and git waits for its password until anyhost stops it after 10 minutes. The same wait has held a Homebrew update there since 11 December.

Cause: git gets the password from `~/.config/git/github-askpass`, which runs `op read` with a 1Password service account token. `op` opens the 1Password app's settings first, even with that token. macOS never answers that to a program a background service started. The helper was written by hand on 20 November and was run over ssh only, never from a background service.

I ran the helper on mac-studio at #time:2026-12-22T18:55Z and printed only the password's length:

| How it ran | Result |
| --- | --- |
| over ssh | 93 characters in 1 second |
| from a background service | nothing in 15 seconds |
| from a background service, with `OP_LOAD_DESKTOP_APP_SETTINGS=false` | 93 characters in 2 seconds |

## mac-studio's own git setup
### Capabilities
No line changes. This restores anyhost's "A person can start a session on any of their machines."
### Precedent
A git askpass program that reads a secret manager with a service account. It stays as it is.
### API changes
```diff
  ~/.config/git/github-askpass, on mac-studio
- OP_SERVICE_ACCOUNT_TOKEN=$(cat …) /opt/homebrew/bin/op read …
+ OP_LOAD_DESKTOP_APP_SETTINGS=false OP_SERVICE_ACCOUNT_TOKEN=$(cat …) /opt/homebrew/bin/op read …
```
Then the `op read` from 11 December is stopped. It is the only program stopped, and the Homebrew update that waits for it ends by itself.
### Depends on
`OP_LOAD_DESKTOP_APP_SETTINGS`, which `op` 2.32.0 reads. I did not find it in 1Password's list of environment variables, so an update of `op` could drop it. The run in the table is the evidence that it works.

## Overlaps
None. The half-finished clone that a later session starts in is anyhost's, in #th_mpklpdzadv2u.

## UX changes
None.

## Architecture
1. One setting is added for one command. It reaches no other use of `op`.
2. The token already gives access, so the app's settings add nothing to this command.
3. Undo: the old file is kept beside it as `github-askpass.before` until the thread closes.

Rejected: the helper in this repository, laid down on every computer.
- mac-studio's checkout of dotfiles is 63 commits behind and holds uncommitted edits, so the fix would wait on work nobody asked for.
- The only other copy is on devbox, a Linux server with no 1Password app, where nobody hit this.

## Verification
On mac-studio, after the change, each run prints only the length and a comparison:
- the helper from a background service answers within 5 seconds
- the helper over ssh gives the same password as before the change
- `git ls-remote` of a private repository works from a background service
- no `op read` from 11 December is running, and its Homebrew update has ended

## Done when
- On mac-studio, `github-askpass` run by a background service prints the password within 5 seconds. It prints nothing today.
- No `op read` from 11 December is left running there.

## Revisions
1. The first design.
