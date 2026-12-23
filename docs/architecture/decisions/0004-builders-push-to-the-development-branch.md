# Builders push to the development branch themselves, and a production branch follows production

Many Builders finish work at the same time, and none of it waits for a merge step or a person.
Each Builder merges its own validated work into the development branch, with no pull request,
no merge queue, and no squashing, first come first served, and its task ends only after the
push. One production branch always holds the code production runs. Chosen: GitLab
Flow with a production branch, its merge request removed. A Builder rebases and pushes, a
fast-forward merge that keeps every commit. Where a project validates in CI, the Builder pushes
`land/<thread id>`, and the development branch's GitHub ruleset refuses any push whose commit
has no green run, with no bypass, the Architect's own pushes included. The step that deploys or rolls
back sets the production branch, backward on a rollback. Rejected: git-flow, whose release and
hotfix merges bring that merge step back. Cost accepted: a Builder that loses the race
rebases and validates again, and a project whose suite runs only in CI waits for that run
before it pushes. Enforced by the rulebook rules block-own-pull-requests and
require-pushed-before-complete.
