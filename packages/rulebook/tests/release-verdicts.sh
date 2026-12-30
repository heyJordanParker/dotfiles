#!/bin/zsh
# A release moves to build once every thread labeled with its version is approved and complete, on a Board of its own, #th_j4vpg4fdrkxi.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
source "${0:A:h}/own-board.zsh"; name=shipcheck
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board "$@"; }
new() { me tasks create $name "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
b() { r "cmod board label $1 stage=build"; }
finish() { me tasks claim $1 >/dev/null; me tasks complete $1 'done' >/dev/null; }
accepted() { local id=$(new "$1"); me label $id stage=review >/dev/null; jordan_replies $id 'Yes.'; echo $id; }
of() { me label $2 release=$1 >/dev/null; }
release() { new "Release x $1"; }
named() { (cd /tmp && rulebook check --command="cmod board label $1 stage=build" 2>&1) | tr -s '[:space:]' ' '; }
fixed=$(accepted 'A fix'); me label $fixed stage=build >/dev/null; me label $fixed stage=verify >/dev/null; finish $fixed; of 1.0.0 $fixed
unchecked=$(release 1.0.1); checking=$(accepted 'A fix still being checked'); me label $checking stage=build >/dev/null; me label $checking stage=verify >/dev/null; of 1.0.1 $checking
echo "a release of one accepted thread that is not complete: $(b $unchecked)"
[[ $(named $unchecked) == *"@$checking is not complete"* ]] && echo "its refusal says the thread is not complete: yes" || echo "its refusal says the thread is not complete: no"
echo "a release of one accepted and completed thread: $(b $(release 1.0.0))"
unbuilt=$(accepted 'A fix that skipped build'); me label $unbuilt stage=verify >/dev/null; finish $unbuilt; of 1.0.2 $unbuilt
echo "a release of an accepted thread that never moved to build: $(b $(release 1.0.2))"
mixed=$(release 1.0.3); of 1.0.3 $fixed; designing=$(new 'A fix at design'); me label $designing stage=design >/dev/null; of 1.0.3 $designing
echo "a release of an accepted thread and one still at design: $(b $mixed)"
said=$(named $mixed)
[[ $said == *$designing* && $said != *"@$fixed "* ]] && echo "its refusal names the one at design only: yes" || echo "its refusal names the one at design only: no"
unjudged=$(new 'A fix with no verdict'); me label $unjudged stage=verify >/dev/null; finish $unjudged; of 1.0.4 $unjudged
echo "a release of a finished fix its orchestrator owned, which never went to review: $(b $(release 1.0.4))"
rejected=$(accepted 'A fix rejected after its build'); me label $rejected stage=build >/dev/null; other label $rejected verdict=rejected >/dev/null; of 1.0.5 $rejected
echo "a release of a thread rejected after its build: $(b $(release 1.0.5))"
jordan_replies $rejected 'Ship it.'; me label $rejected stage=verify >/dev/null; finish $rejected
echo "a release of a thread rejected after its build that Jordan then answered: $(b $(release 1.0.5))"
none=$(release 2.0.0)
echo "a release that no thread is labeled with: $(b $none)"
[[ $(named $none) == *'no thread carries its label'* ]] && echo "the refusal says no thread carries its label: yes" || echo "the refusal says no thread carries its label: no"
own=$(release 1.0.0); me label $own stage=review >/dev/null; other label $own verdict=rejected >/dev/null
echo "a release that was itself rejected: $(b $own)"
echo "a thread titled Release with no version, which builds as any thread does: $(b $(new 'Release notes show the wrong date'))"
