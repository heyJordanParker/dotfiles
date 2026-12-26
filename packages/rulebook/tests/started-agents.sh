#!/bin/zsh
# An agent another agent started is held by its file, as an agent inside a session is. A stub cmod serve answers who started each session and as which agent, because a call names neither, and counts the questions.
source "${0:A:h}/run-folder.zsh"
home=$(mktemp -d) socket=$(mktemp -d /tmp/started.XXXX) && mkdir -p $home/.local/share/cmod $home/out $home/work/.agents/agents && ln -s ~/.config $home/.config && cd $home/work && git init -q
echo '---\nreadonly: true\n---' > .agents/agents/reader.md
echo '---\ndescription: x\n---' > .agents/agents/builder.md
echo '---\nssh: enabled\n---' > .agents/agents/operator.md
cat > $home/serve.ts <<'S'
import { appendFileSync } from 'node:fs'
const [home] = process.argv.slice(2)
const sessions = { person: {}, agent: { parent: 'p' }, tool: { parent: 'p', openedBy: 'toolu_1' } }
const server = Bun.serve({ port: 0, async fetch(request) {
  const { params: [session] } = await request.json()
  const [starter, agentType] = session.split('-')
  appendFileSync(`${home}/out/${session}.asked`, 'asked\n')
  return Response.json({ result: { ...sessions[starter], agentType } })
} })
await Bun.write(`${home}/.local/share/cmod/serve.json`, JSON.stringify({ url: `ws://127.0.0.1:${server.port}/ui`, token: 'stub' }))
S
bun $home/serve.ts $home & serve=$!
until [[ -s $home/.local/share/cmod/serve.json ]]; do :; done
n=100
r() { # agent, who started it, tool, input
  local id=$2-$1-$((++n))
  {
    printf '{"hook_event_name":"PreToolUse","session_id":"%s","tool_name":"%s","tool_input":%s,"cwd":"%s"}' $id $3 "$4" $PWD |
      HOME=$home TMPDIR=$socket RULEBOOK_STATE_DIR=$home/state RULEBOOK_IDLE_EXIT_MS=5000 rulebook hook PreToolUse > $home/out/$id.said 2>&1
    grep -qE 'block-(writes-by-readonly-agents|ssh-without-access|branch-changes-by-subagents)' $home/out/$id.said && result=refused || result=passed
    echo "$1 started by $2: ${5:-$4}: $result, asked $(cat $home/out/$id.asked 2>/dev/null | wc -l | tr -d ' ')" > $home/out/${id##*-}.line
  } &
}
r reader person Bash '{"command":"git status"}' 'git status'; wait $! # the first call starts the engine
for agent in reader builder operator; do
  for starter in person agent tool; do
    for command in 'touch x' 'ssh host ls' 'git switch main' 'git status'; do r $agent $starter Bash "{\"command\":\"$command\"}" $command; done
  done
done
# A read-only agent reads: each of these is what explorer, researcher, or debugger ran in a real session, or its shape.
for command in 'cd /repo; grep -rn x . | head -5' 'cd /repo && git log --oneline -3 && git tag --contains HEAD' 'test -f x && cat x' 'for f in a b; do echo $f; done' 'cmod board read dotfiles' 'cmod sessions search x' 'gh pr view 1' 'git branch -a --contains HEAD' 'timeout 5 ls' 'ls | xargs wc -l' 'mkdir -p /tmp/s && ls > /tmp/s/list'; do r reader agent Bash "{\"command\":\"$command\"}" $command; done
for command in 'cd /repo; touch x' 'ls | xargs rm -rf' 'timeout 5 rm x' 'cd /repo; mkdir x' 'echo x > a.txt' 'git tag v1' 'git branch -D x' 'cmod sessions end x' 'gh pr merge 1' 'find . -delete' 'sh -c \"rm x\"'; do r reader agent Bash "{\"command\":\"$command\"}" $command; done
for starter in person agent tool; do r reader $starter Write "{\"file_path\":\"$PWD/a.txt\",\"content\":\"x\"}" 'Write a.txt'; done
for job in ${${(v)jobstates##*:*:}%=*}; do [[ $job == $serve ]] || wait $job; done
kill $serve
cat $home/out/*.line
rm -r $home $socket
