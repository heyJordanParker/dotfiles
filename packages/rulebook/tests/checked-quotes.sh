#!/bin/zsh
# Jordan's words on the Board are his, whole or with each cut marked, and an answer to him holds them, #th_qoa7eebel7xu.
set -u
export CMOD_BOARD=quotes$$
cd "${TMPDIR:-/tmp}"
A=11111111-1111-4111-8111-111111111111
me() { CLAUDE_CODE_SESSION_ID=$A cmod board "$@"; }
jordan() { env -u CLAUDE_CODE_SESSION_ID cmod board "$@"; }
id() { grep -oE 'th_[0-9a-z-]+' | head -1; }
said() { rulebook check --command="CMOD_BOARD=$CMOD_BOARD cmod board $1 ${(q)2}${3:+ $3}" 2>&1 | tr -s '[:space:]' ' '; }
quote() { [[ $(said "$@") == *require-checked-jordan-quotes* ]] && echo refused || echo passed; }
answer() { [[ $(said "$@") == *require-quotes-in-answers* ]] && echo refused || echo passed; }
n=$'\n'
t=$(me post dotfiles 'The Activity list' | id); u=$(me post dotfiles 'Slow settling' | id)
his=$(jordan reply $t "kk$n$n@[person+$A] settling is absurdly slow; design a better UX.$n${n}also the checkboxes are absurd.$n${n}also thread labels should be visible" | id)
claim=$(me reply $t "Jordan said: the list stays blue forever." | id)

echo "his post quoted in its own thread: $(quote "reply $his" "> also the checkboxes are absurd.$n> <cite>Jordan, 12-23</cite>${n}They go.")"
echo "the same with a tag of his as a name: $(quote "reply $his" "> @$(cmod board read $his --json | jq -r "[.message,.replies[]][]|select(.id==\"$his\").references[0].label") settling is absurdly slow$n> <cite>Jordan, 12-23</cite>")"
echo "quoted in a second thread, with the post named: $(quote "reply $u" "> also the checkboxes are absurd.$n> <cite>Jordan, 12-23, #$his</cite>")"
echo "quoted in a second thread, with no post named: $(quote "reply $u" "> also the checkboxes are absurd.$n> <cite>Jordan, 12-23</cite>")"
echo "words he never typed, cited to Jordan: $(quote "reply $t" "> the list stays blue forever.$n> <cite>Jordan, 12-23</cite>")"
echo "words he never typed, cited to you: $(quote "reply $t" "> the list stays blue forever.$n> <cite>you, 12-23</cite>")"
echo "words he never typed, cited to an agent's post: $(quote "reply $t" "> the list stays blue forever.$n> <cite>Jordan, 12-23, #$claim</cite>")"
echo "words cut with no mark, in an edit: $(quote "edit $t" "> settling is absurdly slow; design a better UX.$n> also thread labels should be visible$n> <cite>Jordan, 12-23</cite>")"
echo "words cut and marked: $(quote "edit $t" "> settling is absurdly slow; design a better UX.$n> ...$n> also thread labels should be visible$n> <cite>Jordan, 12-23</cite>")"
echo "words cut and marked with [...]: $(quote "edit $t" "> settling is absurdly slow [...] also thread labels should be visible$n> <cite>Jordan, 12-23</cite>")"
held=$(me post dotfiles "Held$n$n> go now$n> <cite>Jordan, 12-22</cite>" | id)
echo "an edit that keeps a quote the post already held: $(quote "edit $held" "Held, revised$n$n> go now$n> <cite>Jordan, 12-22</cite>")"

echo "an answer with none of his words: $(answer "reply $his" "@[person] The checkboxes go.")"
part="@[person]$n> also the checkboxes are absurd.$n${n}They go."
whole="@[person]$n> kk$n>$n> @[person+$A] settling is absurdly slow; design a better UX.$n${n}It is instant.$n$n> also the checkboxes are absurd.$n${n}They go."
echo "an answer to one of his three points: $(answer "reply $his" "$part")"
[[ $(said "reply $his" "$part") == *'settling is absurdly slow; design a better UX.'*'also thread labels should be visible'* ]] && echo "its refusal shows the two he gets no answer to: yes" || echo "its refusal shows the two he gets no answer to: no"
echo "an answer to two of them: $(answer "reply $his" "$whole")"
echo "an answer to all three: $(answer "reply $his" "$whole$n$n> also thread labels should be visible$n${n}They are.")"
echo "an answer to one of them as a main reply: $(answer "reply $t" "$part")"
echo "a point cut with no word on who has it: $(answer "reply $his" "$whole$n$n> ...")"
echo "a point cut, with the thread that has it: $(answer "reply $his" "$whole$n$n> ...$n${n}The labels are in #$u.")"
other=$(jordan reply $t "Make it blue. Ship it today." | id)
me reply $other "@[person] #answer$n> Make it blue.$n${n}It is blue." >/dev/null
me reply $t "**The list** turns green in the next version." >/dev/null
pasted=$(jordan reply $t "@[person+$A]??$n${n}The list turns green in the next version.$n${n}why green?" | id)
echo "a post that opens with a tag and an agent's own line: $(answer "reply $pasted" "@[person] #answer$n> why green?$n${n}It reads as done.")"
echo "the same with his question left out: $(answer "reply $pasted" "@[person] #answer$n> The list turns green in the next version.$n${n}It does.")"
echo "the rest of a post, after another answer took the first part: $(answer "reply $other" "@[person] #result$n> Ship it today.$n${n}It is live.")"
jordan reply $u 'Unrelated.' >/dev/null
echo "an answer in another thread he wrote in, under the words it cites: $(answer "reply $u" "@[person]$n> also the checkboxes are absurd.$n> <cite>Jordan, 12-23, #$his</cite>${n}They go.")"
echo "the same with words he never typed there: $(answer "reply $u" "@[person]$n> go now$n> <cite>Jordan, 12-23, #$his</cite>")"
u=$(me post dotfiles 'A thread of agents' | id)
echo "a result for him in a thread he never wrote in: $(answer "reply $u" "@[person] Settling is instant.")"

task() { print -r -- "Settling waits for the server$n${n}Source:$n$1${n}Problem: it waits.${n}Module: web"; }
echo "a task whose Source drops a sentence: $(quote 'tasks create dotfiles' "$(task "> kk$n>$n> settling is absurdly slow; design a better UX.$n> <cite>Jordan, 12-23, #$his</cite>")" '--label stage=triage')"
part="> ...$n> settling is absurdly slow; design a better UX.$n> <cite>Jordan, 12-23, #$his</cite>"
echo "a task whose Source ends early: $(quote 'tasks create dotfiles' "$(task $part)" '--label stage=triage')"
[[ $(said 'tasks create dotfiles' "$(task $part)" '--label stage=triage') == *'also the checkboxes are absurd. also thread labels should be visible'* ]] && echo "its refusal shows the missing sentences: yes" || echo "its refusal shows the missing sentences: no"
echo "a task with each cut marked: $(quote 'tasks create dotfiles' "$(task "> ...$n> settling is absurdly slow; design a better UX.$n> ...$n> <cite>Jordan, 12-23, #$his</cite>")" '--label stage=triage')"
echo "a task whose Source links his post with no quote: $(quote 'tasks create dotfiles' "$(task "the accepted design, from Jordan in #$his.")" '--label stage=triage')"
echo "a later quote in the task's Problem, in part: $(quote 'tasks create dotfiles' "Settling waits$n${n}Source: the design.${n}Problem:$n> also the checkboxes are absurd.$n> <cite>Jordan, 12-23, #$his</cite>${n}Module: web" '--label stage=triage')"
session=0ab74aa1-6e4f-497f-bb21-98e89a26d0ce/b4700b22-6a01-45a2-b5e1-29a070394797
echo "words from a session: $(quote "reply $u" "> the dev branch waiting on production is ABSURD.$n> <cite>Jordan, 12-23, $session</cite>")"
echo "a task whose Source cuts a session's message: $(quote 'tasks create dotfiles' "$(task "> ...$n> the dev branch waiting on production is ABSURD.$n> <cite>Jordan, 12-23, $session</cite>")" '--label stage=triage')"
