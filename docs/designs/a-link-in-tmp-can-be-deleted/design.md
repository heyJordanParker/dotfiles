# An agent can delete a link in /tmp, wherever it points

## Problem
An agent that builds in a worktree in `/tmp` links the project's `node_modules` into it. When it cleans up, `rm /tmp/<folder>/node_modules` is refused, and the link stays. Rulebook's orchestrator hit it after the 0.18.7 release (#th_cnc2r5bqvyiv).

### Cause
The delete check follows the link and judges the folder it points at. `rm` deletes only the link.
With it taken away: `rm` of a link in `/tmp` to `/etc` passes.
With it back: the same command is refused.

## packages/rulebook
### Capabilities
none, the fix gives back "An agent can have a delete refused outside the folders agents may clean."
### Precedent
none, `rm` itself, which removes a link and never the folder behind it
### API changes
none
### Depends on
node's `lstatSync`, which reads a link without following it

## Overlaps
none

## UX changes
none

## Architecture
1. No system changes, so no Precedent does.
2. Nothing the rule copies changes.
3. The rule needs one fact, the folder the delete happens in. For a link that is the folder the link stands in.
4. `lib/delete.ts` already judges a pattern such as `/tmp/a/li*` by that folder. A named link now gets the same.
5. No call changes.

A closing slash, as in `rm -r link/`, and a path through a link, as in `rm link/file`, reach the folder behind it, so both are still judged there. On a Mac `/tmp` is itself a link, so `rm -rf /tmp` is now refused. Its contents can still be deleted.

It adds one file lookup for each path of an `rm`.

## Verification
`packages/rulebook/tests/delete-folders.sh` checks eight commands and prints eight `ok` lines. Before the fix the first one failed.

## Done when
- `rulebook check --command 'rm /tmp/<folder>/<link>'` passes for a link that points outside `/tmp`, by the test above.
- A delete that reaches the files behind the link is still refused, by the same test.

## Revisions
1. The first design.
