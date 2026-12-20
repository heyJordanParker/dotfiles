#!/bin/zsh
# Board work stays in the session that holds it, th_6l6ccfhxmqfi: constructor handed its rounds to 64 sessions and Subagents.
cd "${TMPDIR:-/tmp}"
S=aaf8899f-c57b-47f7-b422-cd5d08b4d61a
h() { jq -nc --arg s $S --arg t "$1" --arg k "$2" --arg v "$3" '{hook_event_name:"PreToolUse",session_id:$s,cwd:"/tmp",tool_name:$t,tool_input:{($k):$v}}' | rulebook hook PreToolUse 2>&1 | grep -q block-board-work-in-dispatches && echo refused || echo passed; }
echo "a Subagent told to run /plan-work step 2: $(h Agent prompt 'Run /plan-work step 2 on the cmod channel.')"
echo "a session started to label threads: $(h Bash command 'cmod sessions start "Label each todo thread with cmod board label." --title labeler')"
echo "a builder brief that replies in its thread: $(h Bash command 'cmod sessions start "Build th_abcdefgh1234 as its body says, and post your Evidence with cmod board reply." --title builder')"
echo "a Subagent that researches the triage tick: $(h Agent prompt 'Find why the triage tick misses its wake.')"
echo "create-orchestrator's start prompt: $(h Bash command "cmod sessions start \"You are dotfiles's orchestrator. Run orchestrator.md yourself, in this session.\" --agent-type dotfiles-orchestrator --title dotfiles-orchestrator --cwd /tmp")"
echo "/board's start line, then its tasks assign: $(h Bash command 'cmod sessions start "Fix it. Your Board thread is th_abcdefgh1234. Post your report there with /board, and @mention aaf8899f in it." && cmod board tasks assign th_abcdefgh1234 person+x')"
