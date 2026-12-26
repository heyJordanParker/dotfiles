#!/bin/zsh
# A thread closes once its temporary folder is deleted.
source "${0:A:h}/run-folder.zsh"
set -u
MINE=th_aaaaaaaaaaaa; OTHER=th_bbbbbbbbbbbb
WORK=$(mktemp -d); mkdir -p /tmp/$MINE/build
r() { (cd $WORK && rulebook check --command="$1" 2>&1) | grep -q require-deleted-folders-before-close && echo refused || echo passed; }
echo "complete, its folder there: $(r "cmod board tasks complete $MINE 'done'")"
echo "complete, written with #: $(r "cmod board tasks complete '#$MINE' 'done'")"
echo "cancel, its folder there: $(r "cmod board tasks cancel $MINE 'no source'")"
echo "another thread, with no folder: $(r "cmod board tasks complete $OTHER 'done'")"
echo "a claim, its folder there: $(r "cmod board tasks claim $MINE")"
echo "a thread named by a variable: $(r 'cmod board tasks complete $id done')"
rm -r /tmp/$MINE
echo "complete, its folder deleted: $(r "cmod board tasks complete $MINE 'done'")"
rm -r $WORK
