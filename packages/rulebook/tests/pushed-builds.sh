#!/bin/zsh
# A build reaches the development branch only once its thread is at build, #th_5uphm6lyudcf.
source "${0:A:h}/run-folder.zsh"
set -u
source "${0:A:h}/own-board.zsh"
ROOT=$(mktemp -d); REPO=$ROOT/cmod-web-ui
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board "$@"; }
new() { me tasks create cmod-web-ui "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
g() { git -C $REPO -c user.name=t -c user.email=t@t "$@"; }
change() { mkdir -p $REPO/${1:h}; echo x >> $REPO/$1; g add -A; g commit -qm "fix: $1" ${2:+-m} ${2:+"$2"}; }
r() { (cd $REPO && rulebook check --command="$1" 2>&1) | grep -q require-builds-behind-pushes && echo refused || echo passed; }
git init -q -b main $REPO; git init -q --bare $ROOT/origin.git; g remote add origin $ROOT/origin.git
change start.ts; g push -q origin main; g remote set-head origin main
sent() { g push -q origin main; }

change loose.ts; echo "a commit that names no thread: $(r 'git push origin HEAD:main')"; sent
badge=$(new 'A red number'); me label $badge stage=triage >/dev/null
change .claude/CLAUDE.md "Part of #$badge"; echo "an agent's own instructions, thread at triage: $(r 'git push origin HEAD:main')"; sent
change badge.ts "Part of #$badge"
echo "a build whose thread is at triage: $(r 'git push origin HEAD:main')"
g commit -q --amend -m "fix: badge.ts" -m "Part of @$badge"; echo "the same, named with an at sign: $(r 'git push origin HEAD:main')"
echo "the same, as a plain push: $(r 'git push')"
echo "the same, to land/x: $(r 'git push origin HEAD:land/x')"
echo "the same, to designs/x: $(r 'git push origin HEAD:designs/x')"
me label $badge stage=review >/dev/null; echo "at review with no verdict: $(r 'git push origin HEAD:main')"
other label $badge verdict=accepted >/dev/null; echo "at review, accepted: $(r 'git push origin HEAD:main')"
me label $badge stage=build >/dev/null; echo "at build: $(r 'git push origin HEAD:main')"
me label $badge stage=verify >/dev/null; echo "at verify: $(r 'git push origin HEAD:main')"
sent
fix=$(new 'A test fails'); me label $fix stage=build >/dev/null; change fix.ts "Part of #$fix"
echo "a fix its orchestrator accepted alone, at build: $(r 'git push origin HEAD:main')"

# PHP# names a thread in its land branch and in no commit, #th_qtr46msb4orz.
mv $REPO $ROOT/php-sharp; REPO=$ROOT/php-sharp; sent
new() { me tasks create php-sharp "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
land() { g switch -qC lane origin/main; change $2; branch=land/$1-0.1.1-$(g rev-parse --short=11 HEAD); g push -q origin HEAD:refs/heads/$branch; }
row=$(new 'A faster row'); me label $row stage=design >/dev/null
echo "a merge at design, whose branch this clone lacks: $(r "sharp/bin/merge $row 'fix: a row'")"
land $row row.rs
echo "a merge at design: $(r "sharp/bin/merge $row 'fix: a row'")"
echo "the same, through bash: $(r "bash sharp/bin/merge $row 'fix: a row'")"
echo "a push of its land branch at design: $(r "git push origin origin/$branch:main")"
echo "merge's own help: $(r 'sharp/bin/merge --help')"
me label $row stage=build >/dev/null
echo "a merge at build: $(r "sharp/bin/merge $row 'fix: a row'")"
echo "a push of its land branch at build: $(r "git push origin origin/$branch:main")"
words=$(new 'Clearer words'); me label $words stage=design >/dev/null; land $words docs/words.md
echo "a merge of a doc at design: $(r "sharp/bin/merge $words 'docs: words'")"
rm -rf $ROOT
