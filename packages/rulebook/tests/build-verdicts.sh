#!/bin/zsh
# A thread handed to review moves to build only once Jordan reviewed its latest design: his reply after its last handover, or his
# own verdict. An agent's verdict, Jarvis's included, counts for nothing, #th_akrie4ovw6xd. A thread never handed to review is its
# orchestrator's to build, #th_54ohntjnhv4n-ada0pj.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
for thread in th_byokqh67xmol th_7qgfmba4nj4q th_tjel3u2ojqvt th_ea3v5vzsmhd2 th_wiwu4i4e445m th_jcln227zw3fc; do
  echo "stage=build on $thread: $(r "cmod board label $thread stage=build && cmod board tasks claim $thread --lease 1h")"
done
echo "a task filed at build: $(r 'cmod board tasks create dotfiles "x" --label stage=build')"
echo "stage=verify on th_byokqh67xmol: $(r 'cmod board label th_byokqh67xmol stage=verify')"
echo "unblock and stage=build on th_ea3v5vzsmhd2: $(r 'cmod board tasks unblock th_ea3v5vzsmhd2 && cmod board label th_ea3v5vzsmhd2 stage=build && cmod board tasks claim th_ea3v5vzsmhd2 --lease 1h')"
echo "stage=build on th_rgrf4ulygkhi, which Jarvis filed and accepted before Jordan took the review: $(r 'cmod board label th_rgrf4ulygkhi stage=build')"

# Threads on a Board of its own. A part split from a thread is a thread of its own, judged by its own stages.
source "${0:A:h}/own-board.zsh"; name=splitcheck
me() { CLAUDE_CODE_SESSION_ID=11111111-1111-4111-8111-111111111111 cmod board "$@"; }
other() { CLAUDE_CODE_SESSION_ID=22222222-2222-4222-8222-222222222222 cmod board "$@"; }
cause=$'\n\n## Cause\n1. It fails.\n\n**Root cause:** we decided to share one port.'
new() { me tasks create $name "$1$cause" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
parent() { local id=$(new 'A Proposal'); [[ $1 == answered ]] && jordan_replies $id 'yes'; me label $id stage=${2:-build} >/dev/null; echo $id; }
split() { $2 tasks create $name "A part"$'\n\n'"Part of: #$1$cause" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id; }
b() { r "cmod board label $1 stage=build"; }
approved=$(parent answered)
part=$(split $approved me)
# Jordan reviewed each of these, so only its cause decides.
bare() { local id=$(me tasks create $name "$1" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id); me label $id stage=review >/dev/null; jordan_replies $id 'Yes.'; echo $id; }
jarvis=$(me tasks create $name "A design$cause" --for 11111111-1111-4111-8111-111111111111 --json | jq -r .task.id); me label $jarvis stage=review >/dev/null; other label $jarvis verdict=accepted >/dev/null
echo "a design Jarvis accepted and Jordan never reviewed: $(b $jarvis)"
none=$(bare 'A test fails')
echo "a thread with no cause: $(b $none)"
echo "a cause that ends at the code: $(b $(bare $'A test fails\n\n## Cause\nThe port is taken.\nWith it back: it fails.'))"
echo "a cause Jordan's quote asks for: $(b $(bare $'A test fails\n\n> Root cause: find it'))"
echo "a cause in a sentence of its own: $(b $(bare $'A test fails\n\nThe root cause is that we share one port.'))"
echo "a cause under another heading: $(b $(bare $'A test fails\n\n### What causes it\nWe found the root cause in how we share a port.'))"
echo "the cause written in the same command: $(r "cmod board edit $none 'A test fails$cause' && cmod board label $none stage=build")"
echo "an edit with no cause in the same command: $(r "cmod board edit $none 'A test fails twice' && cmod board label $none stage=build")"
before=$(bare 'A test fails'); me label $before stage=build >/dev/null; me label $before stage=verify >/dev/null
echo "a release Jordan answered, with no thread labeled with it yet: $(b $(bare "Release 1.2.0: faster tests"))"
echo "a thread with no cause that was at build before: $(b $before)"
fix=$(new 'A test fails on a busy Mac'); me label $fix stage=design >/dev/null
echo "a fix its orchestrator owns, never handed to review: $(b $fix)"
jordan_replies $fix 'Yes, build it.'
echo "the same fix once Jordan answered it: $(b $fix)"
ux=$(new 'A button moves'); me label $ux stage=review >/dev/null
echo "a UX change at review with no verdict: $(b $ux)"
me label $ux stage=design >/dev/null
echo "the same UX change taken back to design before its verdict: $(b $ux)"
echo "a part split from an approved thread: $(b $part)"
echo "a part split from an approved thread, once Jordan answered it: $(jordan_replies $part 'Yes.'; b $part)"

# The reviewer of another agent's design sends its work back, #th_al4ahwktt4zf.
owner=11111111-1111-4111-8111-111111111111; reviewer=22222222-2222-4222-8222-222222222222; third=33333333-3333-4333-8333-333333333333
as() { (cd /tmp && jq -nc --arg s $1 --arg c "cmod board label $2 stage=build" '{hook_event_name:"PreToolUse",session_id:$s,tool_name:"Bash",tool_input:{command:$c},cwd:"/tmp"}' | CLAUDE_CODE_SESSION_ID=$1 rulebook hook PreToolUse 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
checked=$(new 'A design Jordan reviewed'); me label $checked stage=review >/dev/null; jordan_replies $checked 'Yes.'; me label $checked stage=build >/dev/null; me label $checked stage=verify >/dev/null
me reply $checked "@[person+$reviewer] The Proof is up." >/dev/null;
echo "its reviewer sends it from verify back to build: $(as $reviewer $checked)"
echo "its owner sends it back: $(as $owner $checked)"
self=$(new 'A design its owner accepted'); me label $self stage=review >/dev/null; me label $self verdict=accepted >/dev/null
echo "the owner builds on a verdict it gave itself: $(as $owner $self)"
echo "a third agent builds on that verdict: $(as $third $self)"

# A task made of an existing thread is judged as its label is, #th_ozukxr4emgoa. A line citing Jordan lets nothing through.
create() { r "cmod board tasks create $1 --label stage=build --label priority=high --for $owner"; }
answered=$(bare "A faster server$cause")
echo "a task made of a thread Jordan answered: $(create $answered)"
echo "a task made of a thread at review that he never answered: $(create $ux)"
speedup=$(new 'A faster server')
echo "a speedup its orchestrator owns, never handed to review: $(b $speedup)"
echo "the same speedup made a task at build: $(create $speedup)"
ruling=$(as_jordan reply "$(jq -nc --arg id $(jordan_posts $name 'Build what you graft') --arg text 'I do not need to approve anything that is not major.' '[$id, {text: $text}]')" | jq -r '.id // .message.id')
cited=$(new "A graft"$'\n\n'"Approved: @$ruling"); me label $cited stage=review >/dev/null
echo "a design at review that cites a post of Jordan's instead of his review: $(b $cited)"
