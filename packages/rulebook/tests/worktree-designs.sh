#!/bin/zsh
# A commit from a linked worktree judges a design as the root folder does, where git hands its hooks GIT_DIR, #th_vuc5pb2fsdz5.
source "${0:A:h}/run-folder.zsh"
set -u
ROOT=$(mktemp -d); REPO=$ROOT/root; TREE=$ROOT/worktree
g() { git -C $REPO -c user.name=t -c user.email=t@t "$@"; }
section() { for name in "$@"; do printf '## %s\nx\n' $name; done; }
old() { printf '# P\n\n'; section Problem Modules 'Capability changes' 'UX changes' Precedent Architecture Verification 'Done when'; }
r() { (cd $TREE && env "$@" rulebook check --staged 2>&1) | grep -q "design.md.*\|require-design-sections" && echo refused || echo passed; }
judged() { git -C $TREE add -A; echo "$1, in a commit: $(r GIT_DIR=$REPO/.git/worktrees/worktree GIT_INDEX_FILE=$REPO/.git/worktrees/worktree/index)"; echo "$1, by hand: $(r A=1)"; git -C $TREE rm -rqf --cached docs; rm -r $TREE/docs; }
git init -q -b main $REPO; g commit -q --allow-empty -m "chore: start"
g switch -q -c designs; mkdir -p $REPO/docs/designs/accepted; old > $REPO/docs/designs/accepted/design.md; g add -A
GIT_AUTHOR_DATE=2026-12-20T00:00:00Z GIT_COMMITTER_DATE=2026-12-20T00:00:00Z g commit -q -m "docs: a design of last week"; g switch -q main
g worktree add -q $TREE -b build
mkdir -p $TREE/docs/designs/accepted; { old; echo; echo "One more line."; } > $TREE/docs/designs/accepted/design.md
judged "a design accepted before the shape changed"
mkdir -p $TREE/docs/designs/new; old > $TREE/docs/designs/new/design.md
judged "a new design in the old shape"
rm -r $ROOT
