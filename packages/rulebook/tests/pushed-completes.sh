#!/bin/zsh
# A thread closes once its own commits are on the development branch, #th_jvjp3dzixtx2.
source "${0:A:h}/run-folder.zsh"
set -u
ROOT=$(mktemp -d); REPO=$ROOT/shared
MINE=th_aaaaaaaaaaaa; OTHER=th_bbbbbbbbbbbb
g() { git -C $REPO -c user.name=t -c user.email=t@t "$@"; }
change() { echo x >> $REPO/$1; g add -A; g commit -qm "fix: $1" ${2:+-m} ${2:+"Part of #$2"}; }
r() { (cd $REPO && rulebook check --command="cmod board tasks complete $1 'done'" 2>&1) | grep -q require-pushed-before-complete && echo refused || echo passed; }
git init -q -b main $REPO; git init -q --bare -b main $ROOT/origin.git; g remote add origin $ROOT/origin.git
change start.ts; g push -q origin main; g remote set-head origin main
echo "every commit pushed: $(r $MINE)"
change loose.ts; echo "an unpushed commit that names no thread: $(r $MINE)"
change other.ts $OTHER; echo "another thread's commit unpushed: $(r $MINE)"
echo "that other thread: $(r $OTHER)"
echo "a thread named by a variable: $(r '$id')"
change mine.ts $MINE; echo "its own commit unpushed: $(r $MINE)"
echo "its own commit unpushed, written with #: $(r "'#$MINE'")"
own=$(g rev-parse HEAD)
g switch -q -c $OTHER; change branch.ts; echo "an unpushed commit on the thread's own branch: $(r $OTHER)"
echo "a thread named by a variable, on its own branch: $(r '$id')"
g switch -q main
git clone -q $ROOT/origin.git $ROOT/copy; git -C $ROOT/copy fetch -q $REPO main
git -C $ROOT/copy -c user.name=t -c user.email=t@t cherry-pick -x $own >/dev/null; git -C $ROOT/copy push -q origin main; g fetch -q
echo "its own commit pushed as a copy: $(r $MINE)"
REWORKED=th_cccccccccccc
g switch -q -c $REWORKED origin/main; change rework.ts; g switch -q --detach origin/main
echo y >> $REPO/rework.ts; g add -A; g commit -qm "fix: rework.ts"; g push -q origin HEAD:main; g fetch -q
echo "its branch's commit pushed reworked after a rebase: $(r $REWORKED)"
rm -rf $ROOT
