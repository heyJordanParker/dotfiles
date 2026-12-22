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
split() { local id=$(new "A part of #$1"); $2 tasks block $1 --by $id >/dev/null; echo $id; }
b() { r "cmod board --board splitcheck label $1 stage=build"; }
approved=$(parent answered)
part=$(split $approved me)
echo "a task split from an approved thread: $(b $part)"
echo "a task that only names the approved thread: $(b $(new "Like #$approved"))"
echo "a task another agent linked to the approved thread: $(b $(split $approved other))"
echo "a task split from a thread Jordan never answered: $(b $(split $(parent silent) me))"
echo "a task split from a thread still at design: $(b $(split $(parent answered design) me))"
me label $part stage=review >/dev/null; other label $part verdict=rejected >/dev/null
echo "a split task whose own design was rejected: $(b $part)"
