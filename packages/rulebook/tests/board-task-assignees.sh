#!/bin/zsh
# A task's assignee may label and complete it in another project's channel, as th_dsrd4w4yblcg asks.
h() { printf '{"hook_event_name":"PreToolUse","session_id":"%s","cwd":"%s","tool_name":"Bash","tool_input":{"command":"%s"}}' "$1" "$2" "$3" | rulebook hook PreToolUse 2>&1 | grep -q "$4" && echo refused || echo passed; }
P=${PROJECTS_FOLDER:-$HOME/Developer}
RULEBOOK=c983968c-a4cc-42a7-8043-6092a9c987f6
CMOD=af4cf5be-c629-4eb3-87ce-995ba7497689
echo "rulebook labels its own parkerlabs task th_dsrd4w4yblcg stage=verify: $(h $RULEBOOK $P/rulebook 'cmod board label th_dsrd4w4yblcg stage=verify' limit-board-labels-to-own-channel)"
echo "cmod labels rulebook's parkerlabs task th_dsrd4w4yblcg: $(h $CMOD $P/cmod 'cmod board label th_dsrd4w4yblcg stage=verify' limit-board-labels-to-own-channel)"
verified=$(cmod board --board verifycheck tasks create verifycheck x --label stage=verify --json | jq -r .task.id)
echo "complete on a thread that holds stage=verify: $(rulebook check --command="cmod board --board verifycheck tasks complete $verified x" 2>&1 | grep -q require-verify-labels-on-completes && echo refused || echo passed)"
echo "complete on th_l6s2yp5z2xar, which holds no stage: $(h $RULEBOOK $P/rulebook 'cmod board tasks complete th_l6s2yp5z2xar x' require-verify-labels-on-completes)"
echo "complete with stage=verify in the same command: $(h $RULEBOOK $P/rulebook 'cmod board label th_l6s2yp5z2xar stage=verify && cmod board tasks complete th_l6s2yp5z2xar x' require-verify-labels-on-completes)"
