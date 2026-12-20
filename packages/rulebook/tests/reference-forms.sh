#!/bin/zsh
# Board text and replies write references and times in cmod's form, th_6mgxu4pv2oyy. Three real posts from 12-20 replay as refused.
cd "${TMPDIR:-/tmp}"
post() { cmod board read th_${1%%-*} --json | jq -r --arg id "th_$1" '[.message, .replies[]?] | map(select(.id == $id))[0].text'; }
c() { rulebook check --command="cmod board reply th_abcdefgh1234 $(printf %q "$1")" 2>&1 | grep -q require-board-reference-forms && echo refused || echo passed; }
r() { printf %s "$1" > reply.md; rulebook check --stdin-file-path @reply < reply.md 2>&1 | grep -q require-board-reference-forms && echo refused || echo passed; }
echo "th_6mgxu4pv2oyy-h5j, bare thread ids: $(c "$(post 6mgxu4pv2oyy-h5j)")"
echo "th_rkxg5kzqm7m7-fxt, a bare thread id: $(c "$(post rkxg5kzqm7m7-fxt)")"
echo "th_gi7mlpnuxztr-g8m, a raw clock time: $(c "$(post gi7mlpnuxztr-g8m)")"
echo "a bare device-prefixed thread id: $(c 'Done, see 6649fe37-h4y for the tick.')"
echo "a day-only time token: $(c 'Ships at #time:2026-12-20 for the morning.')"
echo "a reply with a raw clock time: $(r 'The tick posted at 02:03Z and woke nobody.')"
echo "the form, every kind: $(c 'See #th_tuyqn7r6n5z7 and #th_krtherungsk6-g5n and #6649fe37-h4y, at #time:2026-12-20T02:03Z.')"
echo "a schedule id and a session id: $(c 'Schedule 6649fe37-s57 runs as session aaf8899f-c57b-47f7-b422-cd5d08b4d61a now.')"
echo "a command in a code span, and a quote with its cite: $(c "Run \`cmod board read th_tuyqn7r6n5z7\`.
> it shipped on 2026-12-20
> <cite>Jordan, 12-20</cite>")"
echo "a reply in the form: $(r 'The tick posted at #time:2026-12-20T02:03Z.')"
q() { rulebook check --command="cmod board tasks block th_abcdefgh1234 $(printf %q "$1") --kind jordan" 2>&1 | grep -q -E 'require-board-reference-forms|require-questions-in-architect-blocks' && echo refused || echo passed; }
echo "a Jordan block naming its post bare: $(q 'Your question is in th_abcdefgh1234-x1')"
echo "a Jordan block naming its post in the form: $(q 'Your question is in #th_abcdefgh1234-x1')"
