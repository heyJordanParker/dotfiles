#!/bin/zsh
# A version goes out only when each commit it adds names a finished thread, and a release at build only whole, #th_j4vpg4fdrkxi.
source "${0:A:h}/run-folder.zsh"
set -u
BOARD_CHECK=${0:A:h:h:h}/bin/board-check
source "${0:A:h}/own-board.zsh"
ROOT=$(mktemp -d); REPO=$ROOT/cmod-web-ui
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board "$@"; }
new() { me tasks create cmod-web-ui "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
finished() { local id=$(new "$1"); me label $id stage=review >/dev/null; other label $id verdict=accepted >/dev/null; me label $id stage=build >/dev/null; me tasks claim $id >/dev/null; me tasks complete $id 'done' >/dev/null; echo $id; }
# Moves the test's repository to another project, which has its channel on the Board as every project of ours has.
becomes() { mv $REPO $ROOT/$1; REPO=$ROOT/$1; me tasks create $1 'A thread' >/dev/null; }
g() { git -C $REPO -c user.name=t -c user.email=t@t "$@"; }
version() { mkdir -p $REPO/.claude-plugin; echo "{\"name\":\"x\",\"version\":\"$1\"}" > $REPO/.claude-plugin/plugin.json; g add -A; g commit -qm "chore: raise the version to $1"; }
change() { echo $1 >> $REPO/$1.txt; g add -A; g commit -qm "fix: $1" ${2:+-m "$2"}; }
said() { (cd $REPO && rulebook check --command="$1" 2>&1) | tr -s '[:space:]' ' '; }
r() { [[ $(said "$1") == *require-release-threads* ]] && echo refused || echo passed; }
# What a project's own release program gets when it asks, as an agent runs it or as a person types it.
asks() { (cd $REPO && AGENT_COMMAND=agent CLAUDE_CODE_SESSION_ID=${session:-agent} CODEX_THREAD_ID= $BOARD_CHECK release ${1:-HEAD}) >/dev/null 2>&1 && echo passed || echo refused; }

git init -q -b main $REPO; git init -q --bare $ROOT/origin.git
version 1.0.0; g tag v1.0.0; g remote add origin $ROOT/origin.git; g push -q origin main --tags; g remote set-head origin main
one=$(finished 'A fix'); two=$(finished 'Another fix'); open=$(new 'A fix still being checked')
change one "Part of #$one"; change two "Part of @$two"; version 1.0.1

echo "cmod publish of commits that each name a finished thread: $(r 'cmod publish')"
echo "the same, asked by a release program: $(asks)"
echo "the same, typed by a person in an agent's session: $(session=other asks)"
echo "a push to main that raises the version, which releases nothing: $(r 'git push origin main')"
echo "the same, as a push of a release branch: $(r 'git push origin HEAD:release-1.0.1')"
echo "a push to land/x: $(r 'git push origin HEAD:land/x')"
echo "a dry run: $(r 'cmod publish --dry-run')"
echo "a commit this clone lacks: $(asks 0123456789012345678901234567890123456789)"

change bare; g commit -q --amend -m "fix: bare" -m "Refs $one"; g commit -q --allow-empty -m "release: 1.0.1"
echo "a commit that names its finished thread with no sign, and an empty version commit: $(r 'cmod publish')"
g switch -q --detach HEAD~2; g branch -qf main HEAD; g switch -q main

change loose
said=$(said 'cmod publish')
echo "a commit that names no thread: $(r 'cmod publish')"
[[ $said == *'"fix: loose"'* && $said != *'"fix: one"'* ]] && echo "its refusal names that commit only: yes" || echo "its refusal names that commit only: no"
g revert --no-edit HEAD >/dev/null
echo "the same, once that commit is reverted: $(r 'cmod publish')"

GIT_AUTHOR_DATE=2026-12-27T12:00:00Z change old
echo "a commit that names no thread, written before the check began: $(r 'cmod publish')"
g switch -q --detach HEAD~1; g branch -qf main HEAD; g switch -q main
GIT_AUTHOR_DATE=2026-12-27T12:00:00Z change older "It stands on the branch $open"
echo "a commit that mentions an unfinished thread, written before the check began: $(r 'cmod publish')"
g switch -q --detach HEAD~1; g branch -qf main HEAD; g switch -q main

merged=$(finished 'A design merged whole')
g switch -qc design; change design; change design-2; g switch -q main
g merge -q --no-ff design -m "Merge the design" -m "Part of @$merged"
echo "unnamed commits that a merge naming a finished thread brought: $(r 'cmod publish')"
g switch -q --detach HEAD~1; g branch -qf main HEAD; g switch -q main; g merge -q --no-ff design -m "Merge the design"
echo "the same, when the merge names no thread: $(r 'cmod publish')"
g switch -q --detach HEAD~1; g branch -qf main HEAD; g switch -q main

change unfinished "Part of #$open"
echo "main with an unfinished commit: $(r 'cmod publish')"
[[ $(said 'cmod publish') == *"@$open, which is not complete"* ]] && echo "its refusal names the unfinished thread: yes" || echo "its refusal names the unfinished thread: no"
echo "the same, asked by a release program: $(asks)"
echo "the commit before it, asked by a release program: $(asks HEAD~1)"

# A planned release goes out whole, once every thread labeled with it is finished. A bugfix goes out meanwhile from a patch branch.
planned() { me label $1 release=1.0.2 >/dev/null; echo $1; }
feature=$(planned $(finished 'A feature')); rest=$(planned $(new 'Another feature'))
release=$(new "Release 1.0.2"); me label $release stage=build >/dev/null
g switch -qc planned main~1; change feature "Part of @$feature"
said=$(said 'cmod publish')
echo "a version that holds a thread of the release, while another is open: $(r 'cmod publish')"
[[ $said == *"@$rest, which is not complete"* && $said == *"@$release whole"* ]] && echo "its refusal names the open thread and the release: yes" || echo "its refusal names the open thread and the release: no"
g switch -qc release-1.0.1 v1.0.0; g cherry-pick main~4 >/dev/null
echo "a bugfix cherry-picked onto the last version, while the release waits: $(r 'cmod publish')"
echo "the same, as a push of its release branch: $(r 'git push origin release-1.0.1')"
[[ -e $REPO/feature.txt || -e $REPO/unfinished.txt ]] && echo "the patch holds the release's work: yes" || echo "the patch holds the release's work: no"
me tasks claim $rest >/dev/null; me tasks complete $rest 'done' >/dev/null
g switch -q planned
echo "the release once its open thread is complete: $(r 'cmod publish')"
done=$(planned $(finished 'A third feature')); me tasks cancel $rest >/dev/null 2>&1; me label $rest --unset release >/dev/null
echo "the release once every thread labeled with it is finished: $(r 'cmod publish')"
g switch -q main; g tag v1.0.1 release-1.0.1
echo "a release branch whose version is already tagged: $(r 'git push origin release-1.0.1')"

# A project whose production branch holds what its users run releases by moving that branch.
becomes cmod-herdr-ui
new() { me tasks create cmod-herdr-ui "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
g push -q origin v1.0.0:refs/heads/production; g fetch -q
echo "a push to its development branch, whose version never changes and has no tag: $(g tag -d v1.0.1 >/dev/null; r 'git push origin main'; g tag v1.0.1 release-1.0.1)"
echo "its install, whose own program asks: $(r 'bun setup/install.ts')"
echo "main with an unfinished commit, to production: $(r 'git push origin main:production')"
echo "the finished commits, to production: $(r 'git push origin release-1.0.1:refs/heads/production')"
g push -q origin release-1.0.1:refs/heads/production; g fetch -q
echo "a rollback of production: $(r 'git push --force origin v1.0.0:production')"

# Dent releases a commit of its development branch, and reverts unfinished work there. Its own deploy command asks.
becomes dent
new() { me tasks create dent "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
echo "dnt deploy, whose own program asks: $(r 'dnt deploy')"
echo "its release with an unfinished commit: $(asks)"
g revert --no-edit HEAD >/dev/null
echo "its release once that commit is reverted: $(asks)"
g revert --no-edit HEAD >/dev/null
echo "its release once it is back: $(asks)"

becomes constructor
echo "constructor's deploy script, which asks itself: $(r '.claude/loop/deploy.sh HEAD')"
echo "constructor's kamal deploy, whose hook asks: $(r 'bin/kamal deploy')"
becomes php-sharp
echo "PHP#'s release workflow, whose own program asks: $(r 'gh workflow run release.yml --ref master -f run=1')"
becomes oneclaude
echo "oneclaude's publish of an unfinished commit: $(r 'cmod publish .')"
becomes anyhost
echo "anyhost's publish of an unfinished commit: $(r 'cmod publish')"
echo "anyhost's development branch: $(r 'git push origin main')"
becomes cmod
echo "cmod's publish of an unfinished commit: $(r 'cmod publish')"
echo "cmod's development branch: $(r 'git push origin main')"
mv $REPO $ROOT/unlisted; REPO=$ROOT/unlisted
echo "a project with no channel on the Board: $(r 'cmod publish')"
rm -rf $ROOT
