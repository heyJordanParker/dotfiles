#!/bin/zsh
# A session never waits on the Board or a session, #th_yy5h65lapv5d. The constructor armed this Monitor at 2026-12-21T00:19Z.
cd "${TMPDIR:-/tmp}"
m() { jq -n --arg c "$1" '{hook_event_name:"PreToolUse",session_id:"aaf8899f-c57b-47f7-b422-cd5d08b4d61a",cwd:"/tmp",tool_name:"Monitor",tool_input:{command:$c,description:"watch",timeout_ms:1800000}}' | rulebook hook PreToolUse 2>&1 | grep -q block-board-waits && echo refused || echo passed; }
c() { rulebook check --command="$1" 2>&1 | grep -q block-board-waits && echo refused || echo passed; }
echo "a Monitor on cmod board inbox --unread: $(m 'while true; do cmod board inbox --unread; sleep 60; done')"
echo "a Monitor on cmod sessions read state: $(m 'while true; do cmod sessions read state 4b1e9c2a --json; sleep 30; done')"
echo "a Monitor on a build log: $(m 'tail -f /tmp/build.log | grep --line-buffered ERROR')"
echo "cmod sessions wait: $(c 'cmod sessions wait 4b1e9c2a')"
echo "cmod board wait: $(c 'cmod board wait 6649fe37-7tm --timeout 10m')"
echo "cmod board inbox follow: $(c 'cmod board inbox follow 6649fe37-7tm')"
