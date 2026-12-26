#!/bin/zsh
# A report to Jordan stands in the thread of the work it reports, #th_xgzzvvnyidx4. The threads are real, and nothing is posted.
source "${0:A:h}/run-folder.zsh"
P=${PROJECTS_FOLDER:-$HOME/Developer}
WEB=6a9f9ff3-75a6-48d0-b44c-e41e57558dfa
PHP=345d8519-d589-441b-947d-8f4fe33a0768
h() { jq -nc --arg s "$1" --arg c "$3" --arg d "$2" '{hook_event_name:"PreToolUse",session_id:$s,cwd:$d,tool_name:"Bash",tool_input:{command:$c}}' | rulebook hook PreToolUse 2>&1 | grep -q limit-reports-to-own-tasks && echo refused || echo passed; }
w() { h $WEB $P/cmod-web-ui "$1"; }
f=$(mktemp); print -r -- '@[person] #report The tags are right.' > $f
echo "the web app's report on tags under his post in the npm thread: $(w "cmod board reply th_sqk2xehj5j5q-5ygfpj '@[person] #report The tags are right.'")"
echo "the same as a main reply: $(w "cmod board reply th_sqk2xehj5j5q '@[person] #report The tags are right.'")"
echo "the same from a file: $(w "cmod board reply th_sqk2xehj5j5q \"\$(cat $f)\"")"
echo "the same with the thread in a variable: $(w "t=th_sqk2xehj5j5q; cmod board reply \$t '@[person] #report The tags are right.'")"
echo "the same report in the thread on tags: $(w "cmod board reply th_umcrypt2rcwv '@[person] #report The tags are right.'")"
echo "an answer to his question in the npm thread: $(w "cmod board reply th_sqk2xehj5j5q-5ygfpj '@[person] #answer Yes.'")"
echo "a reply that quotes a report: $(w "cmod board reply th_sqk2xehj5j5q-5ygfpj '> @[person] #report The tags are right.'")"
echo "a report on a post of his that is no task: $(w "cmod board reply th_r5x3egun4icv '@[person] #report The row is back.'")"
echo "php#'s own report in its npm thread: $(h $PHP $P/php-sharp "cmod board reply th_sqk2xehj5j5q '@[person] #report The packages run.'")"
rm $f
