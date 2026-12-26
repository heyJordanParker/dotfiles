#!/bin/zsh
# Each live started session, with its parent's Stop hook result. Only one that answered, is ready, runs no background work, and holds no Board task refuses its parent.
source "${0:A:h}/run-folder.zsh"
rule=${0:A:h:h}/rules/require-ended-sessions-at-turn-end.ts
cd "${TMPDIR:-/tmp}"
h() { printf '{"hook_event_name":"Stop","session_id":"%s","cwd":"/tmp","last_assistant_message":"Done."}' "$1" | rulebook hook Stop 2>&1 | grep -q require-ended-sessions-at-turn-end && echo refused || echo passed; }
cmod sessions list --running --json | jq -r '.[] | select((.parent // "") != "") | "\(.parent) \(.title | gsub(" "; "_")) \(.lastTurn.reason) \(.process.status) \(.process.hasBackgroundWork) \(.task.message.id // "none")"' |
  while read parent title reason state background task; do
    echo "${title//_/ } (last turn $reason, $state, background work $background, task $task): its parent ${parent:0:8} $(h $parent)"
  done

# A parent with two finished children reads both ids and both titles, and one fix that ends both. A stub cmod serve lists them.
home=$(mktemp -d) && mkdir -p $home/.local/share/cmod
HOME=$home bun -e "
const child = (id, title) => ({ id, title, parent: 'cccccccc-3333-4333-8333-333333333333', isRunning: true, lastTurn: { reason: 'answered' }, process: { status: 'ready' } })
const result = [child('aaaaaaaa-1111-4111-8111-111111111111', 'PHP# engine lane builder'), child('bbbbbbbb-2222-4222-8222-222222222222', 'parser tests')]
const server = Bun.serve({ port: 0, fetch: (request) => Response.json(request.headers.get('authorization') === 'Bearer stub' ? { result } : { error: 'refused' }) })
await Bun.write('$home/.local/share/cmod/serve.json', JSON.stringify({ url: 'ws://127.0.0.1:' + server.port + '/ui', token: 'stub' }))
const { default: rule } = await import('$rule')
const read = (session) => rule.create({ call: { session }, sourceCode: { ast: {} }, report: ({ data }) => console.log(data.sessions + '\n' + data.ends) })
await read('cccccccc-3333-4333-8333-333333333333')
await read('a session with no children')
server.stop(true)
"
rm -r $home
