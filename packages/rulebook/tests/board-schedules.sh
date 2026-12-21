#!/bin/zsh
# A repeating schedule goes only on a thread the session owns: the one it is assigned, or the one it started. aaf8899f started and owns th_e4qxuxkbsteo, and dent owns th_byokqh67xmol.
h() { jq -n --arg s aaf8899f-c57b-47f7-b422-cd5d08b4d61a --arg c "$1" '{hook_event_name:"PreToolUse",session_id:$s,cwd:"/tmp",tool_name:"Bash",tool_input:{command:$c}}' | (cd /tmp && rulebook hook PreToolUse 2>&1) | grep -q limit-board-schedules-to-own-threads && echo refused || echo passed; }
echo "a repeating schedule on a thread I started: $(h 'cmod board schedule th_e4qxuxkbsteo --every 30m "x"')"
echo "a repeating schedule on dent's thread: $(h 'cmod board schedule th_byokqh67xmol --every 30m "x"')"
