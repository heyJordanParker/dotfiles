#!/bin/zsh
# An agent posts in its own direct message, the channel dm/<agent id>, and in no other's. dotfiles runs session aaf8899f as ag_etqwu3whgniu.
h() { jq -n --arg s aaf8899f-c57b-47f7-b422-cd5d08b4d61a --arg f "$1" --arg c "$2" '{hook_event_name:"PreToolUse",session_id:$s,cwd:$f,tool_name:"Bash",tool_input:{command:$c}}' | (cd $1 && rulebook hook PreToolUse 2>&1) | grep -q limit-board-filing-to-own-channel && echo refused || echo passed; }
F=${0:A:h}
echo "a post in its own direct message: $(h $F 'cmod board post dm/ag_etqwu3whgniu "I filed it."')"
echo "a post in its own direct message, by a variable: $(h $F 'd=dm/ag_etqwu3whgniu; cmod board post $d "I filed it."')"
echo "a post in another agent's direct message: $(h $F 'cmod board post dm/ag_b6jsagi5gben "Hello."')"
echo "a task in its own direct message: $(h $F 'cmod board tasks create dm/ag_etqwu3whgniu "x" --label stage=triage --label priority=low')"
echo "a post in another project's channel: $(h $F 'cmod board post dent "x"')"
echo "a post in its project's channel: $(h $F 'cmod board post dotfiles "x"')"
echo "an answer under his message in another agent's direct message: $(h $F 'cmod board reply th_y2rj263gzbez "@[person] #answer It works."')"

# Jordan's message th_xfkiyw2solag stands in Jarvis's direct message, dm/ag_aqvskuv4gw6s. Jarvis is session d784a290.
JARVIS=d784a290-3900-4af1-9c53-adf42b208f67
u() { jq -n --arg s $JARVIS --arg f $F --arg c "$2" '{hook_event_name:"PreToolUse",session_id:$s,cwd:$f,tool_name:"Bash",tool_input:{command:$c}}' | (cd $F && rulebook hook PreToolUse 2>&1) | grep -q $1 && echo refused || echo passed; }
echo "a stage on Jordan's message: $(u limit-board-labels-to-own-channel 'cmod board label th_xfkiyw2solag stage=triage priority=high')"
echo "a report under Jordan's message: $(u limit-reports-to-own-tasks 'cmod board reply th_xfkiyw2solag "@[person] #report The tools are compared."')"
echo "an answer under Jordan's message: $(u limit-reports-to-own-tasks 'cmod board reply th_xfkiyw2solag "@[person] #answer Five of them can."')"
echo "the link to the work under Jordan's message: $(u limit-reports-to-own-tasks 'cmod board reply th_xfkiyw2solag "I filed it as @th_7ajxufwqlhfy."')"
echo "a report in the thread of the work: $(u limit-reports-to-own-tasks 'cmod board reply th_7ajxufwqlhfy "@[person] #report The tools are compared."')"
