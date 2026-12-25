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
echo "a schedule id: $(c 'Schedule 6649fe37-s57 runs now.')"
echo "a full session id: $(c 'It runs as session aaf8899f-c57b-47f7-b422-cd5d08b4d61a now.')"
echo "a full session id alone in a code span: $(c 'It runs as `aaf8899f-c57b-47f7-b422-cd5d08b4d61a` now.')"
echo "an agent id: $(c 'It is assigned to person+ag_etqwu3whgniu today.')"
echo "tags of agents and sessions, and a command that holds an id: $(c '@[person+ag_etqwu3whgniu] @aaf8899f @[person+aaf8899f-c57b-47f7-b422-cd5d08b4d61a] Run `cmod sessions end aaf8899f`.')"
echo "a command in a code span, and a quote with its cite: $(c "Run \`cmod board read th_tuyqn7r6n5z7\`.
> it shipped on 2026-12-20
> <cite>Jordan, 12-20</cite>")"
echo "a reply in the form: $(r 'The tick posted at #time:2026-12-20T02:03Z.')"
echo "th_gyfe6lzfkkjd, a verdict's commit id: $(c 'ACCEPTED, round 2, revision 2 at 35fd143. The three gaps hold.')"
echo "a commit id after a branch: $(c 'On master as b0cee34. The rule counts moves.')"
echo "a commit id alone in a code span: $(c 'It is pushed as `4afabce8f60` now.')"
echo "a short session id: $(c 'Problem: f9e5c274 was forked from it.')"
echo "a reply with a commit id: $(r 'The fix is 334f9c15 on main.')"
echo "a report on a completed task: $(rulebook check --command="cmod board tasks complete th_abcdefgh1234 'Pushed in 0073a87 today.'" 2>&1 | grep -q require-board-reference-forms && echo refused || echo passed)"
echo "both link forms: $(c 'Design: [fast/design.md](/Users/a/docs/designs/fast/design.md), [revision 2](https://github.com/a/b/blob/35fd143/docs/designs/fast/design.md). [The test drops its wait](https://github.com/a/b/commit/f9d522b) is on master.')"
echo "a command in a code span, a CI run, and a word: $(c 'Run `git show f9d522b` after run 51064883864, on the defaced page.')"
echo "an id in a code block, a quote, and a file name: $(c "The log of report-3dee20c.txt:
\`\`\`text
f9d522b feat: a change
\`\`\`
> the shit is \"627e508\"")"
s() { rulebook check --command="cmod board reply th_abcdefgh1234 \"$1\"" 2>&1 | grep -q require-board-reference-forms && echo refused || echo passed; }
COPY="\$(cmod board read th_tuyqn7r6n5z7 --json | jq -r '.message.text | split(\"<details><summary>Record</summary>\")[0]')"
echo "a Proposal copied from its first post: $(s "@[person] #proposal $COPY")"
echo "a bare thread id beside the copied Proposal: $(s "@[person] #proposal See th_krtherungsk6. $COPY")"
echo "a thread with an at sign: $(c 'See @th_2txc26xivftu for the cause.')"
echo "a thread's post with an at sign: $(c 'See @th_2txc26xivftu-2imypj for the cause.')"
echo "a post's older id with an at sign: $(c 'See @6649fe37-h4y for the tick.')"
echo "a time with seconds and an at sign: $(c 'The tick posted at @time:2026-12-20T02:03:10Z today.')"
echo "a word as a time, with an at sign: $(c 'Ships at @time:tomorrow for the morning.')"
echo "a time, a channel, and a project with an at sign: $(c 'See @channel:cmod and @project:heyJordanParker/cmod, at @time:2026-12-20T02:03Z.')"
echo "a reply with a thread and a time at an at sign: $(r 'See @th_2txc26xivftu, posted at @time:2026-12-20T02:03:10Z.')"
echo "th_ybudq6qrugqf, a time that ends bold text: $(c 'It is **due at @time:2026-12-25T13:34Z.**')"
echo "a time in bold text and in brackets, before a full stop: $(c 'It is **due at @time:2026-12-25T13:34Z**. It was late (@time:2026-12-25T13:34Z).')"
echo "a raw date that ends bold text: $(c 'It is **due at 2026-12-25.**')"
echo "a day-only time token that ends bold text: $(c 'It is **due at @time:2026-12-25.**')"
echo "a time no clock shows: $(c 'It is due at @time:2026-12-25T25:34Z.')"
