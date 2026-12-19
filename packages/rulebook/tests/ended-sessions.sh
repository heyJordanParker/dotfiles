#!/bin/zsh
# Each live started session, with its parent's Stop hook result. Only one that answered, is ready, and runs no background work refuses its parent.
cd "${TMPDIR:-/tmp}"
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-ended-sessions-at-turn-end && echo refused || echo passed; }
cmod sessions list --running --json | jq -r '.[] | select((.parent // "") != "") | "\(.parent) \(.title | gsub(" "; "_")) \(.lastTurn.reason) \(.process.status) \(.process.hasBackgroundWork)"' |
  while read parent title reason state background; do
    echo "${title//_/ } (last turn $reason, $state, background work $background): its parent ${parent:0:8} $(h $parent)"
  done
