#!/bin/zsh
# A thread that waits for somebody else holds no due, #th_j54f6fx5tnie.
cd "${0:A:h}"
source ./own-board.zsh
A=11111111-1111-4111-8111-111111111111 B=22222222-2222-4222-8222-222222222222
me() { CLAUDE_CODE_SESSION_ID=$A cmod board "$@"; }
new() { me tasks create dotfiles 'A list' --label stage=build --label priority=low ${1:+--label} $1 --for $A --json | jq -r .task.id; }
due=$(new due=2026-12-24T20:00Z) other=$(new due=2026-12-24T20:00Z) none=$(new)
failed=0
c() { # <wanted> <name> <command> [<session>]
  local got=passed
  jq -nc --arg s ${4:-$A} --arg c "$3" --arg d $PWD '{hook_event_name: "PreToolUse", session_id: $s, cwd: $d, tool_name: "Bash", tool_input: {command: $c}}' |
    rulebook hook PreToolUse 2>&1 | grep -q block-dues-on-blocked-threads && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || { echo "FAILED  $2, got $got"; failed=1; }
}
c refused "a block on a thread" "cmod board tasks block $due --by $none"
c refused "a block on a command" "cmod board tasks block '#$due' --by-check 'true'"
c refused "a block on a thread in a variable" "t=$due; cmod board tasks block \$t --by $none"
c refused "a question to Jordan" "cmod board reply $due '@[person] #question Which one?'"
c refused "a block after another thread's due came off" "cmod board label $other --unset due && cmod board tasks block $due --by $none"
c passed "a block that takes the due off first" "cmod board label $due --unset due && cmod board tasks block $due --by $none"
c passed "a question that takes the due off first" "cmod board label $due --unset due && cmod board reply $due '@[person] #question Which one?'"
c passed "a block of a thread with no due" "cmod board tasks block $none --by $due"
c passed "an unblock" "cmod board tasks unblock $due"
c passed "a report to Jordan" "cmod board reply $due '@[person] #report It works.'"
c passed "a reply to an agent" "cmod board reply $due '@[person+$B] Which one?'"
c passed "a question to Jordan in another agent's thread" "cmod board reply $due '@[person] #question Which one?'" $B
me label $due --unset due >/dev/null && me tasks block $due --by $none >/dev/null
[[ $(me read $due --json | jq -c '[(.message.task.blockedBy | length), .message.labels.due]') == '[1,null]' ]] && echo "ok      the blocked thread holds no due" || { echo "FAILED  the blocked thread holds no due"; failed=1; }
exit $failed
