#!/bin/zsh
# Moving a thread to build passes only from a design Jarvis accepted after its latest design, or after Jordan answered it.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
for thread in th_byokqh67xmol th_7qgfmba4nj4q th_tjel3u2ojqvt th_ea3v5vzsmhd2 th_wiwu4i4e445m th_jcln227zw3fc; do
  echo "stage=build on $thread: $(r "cmod board label $thread stage=build && cmod board tasks claim $thread --lease 1h")"
done
echo "a task filed at build: $(r 'cmod board tasks create dotfiles "x" --label stage=build')"
echo "stage=verify on th_byokqh67xmol: $(r 'cmod board label th_byokqh67xmol stage=verify')"
echo "unblock and stage=build on th_ea3v5vzsmhd2: $(r 'cmod board tasks unblock th_ea3v5vzsmhd2 && cmod board label th_ea3v5vzsmhd2 stage=build && cmod board tasks claim th_ea3v5vzsmhd2 --lease 1h')"
echo "stage=build on th_rgrf4ulygkhi, which Jarvis filed and accepted: $(r 'cmod board label th_rgrf4ulygkhi stage=build')"

# A task split from a thread Jordan approved, on a Board of its own. A post with no session id is the person's.
B=(--board splitcheck)
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board $B "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board $B "$@"; }
person() { env -u CLAUDE_CODE_SESSION_ID cmod board $B "$@"; }
new() { me tasks create splitcheck "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
parent() { local id=$(new 'A Proposal'); [[ $1 == answered ]] && person reply $id 'yes' >/dev/null; me label $id stage=${2:-build} >/dev/null; echo $id; }
split() { $2 tasks create splitcheck "A part"$'\n\n'"Part of: #$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
b() { r "cmod board --board splitcheck label $1 stage=build"; }
approved=$(parent answered)
part=$(split $approved me)
echo "a task split from an approved thread: $(b $part)"
echo "a task that only names the approved thread: $(b $(new "Like #$approved"))"
echo "a task another agent filed as a part of the approved thread: $(b $(split $approved other))"
echo "a task split from a thread Jordan never answered: $(b $(split $(parent silent) me))"
echo "a task split from a thread still at design: $(b $(split $(parent answered design) me))"
me label $part stage=review >/dev/null; other label $part verdict=rejected >/dev/null
echo "a split task whose own design was rejected: $(b $part)"

# A part of a design Jarvis accepted, while its parent still waits on Jordan for something else, #th_ny5prtnxpv6h.
judged() { local id=$(new 'A design'); me label $id stage=review >/dev/null; ${2:-other} label $id verdict=$1 >/dev/null; echo $id; }
sound=$(judged accepted)
echo "a part of an accepted design: $(b $(split $sound me))"
echo "a task that only names the accepted design: $(b $(new "Like #$sound"))"
echo "a task its builder filed as a part of the accepted design: $(b $(split $sound other))"
echo "a part of a rejected design: $(b $(split $(judged rejected) me))"
overruled=$(judged rejected); person reply $overruled 'Build it.' >/dev/null
echo "a part of a rejected design Jordan then answered: $(b $(split $overruled me))"
echo "a part of a design its owner accepted: $(b $(split $(judged accepted me) me))"
unnamed=$(me tasks create splitcheck "A part whose owner forgot the line" --for 22222222-2222-4222-8222-222222222222 --json | jq -r .task.id)
echo "a part its owner filed without the line: $(b $unnamed)"
other edit $unnamed "A part whose owner forgot the line"$'\n\n'"Part of: #$sound" >/dev/null
echo "the same part once its builder added the line: $(b $unnamed)"
returned=$(judged accepted); me label $returned stage=design >/dev/null
echo "a part of an accepted design that went back to design: $(b $(split $returned me))"

# The reviewer of another agent's design sends its work back, #th_al4ahwktt4zf.
owner=11111111-1111-4111-8111-111111111111; reviewer=22222222-2222-4222-8222-222222222222; third=33333333-3333-4333-8333-333333333333
as() { (cd /tmp && jq -nc --arg s $1 --arg c "cmod board --board splitcheck label $2 stage=build" '{hook_event_name:"PreToolUse",session_id:$s,tool_name:"Bash",tool_input:{command:$c},cwd:"/tmp"}' | CLAUDE_CODE_SESSION_ID=$1 rulebook hook PreToolUse 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
checked=$(new 'A design another agent accepted'); me label $checked stage=review >/dev/null; other label $checked verdict=accepted >/dev/null; me label $checked stage=build >/dev/null; me label $checked stage=verify >/dev/null
me reply $checked "@[person+$reviewer] The Proof is up." >/dev/null;
echo "its reviewer sends it from verify back to build: $(as $reviewer $checked)"
echo "its owner sends it back: $(as $owner $checked)"
self=$(new 'A design its owner accepted'); me label $self stage=review >/dev/null; me label $self verdict=accepted >/dev/null
echo "the owner builds on a verdict it gave itself: $(as $owner $self)"
echo "a third agent builds on that verdict: $(as $third $self)"

# A release moves to build once every thread its first post lists under "Ships:" is approved and complete.
finish() { me tasks claim $1 >/dev/null; me tasks complete $1 'done' >/dev/null; }
accepted() { local id=$(new "$1"); me label $id stage=review >/dev/null; other label $id verdict=accepted >/dev/null; echo $id; }
release() { new "Release x 1.0.0"$'\n\n'"$1"; }
named() { (cd /tmp && rulebook check --command="cmod board --board splitcheck label $1 stage=build" 2>&1) | tr -s '[:space:]' ' '; }
fixed=$(accepted 'A fix'); me label $fixed stage=build >/dev/null; me label $fixed stage=verify >/dev/null; finish $fixed
checking=$(accepted 'A fix still being checked'); me label $checking stage=build >/dev/null; me label $checking stage=verify >/dev/null
unbuilt=$(accepted 'A fix that skipped build'); me label $unbuilt stage=verify >/dev/null; finish $unbuilt
designing=$(new 'A fix at design'); me label $designing stage=design >/dev/null
unjudged=$(new 'A fix with no verdict'); me label $unjudged stage=verify >/dev/null; finish $unjudged
rejected=$(accepted 'A fix rejected after its build'); me label $rejected stage=build >/dev/null; other label $rejected verdict=rejected >/dev/null
approved=$(parent answered)
done_part=$(split $approved me); me label $done_part stage=build >/dev/null
finish $done_part
unchecked=$(release "Ships: #$checking")
echo "a release of one accepted thread that is not complete: $(b $unchecked)"
[[ $(named $unchecked) == *"#$checking is not complete"* ]] && echo "its refusal says the thread is not complete: yes" || echo "its refusal says the thread is not complete: no"
echo "a release of one accepted and completed thread: $(b $(release "Ships: #$fixed"))"
echo "a release of an accepted thread and a completed part of an approved one: $(b $(release "Ships: #$fixed, #$done_part"))"
echo "a release that lists its threads below the line: $(b $(release "Ships:"$'\n'"- #$fixed"$'\n'"- #$unbuilt"))"
echo "a release of an accepted thread that never moved to build: $(b $(release "Ships: #$unbuilt"))"
mixed=$(release "Ships:"$'\n'"- #$fixed"$'\n'"- #$designing")
echo "a release of an accepted thread and one still at design: $(b $mixed)"
said=$(named $mixed)
[[ $said == *$designing* && $said != *$fixed* ]] && echo "its refusal names the one at design only: yes" || echo "its refusal names the one at design only: no"
echo "a release of a thread that went to verify with no verdict: $(b $(release "Ships: #$unjudged"))"
echo "a release of a thread rejected after its build: $(b $(release "Ships: #$rejected"))"
person reply $rejected 'Ship it.' >/dev/null; me label $rejected stage=verify >/dev/null; finish $rejected
echo "a release of a thread rejected after its build that Jordan then answered: $(b $(release "Ships: #$rejected"))"
none=$(release "Ships: the newest fixes")
echo "a release that lists no thread: $(b $none)"
echo "a release with no Ships line that names an accepted thread: $(b $(release "It ships #$fixed"))"
[[ $(named $none) == *'Ships:'* ]] && echo "the refusal asks for the list: yes" || echo "the refusal asks for the list: no"
own=$(release "Ships: #$fixed"); me label $own stage=review >/dev/null; other label $own verdict=rejected >/dev/null
echo "a release that was itself rejected: $(b $own)"
