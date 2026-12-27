#!/bin/zsh
# A version goes out only from a release thread at build that lists every finished thread it ships, #th_7wrxokhn4x22.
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

echo "cmod publish with no release thread: $(r 'cmod publish')"
echo "a release program that asks, with no release thread: $(asks)"
echo "the same, typed by a person in an agent's session: $(session=other asks)"
echo "a push to main that raises the version, which releases nothing: $(r 'git push origin main')"
echo "a push of a release branch with no release thread: $(r 'git push origin HEAD:release-1.0.1')"
echo "a push to land/x: $(r 'git push origin HEAD:land/x')"
echo "a dry run: $(r 'cmod publish --dry-run')"

release=$(new "Release 1.0.1"$'\n\n'"Ships:"$'\n'"- #$one"); me label $release stage=build >/dev/null
said=$(said 'cmod publish')
echo "a list that leaves one commit's thread out: $(r 'cmod publish')"
[[ $said == *'"fix: two"'* && $said != *'"fix: one"'* && $said != *'raise the version'* ]] && echo "its refusal names that commit only: yes" || echo "its refusal names that commit only: no"
me edit $release "Release 1.0.1"$'\n\n'"Ships:"$'\n'"- #$one"$'\n'"- #$two" >/dev/null
echo "a list that holds both commits' finished threads: $(r 'cmod publish')"
echo "the same, as a push of its release branch: $(r 'git push origin HEAD:release-1.0.1')"
echo "the same, asked by a release program: $(asks)"
echo "a commit this clone lacks: $(asks 0123456789012345678901234567890123456789)"

change bare; g commit -q --amend -m "fix: bare" -m "Refs $one"; g commit -q --allow-empty -m "release: 1.0.1"
echo "a commit that names its finished thread with no sign, and an empty version commit: $(r 'cmod publish')"
g switch -q --detach HEAD~2; g branch -qf main HEAD; g switch -q main

change loose
echo "a commit that names no thread: $(r 'cmod publish')"
me edit $release "Release 1.0.1"$'\n\n'"Ships:"$'\n'"- #$one"$'\n'"- #$two"$'\n\n'"[loose](https://github.com/x/y/commit/$(g rev-parse HEAD))" >/dev/null
echo "the same commit, linked in the first post: $(r 'cmod publish')"

change unfinished "Part of #$open"
echo "main with an unfinished commit: $(r 'cmod publish')"
echo "the same, asked by a release program: $(asks)"
echo "the commit before it, asked by a release program: $(asks HEAD~1)"
body=$(me read $release --json | jq -r .message.text)
me edit $release "$body"$'\n\n'"It waits for @$open-7n3xpj." >/dev/null
echo "the same, with only a reply of its open thread named: $(r 'cmod publish')"
me edit $release "$body"$'\n\n'"It also holds a part of @$open that no user can reach yet." >/dev/null
echo "the same, with its open thread named in the first post: $(r 'cmod publish')"
me edit $release "$body" >/dev/null
g switch -qc release-1.0.1 v1.0.0; g cherry-pick main~4 main~3 main~2 >/dev/null
echo "the finished commits, cherry-picked onto the last version: $(r 'cmod publish')"
echo "the same, as a push of its release branch: $(r 'git push origin release-1.0.1')"
[[ -e $REPO/unfinished.txt ]] && echo "the version holds the unfinished commit: yes" || echo "the version holds the unfinished commit: no"
me edit $release "Release 1.0.1"$'\n\n'"Ships:"$'\n'"- #$one"$'\n'"- #$two"$'\n'"- #$open" >/dev/null
[[ $(said 'cmod publish') == *"@$open, which is not complete"* ]] && echo "a list with an unfinished thread is refused by its name: yes" || echo "a list with an unfinished thread is refused by its name: no"
g switch -q main; g tag v1.0.1 release-1.0.1
echo "a release branch whose version is already tagged: $(r 'git push origin release-1.0.1')"

# A project whose production branch holds what its users run releases by moving that branch.
becomes cmod-herdr-ui
new() { me tasks create cmod-herdr-ui "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
g push -q origin v1.0.0:refs/heads/production; g fetch -q
echo "a push to its development branch, whose version never changes and has no tag: $(g tag -d v1.0.1 >/dev/null; r 'git push origin main'; g tag v1.0.1 release-1.0.1)"
echo "a push to production with no release thread: $(r 'git push origin HEAD:production')"
echo "the install with no release thread: $(r 'bun setup/install.ts')"
echo "the install into a test Herdr, #th_bbpnernpetmg: $(r 'HERDR_APP_HOME=/tmp/herdr-test-home bun setup/install.ts')"
echo "the install into a named Herdr outside /tmp: $(r "HERDR_APP_HOME=/Users/someone/.config/herdr-app bun setup/install.ts")"
echo "a test install, then the real one: $(r 'HERDR_APP_HOME=/tmp/herdr-test-home bun setup/install.ts && bun setup/install.ts')"
release=$(new "Release"$'\n\n'"Ships:"$'\n'"- #$one"$'\n'"- #$two"); me label $release stage=build >/dev/null
echo "main with an unfinished commit, to production: $(r 'git push origin main:production')"
echo "the finished commits, to production: $(r 'git push origin release-1.0.1:refs/heads/production')"
g push -q origin release-1.0.1:refs/heads/production; g fetch -q
echo "a rollback of production: $(r 'git push --force origin v1.0.0:production')"

# Dent releases a commit of its development branch, and reverts unfinished work there.
becomes dent
new() { me tasks create dent "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
echo "dnt deploy with no release thread: $(r 'dnt deploy')"
echo "dnt deploy to staging: $(r 'dnt deploy --destination staging --commit HEAD')"
echo "dnt deploy --check: $(r 'dnt deploy --check')"
echo "dnt deploy --rollback: $(r 'dnt deploy --rollback 1.0.0')"
release=$(new "Release"$'\n\n'"Ships:"$'\n'"- #$one"$'\n'"- #$two"$'\n\n'"[loose](https://github.com/x/y/commit/$(g rev-parse main~1))"); me label $release stage=build >/dev/null
echo "dnt deploy with an unfinished commit: $(r 'dnt deploy')"
g revert --no-edit HEAD >/dev/null
echo "dnt deploy once that commit is reverted: $(r 'dnt deploy')"
g revert --no-edit HEAD >/dev/null
echo "dnt deploy once it is back: $(r 'dnt deploy')"

becomes constructor
echo "constructor's deploy script with no release thread: $(r '.claude/loop/deploy.sh HEAD')"
echo "constructor's kamal deploy with no release thread: $(r 'bin/kamal deploy')"
echo "constructor's kamal logs: $(r 'bin/kamal app logs')"
becomes oneclaude
echo "oneclaude's publish with no release thread: $(r 'cmod publish .')"
becomes anyhost
echo "anyhost's publish with no release thread: $(r 'cmod publish')"
echo "anyhost's development branch: $(r 'git push origin main')"
becomes cmod
echo "cmod's publish with no release thread: $(r 'cmod publish')"
echo "cmod's development branch: $(r 'git push origin main')"
mv $REPO $ROOT/unlisted; REPO=$ROOT/unlisted
echo "a project with no channel on the Board: $(r 'cmod publish')"
rm -rf $ROOT
