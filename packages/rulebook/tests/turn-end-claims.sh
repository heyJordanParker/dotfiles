#!/bin/zsh
# Each running session that owns a Board thread, with its Stop hook result. After a turn nobody typed, one that holds a claim at verify with no background work is refused, and so is one that holds no claim while it owns a ready unclaimed thread at todo, design, build, or verify.
cd "${TMPDIR:-/tmp}"
tasks=$(cmod board tasks list --limit 500 --json)
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-claims-at-turn-end && echo refused || echo passed; }
cmod sessions list --running --every-project --json | jq -r '.[] | "\(.id) \(.title | gsub(" "; "_"))"' |
  while read session title; do
    owned=$(jq --arg s $session '[.tasks[] | select(.labels.owner == $s)]' <<<$tasks)
    [[ $(jq length <<<$owned) == 0 ]] && continue
    reader=$(CLAUDE_CODE_SESSION_ID=$session cmod board inbox --limit 1 --json | jq -r '.items[0].reader // "none"')
    claims=$(jq --arg r $reader '[.tasks[] | select(.task.claim.actor == $r)] | length' <<<$tasks)
    verify=$(jq -r --arg r $reader '[.tasks[] | select(.task.claim.actor == $r and .labels.stage == "verify") | .id] | join(",")' <<<$tasks)
    background=$(cmod sessions list --running --json | jq -r --arg s $session '.[] | select(.id == $s) | .process.hasBackgroundWork // false')
    waiting=$(jq -r '[.[] | select((.labels.stage | IN("todo", "design", "build", "verify")) and .task.state == "ready" and .task.claim == null) | .id] | join(",")' <<<$owned)
    from=$(cmod sessions read turns $session --last 1 --json | jq -r '.[0].prompt.from.type // "none"')
    echo "${title//_/ } ${session:0:8} (claims $claims, at verify ${verify:-none}, background $background, waiting ${waiting:-none}, last prompt from $from): $(h $session)"
  done
