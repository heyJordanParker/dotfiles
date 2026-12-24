#!/bin/zsh
# A plain post closes with no stage, and a task closes only at stage=verify.
set -u
b() { cmod board --board postcloses "$@" --json; }
r() { rulebook check --command="$1 --board postcloses" 2>&1 | grep -q require-verify-labels-on-completes && echo refused || echo passed; }
C="cmod board tasks"
post=$(b post closes 'the bell is broken' | jq -r '.id // .message.id')
task=$(b tasks create closes 'fix the bell' --label stage=build | jq -r .task.id)
bare=$(b tasks create closes 'fix the bell' | jq -r .task.id)
echo "a post: $(r "$C complete $post")"
echo "a post, written with #: $(r "$C complete '#$post'")"
echo "a task at build: $(r "$C complete $task done")"
echo "a task with no stage: $(r "$C complete $bare done")"
echo "a thread nobody can read: $(r "$C complete th_aaaaaaaaaaaa done")"
b label $task stage=verify >/dev/null
echo "a task at verify: $(r "$C complete $task done")"
b tasks complete $post >/dev/null; b tasks reopen $post 'it still rings twice' >/dev/null
echo "the reopened post's task: $(b read $post | jq '.message.task')"
echo "a post, reopened: $(r "$C complete $post")"
