#!/bin/zsh
# A git worktree's channel is its repository's, not its folder's, as th_hpxxq4wqe6je asks.
source "${0:A:h}/run-folder.zsh"
h() { printf '{"hook_event_name":"PreToolUse","session_id":"%s","cwd":"%s","tool_name":"Bash","tool_input":{"command":"%s"}}' "$1" "$2" "$3" | rulebook hook PreToolUse 2>&1 | grep -q "$4" && echo refused || echo passed; }
channel() { bun -e "import { projectChannel } from '$HOME/dotfiles/packages/rulebook/lib/board.ts'; console.log(projectChannel('$1') ?? 'none')"; }
P=${PROJECTS_FOLDER:-$HOME/Developer}
DENT=b0c1aad3-0000-0000-0000-000000000000
T=$(mktemp -d)
trap 'rm -rf $T' EXIT
git -C $T init -q dent && git -C $T/dent commit -q --allow-empty -m init && git -C $T/dent worktree add -q $T/dent/worktrees/development
git -C $T init -q host && git -C $T/host -c protocol.file.allow=always submodule add -q $T/dent vendor/lib 2>/dev/null
echo "plain repository dent: $(channel $T/dent)"
echo "worktree dent/worktrees/development: $(channel $T/dent/worktrees/development)"
echo "folder inside the worktree: $(channel $T/dent/worktrees/development/src)"
echo "submodule host/vendor/lib: $(channel $T/host/vendor/lib)"
echo "dent files in #dent from its worktree: $(h $DENT $P/dent/worktrees/development 'cmod board post dent x' limit-board-filing-to-own-channel)"
echo "dent files in #dent from its root: $(h $DENT $P/dent 'cmod board post dent x' limit-board-filing-to-own-channel)"
echo "dent files in #rulebook from its worktree: $(h $DENT $P/dent/worktrees/development 'cmod board post rulebook x' limit-board-filing-to-own-channel)"
