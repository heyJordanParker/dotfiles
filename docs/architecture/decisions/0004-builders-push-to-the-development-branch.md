# Builders push to the development branch themselves, and a production branch follows production

Jordan, 12-17: no pull requests and no merge queue; each Builder merges its own validated work
into the development branch, without squashing, first come first served, and its task ends only
after the push; one production branch always holds the code production runs. Chosen: GitLab
Flow with a production branch, its merge request removed. A Builder rebases and pushes, a
fast-forward merge that keeps every commit. Where a project validates in CI, the Builder pushes
`land/<thread id>`, and the development branch's GitHub ruleset refuses any push whose commit
has no green run, with no bypass, Jordan's own pushes included. The step that deploys or rolls
back sets the production branch, backward on a rollback. Rejected: git-flow, whose release and
hotfix merges are the merge step Jordan removed. Cost accepted: a Builder that loses the race
rebases and validates again, and a project whose suite runs only in CI waits for that run
before it pushes. Enforced by the rulebook rules block-own-pull-requests and
require-pushed-before-complete. Reviewed on the Board, how-we-work thread 6649fe37-3nq.
