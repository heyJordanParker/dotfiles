#!/bin/zsh
# Round 3 is the last review round, th_rkxg5kzqm7m7: constructor's th_jcln227zw3fc ran 9 rounds.
cd "${TMPDIR:-/tmp}"
B=(--board reviewcheck)
r() { rulebook check --command="cmod board --board reviewcheck label $1 verdict=rejected" 2>&1 | grep -q limit-review-rejections-to-two && echo refused || echo passed; }
two=$(cmod board $B tasks create reviewcheck "Design" --label stage=review --label owner=x --json | jq -r .task.id)
cmod board $B reply $two "VERDICT: NOT ACCEPTED. Gap one." >/dev/null
cmod board $B reply $two "NOT ACCEPTED, round 2. Gap two." >/dev/null
echo "a third rejection, after two: $(r $two)"
one=$(cmod board $B tasks create reviewcheck "Design" --label stage=review --label owner=x --json | jq -r .task.id)
cmod board $B reply $one "VERDICT: NOT ACCEPTED. Gap one." >/dev/null
echo "a second rejection, after one: $(r $one)"
