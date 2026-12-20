#!/bin/zsh
# Each live started session, with its parent's Stop hook result. Only one that answered, is ready, runs no background work, and holds no Board task refuses its parent.
cd "${TMPDIR:-/tmp}"
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-ended-sessions-at-turn-end && echo refused || echo passed; }
cmod sessions list --running --json | jq -r '.[] | select((.parent // "") != "") | "\(.parent) \(.title | gsub(" "; "_")) \(.lastTurn.reason) \(.process.status) \(.process.hasBackgroundWork) \(.task.message.id // "none")"' |
  while read parent title reason state background task; do
    echo "${title//_/ } (last turn $reason, $state, background work $background, task $task): its parent ${parent:0:8} $(h $parent)"
  done
