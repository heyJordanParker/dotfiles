#!/bin/zsh
# A task's assignee may label and complete it in another project's channel, as th_dsrd4w4yblcg asks.
h() { printf '{"hook_event_name":"PreToolUse","session_id":"%s","cwd":"%s","tool_name":"Bash","tool_input":{"command":"%s"}}' "$1" "$2" "$3" | rulebook hook PreToolUse 2>&1 | grep -q "$4" && echo refused || echo passed; }
P=${PROJECTS_FOLDER:-$HOME/Developer}
RULEBOOK=c983968c-a4cc-42a7-8043-6092a9c987f6
CMOD=af4cf5be-c629-4eb3-87ce-995ba7497689
echo "rulebook labels its own parkerlabs task th_dsrd4w4yblcg stage=release: $(h $RULEBOOK $P/rulebook 'cmod board label th_dsrd4w4yblcg stage=release' limit-board-labels-to-own-channel)"
echo "cmod labels rulebook's parkerlabs task th_dsrd4w4yblcg: $(h $CMOD $P/cmod 'cmod board label th_dsrd4w4yblcg stage=release' limit-board-labels-to-own-channel)"
echo "complete on th_rljrvq75lydn, which holds stage=release: $(h $RULEBOOK $P/rulebook 'cmod board tasks complete th_rljrvq75lydn x' require-release-labels-on-completes)"
echo "complete on th_l6s2yp5z2xar, which holds no stage: $(h $RULEBOOK $P/rulebook 'cmod board tasks complete th_l6s2yp5z2xar x' require-release-labels-on-completes)"
echo "complete with stage=release in the same command: $(h $RULEBOOK $P/rulebook 'cmod board label th_l6s2yp5z2xar stage=release && cmod board tasks complete th_l6s2yp5z2xar x' require-release-labels-on-completes)"
