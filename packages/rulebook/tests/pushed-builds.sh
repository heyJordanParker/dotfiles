#!/bin/zsh
# The development branch takes only a thread's own branch, once its orchestrator accepted the proof after its last commit, #th_p3qfeemcexs3.
source "${0:A:h}/run-folder.zsh"
set -u
source "${0:A:h}/own-board.zsh"
ROOT=$(mktemp -d); REPO=$ROOT/cmod-web-ui
builder() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board "$@"; }
orchestrator() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board "$@"; }
new() { orchestrator tasks create ${REPO:t} "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
g() { git -C $REPO -c user.name=t -c user.email=t@t "$@"; }
change() { mkdir -p $REPO/${1:h}; echo x >> $REPO/$1; g add -A; g commit -qm "fix: $1" --date=${2:-2026-01-01T00:00:00Z}; }
later=2099-01-01T00:00:00Z
branch() { g switch -qc $1 origin/main; }
r() { local said=$(cd $REPO && HOME=$known rulebook check --command="$1" 2>&1); [[ $said == *require-accepted-proofs-behind-pushes* ]] && echo "refused, ${${${said#*behind-pushes}%%$'\n'*}## #}" | sed -E 's/th_[a-z0-9]{12}/<thread>/g' || echo passed; }

# cmod knows these two sessions and their roles, as it does on the computer they run on. A test has no real sessions, so a
# server between the check and the Board answers for them.
known=$ROOT/known; mkdir -p $known/.local/share/cmod; ln -s $HOME/.config $known/.config
cat > $ROOT/known.ts <<'TS'
const board = JSON.parse(await Bun.file(`${process.env.HOME}/.local/share/cmod/serve.json`).text())
const roles = JSON.parse(process.argv[2]!)
const server = Bun.serve({ port: 0, fetch: async (request) => {
  const body = await request.text()
  const { method, params } = JSON.parse(body)
  if (method === 'cmod/Sessions.session') return Response.json({ result: roles[params[0]] ? { roles: [{ name: roles[params[0]] }] } : null })
  return fetch(new URL('/rpc', board.url.replace(/^ws/, 'http')), { method: 'POST', headers: { authorization: `Bearer ${board.token}` }, body })
} })
await Bun.write(process.argv[3]!, JSON.stringify({ url: `ws://127.0.0.1:${server.port}/ui`, token: 'known' }))
console.log(process.pid)
TS
agent() { $1 tasks create cmod-web-ui hello --json | jq -r '.task.task.by' | sed 's/^person+//'; }
exec 3< <(bun $ROOT/known.ts "{\"$(agent builder)\":\"builder\",\"$(agent orchestrator)\":\"orchestrator\"}" $known/.local/share/cmod/serve.json); read -u3 server
git init -q -b main $REPO; git init -q --bare $ROOT/origin.git; g remote add origin $ROOT/origin.git
change start.ts; g tag v1.0.0; g push -q origin main; g remote set-head origin main

echo "a push with nothing new: $(r 'git push origin main')"
change loose.ts; echo "a commit made on the development branch: $(r 'git push origin HEAD:main')"
echo "the same, as a plain push: $(r 'git push')"
g switch -qc lane; echo "from a branch named after a lane: $(r 'git push origin lane:main')"
echo "a commit and its push in one command: $(r 'git commit -qam more && git push origin HEAD:main')"
g branch -qf main origin/main

badge=$(new 'A red number'); branch $badge; change badge.ts; builder label $badge stage=build >/dev/null
echo "a thread at build, to its own branch: $(r "git push origin $badge")"
echo "a thread at build: $(r "git push origin $badge:main")"
echo "a branch this clone lacks: $(r 'git push origin th_abc123def456:main')"
builder label $badge stage=verify >/dev/null; echo "at verify with no verdict: $(r "git push origin $badge:main")"
builder label $badge verdict=accepted >/dev/null; echo "accepted by its builder: $(r "git push origin $badge:main")"
orchestrator label $badge verdict=rejected >/dev/null; echo "sent back by its orchestrator: $(r "git push origin $badge:main")"
orchestrator label $badge verdict=accepted >/dev/null; echo "accepted by its orchestrator: $(r "git push origin $badge:main")"
echo "the same, with its branch checked out: $(r 'git push origin HEAD:main')"
echo "the same, once the fetch and the rebase ran in the command: $(r "git fetch origin && git rebase origin/main && git push origin $badge:main")"
echo "the same, merged into the development branch in the command: $(r "git switch main && git merge --ff-only $badge && git push origin main")"
g switch -q main; change other.ts; g push -q origin main; g switch -q $badge; g rebase -q origin/main
echo "after a rebase on newer work: $(r "git push origin $badge:main")"
change late.ts $later; echo "with a commit written after the accept: $(r "git push origin $badge:main")"
g commit -q --amend --no-edit --date=2026-01-01T00:00:00Z; orchestrator label $badge verdict=accepted >/dev/null; echo "accepted again: $(r "git push origin $badge:main")"

one=$(new 'One'); two=$(new 'Two'); branch $two; echo x > $REPO/one.ts; g add -A; g commit -qm "fix: one" -m "Part of @$one" --date=2026-01-01T00:00:00Z; change two.ts
builder label $one stage=verify >/dev/null; orchestrator label $two stage=verify verdict=accepted >/dev/null
echo "a branch that holds a commit of another thread, not accepted: $(r "git push origin $two:main")"
orchestrator label $one verdict=accepted >/dev/null; echo "the same, once that thread is accepted: $(r "git push origin $two:main")"
g switch -q main; echo x > $REPO/named.ts; g add -A; g commit -qm "fix: named" -m "Part of @$one" --date=2026-01-01T00:00:00Z
echo "a commit on the development branch that names an accepted thread: $(r 'git push origin main')"
g switch -q lane; g branch -qf main origin/main

old=$(new 'A design accepted'); orchestrator label $old stage=review verdict=accepted >/dev/null; branch $old; change old.ts $later; builder label $old stage=verify >/dev/null
echo "only its design accepted, before the build: $(r "git push origin $old:main")"

# A project that releases with a program of its own asks board-check there, and no thread takes that out.
calls() { mkdir -p $REPO/bin; print -l "$2" "ship it" > $REPO/bin/$1; g add -A; g commit -qm "chore: $1" --date=2026-01-01T00:00:00Z; }
ready() { builder label $1 stage=verify >/dev/null; orchestrator label $1 verdict=accepted >/dev/null; r "git push origin $1:main"; }
g switch -q main; calls release 'board-check release HEAD'; g push -q origin main
gone=$(new 'A release that asks nothing'); branch $gone; calls release 'echo'; echo "a release program that stops asking: $(ready $gone)"
quiet=$(new 'A new release program'); branch $quiet; g rm -q bin/release; calls ship 'echo'; echo "a new one in its place that doesn't ask: $(ready $quiet)"
named=$(new 'A renamed release program'); branch $named; mkdir -p $REPO/tools; g mv bin/release tools/ship; g commit -qm 'chore: rename' --date=2026-01-01T00:00:00Z; echo "one that is renamed: $(ready $named)"
g switch -q main

mv $REPO $ROOT/php-sharp; REPO=$ROOT/php-sharp
row=$(new 'A faster row'); branch $row; change row.rs; g push -q origin HEAD:refs/heads/land/$row-0.1.1-$(g rev-parse --short=11 HEAD); builder label $row stage=verify >/dev/null
merge() { echo "gh api --method POST 'repos/{owner}/{repo}/merges' -f base=${2:-main} -f head=$1 -f commit_message='fix: a row'"; }
land=land/$row-0.1.1-$(g rev-parse --short=11 HEAD)
echo "GitHub's merge call with no verdict: $(r "$(merge $land)")"
echo "the same, by its commit: $(r "$(merge $(g rev-parse HEAD))")"
echo "GitHub's merge call into another branch: $(r "$(merge $land staging)")"
orchestrator label $row verdict=accepted >/dev/null
echo "GitHub's merge call, accepted: $(r "$(merge $land)")"
g switch -q lane; g tag -d v1.0.0 >/dev/null; echo "a project that releases no versions: $(r 'git push origin lane:main')"; g tag v1.0.0
mv $REPO $ROOT/unlisted; REPO=$ROOT/unlisted
echo "a project with no channel on the Board: $(r 'git push origin lane:main')"
kill $server
rm -rf $ROOT
