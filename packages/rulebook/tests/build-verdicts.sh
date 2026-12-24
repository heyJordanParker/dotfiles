#!/bin/zsh
# A thread that went to Jarvis's review moves to build only once Jarvis accepted its latest design, or Jordan answered it. One that never went is its orchestrator's own, #th_tuxluc5eb27w.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
for thread in th_byokqh67xmol th_7qgfmba4nj4q th_tjel3u2ojqvt th_ea3v5vzsmhd2 th_wiwu4i4e445m th_jcln227zw3fc; do
  echo "stage=build on $thread: $(r "cmod board label $thread stage=build && cmod board tasks claim $thread --lease 1h")"
done
echo "a task filed at build: $(r 'cmod board tasks create dotfiles "x" --label stage=build')"
echo "stage=verify on th_byokqh67xmol: $(r 'cmod board label th_byokqh67xmol stage=verify')"
echo "unblock and stage=build on th_ea3v5vzsmhd2: $(r 'cmod board tasks unblock th_ea3v5vzsmhd2 && cmod board label th_ea3v5vzsmhd2 stage=build && cmod board tasks claim th_ea3v5vzsmhd2 --lease 1h')"
echo "stage=build on th_rgrf4ulygkhi, which Jarvis filed and accepted: $(r 'cmod board label th_rgrf4ulygkhi stage=build')"

# A task split from a thread Jordan approved, on a Board of its own. A post with no session id is the person's.
name=splitcheck$$; B=(--board $name)
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board $B "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board $B "$@"; }
person() { env -u CLAUDE_CODE_SESSION_ID cmod board $B "$@"; }
new() { me tasks create $name "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
parent() { local id=$(new 'A Proposal'); [[ $1 == answered ]] && person reply $id 'yes' >/dev/null; me label $id stage=${2:-build} >/dev/null; echo $id; }
split() { $2 tasks create $name "A part"$'\n\n'"Part of: #$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
b() { r "cmod board --board $name label $1 stage=build"; }
approved=$(parent answered)
part=$(split $approved me)
fix=$(new 'A test fails on a busy Mac'); me label $fix stage=design >/dev/null
echo "a fix its orchestrator owns, never handed to review: $(b $fix)"
ux=$(new 'A button moves'); me label $ux stage=review >/dev/null
echo "a UX change at review with no verdict: $(b $ux)"
me label $ux stage=design >/dev/null
echo "the same UX change taken back to design before its verdict: $(b $ux)"
echo "a task split from an approved thread: $(b $part)"
echo "a task another agent filed as a part of the approved thread: $(b $(split $approved other))"
echo "a part of a thread that never went to review: $(b $(split $(parent silent) me))"
echo "a part of a thread still at design, which never went to review: $(b $(split $(parent answered design) me))"
me label $part stage=review >/dev/null; other label $part verdict=rejected >/dev/null
echo "a split task whose own design was rejected: $(b $part)"

# A part of a design Jarvis accepted, while its parent still waits on Jordan for something else, #th_ny5prtnxpv6h.
judged() { local id=$(new 'A design'); me label $id stage=review >/dev/null; ${2:-other} label $id verdict=$1 >/dev/null; echo $id; }
sound=$(judged accepted)
echo "a part of an accepted design: $(b $(split $sound me))"
echo "a task its builder filed as a part of the accepted design: $(b $(split $sound other))"
echo "a part of a rejected design: $(b $(split $(judged rejected) me))"
at_sign=$(me tasks create $name "A part"$'\n\n'"Part of: @$(judged rejected)" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id)
echo "a part that names its rejected design with an at sign: $(b $at_sign)"
overruled=$(judged rejected); person reply $overruled 'Build it.' >/dev/null
echo "a part of a rejected design Jordan then answered: $(b $(split $overruled me))"
echo "a part of a design its owner accepted: $(b $(split $(judged accepted me) me))"
returned=$(judged accepted); me label $returned stage=design >/dev/null
echo "a part of an accepted design that went back to design: $(b $(split $returned me))"

# The reviewer of another agent's design sends its work back, #th_al4ahwktt4zf.
owner=11111111-1111-4111-8111-111111111111; reviewer=22222222-2222-4222-8222-222222222222; third=33333333-3333-4333-8333-333333333333
as() { (cd /tmp && jq -nc --arg s $1 --arg c "cmod board --board $name label $2 stage=build" '{hook_event_name:"PreToolUse",session_id:$s,tool_name:"Bash",tool_input:{command:$c},cwd:"/tmp"}' | CLAUDE_CODE_SESSION_ID=$1 rulebook hook PreToolUse 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
checked=$(new 'A design another agent accepted'); me label $checked stage=review >/dev/null; other label $checked verdict=accepted >/dev/null; me label $checked stage=build >/dev/null; me label $checked stage=verify >/dev/null
me reply $checked "@[person+$reviewer] The Proof is up." >/dev/null;
echo "its reviewer sends it from verify back to build: $(as $reviewer $checked)"
echo "its owner sends it back: $(as $owner $checked)"
self=$(new 'A design its owner accepted'); me label $self stage=review >/dev/null; me label $self verdict=accepted >/dev/null
echo "the owner builds on a verdict it gave itself: $(as $owner $self)"
echo "a third agent builds on that verdict: $(as $third $self)"
