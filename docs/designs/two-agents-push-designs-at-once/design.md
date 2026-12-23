# A design's push holds while other agents fetch

## Problem
An agent pushes each revision of a design with `commit-design.sh`, and several agents work in one dotfiles checkout. On 12-23 at 15:49Z the project manager's push of revision 5 of #th_zrbnptbna4dr was refused, so its thread had no link to the newest design (#th_gk4cuasj7r7z).

Cause: the script fetches the design's branch, then reads the commit it builds on from `FETCH_HEAD`. Git keeps one such file per checkout, and every fetch overwrites it. A fetch of `master` between the two steps makes the script build on `master`, and GitHub refuses the push. On a scratch repository:
- With a second fetch right after the script's own: `rejected (non-fast-forward)`.
- Without it: revision 2 is pushed.

The script does the same to others. Its own fetch overwrites the file while another agent's `git pull` reads it.

## packages/agents
### Capabilities
none, the fix gives back "A person can open anything a Board post names."
### Precedent
none, git's own option for a fetch that leaves the shared file alone
### API changes
none. `commit-design.sh <thread id> <file>` stays as it is:
```diff title="skills/write-design/scripts/commit-design.sh"
-  git fetch -q origin "refs/heads/$branch"
-  parent=$(git rev-parse FETCH_HEAD)
+  git fetch -q --no-write-fetch-head origin "refs/heads/$branch"
+  parent=${pushed%%[!0-9a-f]*}
```
### Depends on
git 2.29 or newer

## Overlaps
none

## UX changes
none

## Architecture
1. No system changes, so no Precedent does.
2. The Precedent of /write-design still holds.
3. The script needs one fact, the commit the design's branch is at. `git ls-remote` already gives it two lines earlier.
4. The script read that fact a second time, from a file others write. Now it reads it once.
5. No call changes.

It adds no wait: the script makes the same calls to GitHub.

### Rejected
- A retry after a refusal. It keeps the shared file, and still breaks another agent's pull.

## Verification
`zsh packages/rulebook/tests/commit-design.sh` runs another fetch inside the script's own run. It prints `revision 4` and `kept`, and printed `rejected` and `replaced` before the fix.

## Done when
- A design's push succeeds while another fetch runs in the same checkout, by the test above.

## Revisions
1. The first design.
