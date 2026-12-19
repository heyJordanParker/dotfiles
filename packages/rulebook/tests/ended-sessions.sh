#!/bin/zsh
# A session that started another, which answered and still runs, ends that one before its turn ends.
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-ended-sessions-at-turn-end && echo refused || echo passed; }
answered=$(cmod sessions list --running --json | jq -r '[.[] | select(.lastTurn.reason == "answered" and (.parent // "") != "") | .parent] | unique | .[]')
idle=$(cmod sessions list --running --json | jq -r --arg a "$answered" '[.[] | select(.id as $i | ($a | contains($i)) | not) | .id] | .[0]')
for parent in ${(f)answered}; do
  echo "${parent:0:8}, whose started session answered and runs: $(h $parent)"
done
echo "${idle:0:8}, with no started session that answered: $(h $idle)"
