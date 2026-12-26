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
JARVIS=$(cmod sessions list --every-project --running --json | jq -r '.. | objects | select(.id? | strings | startswith("d784a290")) | .id' | head -1)
l() { jq -n --arg s $1 --arg f $F '{hook_event_name:"PreToolUse",session_id:$s,cwd:$f,tool_name:"Bash",tool_input:{command:"cmod board label th_xfkiyw2solag stage=triage priority=high"}}' | (cd $F && rulebook hook PreToolUse 2>&1) | grep -q limit-board-labels-to-own-channel && echo refused || echo passed; }
echo "a stage on Jordan's message in its own direct message: $(l $JARVIS)"
echo "a stage on Jordan's message in another agent's direct message: $(l aaf8899f-c57b-47f7-b422-cd5d08b4d61a)"
