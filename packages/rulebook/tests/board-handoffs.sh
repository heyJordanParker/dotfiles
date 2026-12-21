#!/bin/zsh
# A handoff wakes the session that acts next, #th_e4qxuxkbsteo. th_exfqymg2bhht's last dotfiles post names no one, and th_e4qxuxkbsteo's Plan v3 @mentions Jarvis.
cd "${TMPDIR:-/tmp}"
me=aaf8899f-c57b-47f7-b422-cd5d08b4d61a
h() { jq -n --arg s $me --arg c "$1" '{hook_event_name:"PreToolUse",session_id:$s,cwd:"/tmp",tool_name:"Bash",tool_input:{command:$c}}' | rulebook hook PreToolUse 2>&1 | grep -q "$2" && echo refused || echo passed; }
b=require-mentions-on-board-blocks
echo "a block reason with @[person+...]: $(h 'cmod board tasks block th_exfqymg2bhht "Review of #th_exfqymg2bhht-2glbpj, @[person+d784a290-3900-4af1-9c53-adf42b208f67]" --kind parkerlabs' $b)"
echo "a block reason with @d784a290: $(h 'cmod board tasks block th_exfqymg2bhht "Review, @d784a290" --kind parkerlabs' $b)"
echo "a block after a post that names no one: $(h 'cmod board tasks block th_exfqymg2bhht "Review of #th_exfqymg2bhht-2glbpj" --kind parkerlabs' $b)"
echo "a block after a post that @mentions: $(h 'cmod board tasks block th_e4qxuxkbsteo "Review of #th_e4qxuxkbsteo-2hdkpj" --kind parkerlabs' $b)"
echo "a block on a third party: $(h 'cmod board tasks block th_exfqymg2bhht "waits on run 123" --kind github' $b)"
