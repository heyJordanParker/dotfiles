#!/bin/zsh
# Each live started session, with its parent's Stop hook result. Only one that answered, is ready, runs no background work, and holds no Board task refuses its parent.
rule=${0:A:h:h}/rules/require-ended-sessions-at-turn-end.ts
cd "${TMPDIR:-/tmp}"
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-ended-sessions-at-turn-end && echo refused || echo passed; }
cmod sessions list --running --json | jq -r '.[] | select((.parent // "") != "") | "\(.parent) \(.title | gsub(" "; "_")) \(.lastTurn.reason) \(.process.status) \(.process.hasBackgroundWork) \(.task.message.id // "none")"' |
  while read parent title reason state background task; do
    echo "${title//_/ } (last turn $reason, $state, background work $background, task $task): its parent ${parent:0:8} $(h $parent)"
  done

# A parent with two finished children reads both ids and both titles, and one fix that ends both. A stub cmod lists them.
stub=$(mktemp -d) && cat > $stub/cmod <<'STUB'
#!/bin/sh
echo '[{"id":"aaaaaaaa-1111-4111-8111-111111111111","title":"PHP# engine lane builder","parent":"cccccccc-3333-4333-8333-333333333333","isRunning":true,"lastTurn":{"reason":"answered"},"process":{"status":"ready"}},{"id":"bbbbbbbb-2222-4222-8222-222222222222","title":"parser tests","parent":"cccccccc-3333-4333-8333-333333333333","isRunning":true,"lastTurn":{"reason":"answered"},"process":{"status":"ready"}}]'
STUB
chmod +x $stub/cmod
PATH="$stub:$PATH" bun -e "const { default: rule } = await import('$rule'); rule.create({ call: { session: 'cccccccc-3333-4333-8333-333333333333' }, sourceCode: { ast: {} }, report: ({ data }) => console.log(data.sessions + '\n' + data.ends) })"
