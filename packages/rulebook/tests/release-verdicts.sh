#!/bin/zsh
# A release moves to build once every thread its first post lists under "Ships:" is approved and complete, on a Board of its own.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
name=shipcheck$$; B=(--board $name)
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board $B "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board $B "$@"; }
person() { env -u CLAUDE_CODE_SESSION_ID cmod board $B "$@"; }
new() { me tasks create $name "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
parent() { local id=$(new 'A Proposal'); [[ $1 == answered ]] && person reply $id 'yes' >/dev/null; me label $id stage=${2:-build} >/dev/null; echo $id; }
split() { $2 tasks create $name "A part"$'\n\n'"Part of: #$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
b() { r "cmod board --board $name label $1 stage=build"; }
finish() { me tasks claim $1 >/dev/null; me tasks complete $1 'done' >/dev/null; }
accepted() { local id=$(new "$1"); me label $id stage=review >/dev/null; other label $id verdict=accepted >/dev/null; echo $id; }
release() { new "Release x 1.0.0"$'\n\n'"$1"; }
named() { (cd /tmp && rulebook check --command="cmod board --board $name label $1 stage=build" 2>&1) | tr -s '[:space:]' ' '; }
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
[[ $(named $unchecked) == *"@$checking is not complete"* ]] && echo "its refusal says the thread is not complete: yes" || echo "its refusal says the thread is not complete: no"
echo "a release of one accepted and completed thread: $(b $(release "Ships: #$fixed"))"
echo "a release of an accepted thread and a completed part of an approved one: $(b $(release "Ships: #$fixed, #$done_part"))"
echo "a release that lists its threads below the line: $(b $(release "Ships:"$'\n'"- #$fixed"$'\n'"- #$unbuilt"))"
echo "a release of an accepted thread that never moved to build: $(b $(release "Ships: #$unbuilt"))"
mixed=$(release "Ships:"$'\n'"- #$fixed"$'\n'"- #$designing")
echo "a release of an accepted thread and one still at design: $(b $mixed)"
said=$(named $mixed)
[[ $said == *$designing* && $said != *$fixed* ]] && echo "its refusal names the one at design only: yes" || echo "its refusal names the one at design only: no"
echo "a release of a finished fix its orchestrator owned, which never went to review: $(b $(release "Ships: #$unjudged"))"
echo "a release of a thread rejected after its build: $(b $(release "Ships: #$rejected"))"
person reply $rejected 'Ship it.' >/dev/null; me label $rejected stage=verify >/dev/null; finish $rejected
echo "a release of a thread rejected after its build that Jordan then answered: $(b $(release "Ships: #$rejected"))"
none=$(release "Ships: the newest fixes")
echo "a release that lists no thread: $(b $none)"
echo "a release with no Ships line, which the check on publishing refuses: $(b $(release "It ships #$fixed"))"
[[ $(named $none) == *'Ships:'* ]] && echo "the refusal asks for the list: yes" || echo "the refusal asks for the list: no"
own=$(release "Ships: #$fixed"); me label $own stage=review >/dev/null; other label $own verdict=rejected >/dev/null
echo "a release that was itself rejected: $(b $own)"
echo "a release that lists an unapproved thread with an at sign: $(b $(release "Ships: @$designing"))"
echo "a release that lists a completed thread with an at sign: $(b $(release "Ships: @$fixed"))"
