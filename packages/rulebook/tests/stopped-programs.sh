#!/bin/zsh
# Starts real programs from commands of their own, wrapped as Claude Code's Bash tool wraps them, and prints what a turn end says about each. A stub cmod serve lists the sessions.
source "${0:A:h}/run-folder.zsh"
home=${0:A:h:h}; rule=$home/rules/require-stopped-programs-at-turn-end.ts
folder=$(mktemp -d); cd $folder; mkdir -p .local/share/cmod
ln -s ${home:h}/zsh/.zshenv .zshenv
cat > empty.ts <<'TS'
import { spawn } from 'node:child_process'
spawn('/bin/sleep', ['602'], { env: {}, stdio: 'ignore' }).unref()
TS
cat > child.ts <<'TS'
import { spawn } from 'node:child_process'
spawn('/bin/sleep', ['603'], { stdio: 'ignore' }).unref()
TS
cat > stub.ts <<'TS'
const project = '/work/shop'
const end = (reason: string) => ({ project, isRunning: false, end: { reason } })
const sessions: Record<string, { isRunning: boolean }> = {
  mine: { project, isRunning: true, process: { jobs: [] } },
  busy: { project, isRunning: true, process: { jobs: [{ type: 'subagent', status: 'running' }] } },
  running: { project, isRunning: true, process: { jobs: [] } },
  ended: end('end'), released: end('release'), idle: end('idle'), quit: end('quit'), lost: end('lost'),
  elsewhere: { project: '/work/other', isRunning: false, end: { reason: 'end' } },
}
const answer = (method: string, id: string) => (method === 'cmod/Sessions.sessions' ? Object.entries(sessions).map(([id, session]) => ({ id, ...session })).filter(({ isRunning }) => isRunning) : (sessions[id] ?? null))
const server = Bun.serve({ port: 0, fetch: async (request) => { const { method, params } = (await request.json()) as { method: string; params: string[] }; return Response.json({ result: answer(method, params[0]!) }) } })
await Bun.write('.local/share/cmod/serve.json', JSON.stringify({ url: `ws://127.0.0.1:${server.port}/ui`, token: 'stub' }))
console.log(process.pid)
TS
cat > end.ts <<'TS'
const { default: rule } = await import(process.env.RULE!)
const found: string[] = []
await rule.create({ call: { session: process.argv[2] }, sourceCode: { ast: {} }, report: ({ data }: any) => found.push(`refused: ${data.programs} | ${data.stops}`) })
console.log((found[0] ?? 'passed').replace(/\b\d{3,}\b(?= sleep| Google| http| \/)/g, 'PID').replace(/kill [\d ]+/, 'kill PIDS'))
process.exitCode = 0
TS
bun=$(whence -p bun)
agent() { env HOME=$folder CLAUDE_CODE_SESSION_ID=$1 python3 -c 'import subprocess,sys; sys.exit(subprocess.run(["/bin/zsh","-c",sys.argv[1]],start_new_session=True).returncode)' "eval ${(qq)2} && pwd -P >| pwd.txt"; }
turn() { HOME=$folder RULE=$rule bun end.ts $1; }
stop() { for id in $(pgrep -f "^(/bin/)?sleep 60[0-9]\$|^tail -f $folder|^$folder/Google Chrome"); do kill $id; done; command rm -rf $folder/.local/state; }
say() { echo "$1: $2"; }
exec 3< <(bun stub.ts); read -u3 stub
trap "stop; kill $stub; cd /; command rm -rf $folder" EXIT TERM

agent mine 'nohup sleep 601 >/dev/null 2>&1 &'
say "a server left by nohup" "$(turn mine)"
say "the same server, read by another session" "$(turn running)"
kill $(pgrep -f '^sleep 601$'); say "after the kill" "$(turn mine)"
agent mine "$bun empty.ts"
say "a server with an emptied environment" "$(turn mine)"
record=$folder/.local/state/agent-leftovers/mine
sed -i.old 's/ 20[0-9][0-9]$/ 1999/' $record; say "its pid with another start time" "$(turn mine)"; stop
agent mine "$bun child.ts"
say "a test run's child that outlives it" "$(turn mine)"
say "the same child while a subagent works" "$(agent busy 'nohup sleep 604 >/dev/null 2>&1 &'; turn busy)"; stop
browser="$folder/Google Chrome for Testing.app/Helpers"; mkdir -p $browser; ln -s /bin/sleep $browser/chrome_crashpad_handler; ln -s /bin/sleep "$browser/Google Chrome for Testing"
agent mine "nohup ${(q)browser}/chrome_crashpad_handler 607 >/dev/null 2>&1 &"
say "a browser's crash handler" "$(turn mine)"
agent mine "nohup ${(qqq)browser}/Google\\ Chrome\\ for\\ Testing 608 >/dev/null 2>&1 &"
say "a browser left running with its crash handler" "$(turn mine)"; stop
exec 4< <(agent mine "echo started; tail -f $folder/child.ts"); read -u4; say "a program whose shell still runs" "$(turn mine)"; stop
sessions=(ended released idle quit lost elsewhere running)
for how in $sessions; do agent $how "nohup sleep 606 >/dev/null 2>&1 &"; done
say "a leftover of each of ${(j:, :)sessions}, read by another session" "$(turn mine)"
for how in $sessions; do { say "$how session's leftover, read by itself" "$(turn $how)" } & done; wait ${${(v)jobstates##*:*:}%%=*}
stop
agent mine true; say "a command that leaves nothing writes a record" "$([[ -e $folder/.local/state/agent-leftovers/mine ]] && echo yes || echo no)"
agent mine 'exit 3'; say "a command that exits 3 exits" $?
