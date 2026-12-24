#!/bin/zsh
# A main reply is for Jordan, and a post to an agent goes under the post it is about, #th_2gzoirh77k4i.
set -u
export CMOD_BOARD=places$$
cd "${TMPDIR:-/tmp}"
A=11111111-1111-4111-8111-111111111111; B=22222222-2222-4222-8222-222222222222
me() { CLAUDE_CODE_SESSION_ID=$A cmod board "$@"; }
other() { CLAUDE_CODE_SESSION_ID=$B cmod board "$@"; }
id() { grep -oE 'th_[0-9a-z-]+' | head -1; }
said() { rulebook check --command="CMOD_BOARD=$CMOD_BOARD cmod board $1 ${(q)2}" 2>&1 | tr -s '[:space:]' ' '; }
r() { [[ $(said "$1" "$2") == *$3* ]] && echo refused || echo passed; }
main=limit-main-replies-to-the-person

t=$(me post dotfiles 'Deleted files fill the disk' | id)
echo "the first reply of a new thread, to an agent: $(r "reply $t" "@[person+$B] Please review it." $main)"
disk=$(me reply $t 'The disk design is ready.' | id); trash=$(me reply $t 'The Trash empties itself now.' | id)
gap=$(other reply $disk 'The undo is missing in the disk design.' | id)
echo "a main reply that tags only an agent: $(r "reply $t" "@[person+$B] The undo is in." $main)"
echo "the same by its handle: $(r "reply $t" "@22222222 The undo is in." $main)"
text=$(said "reply $t" "@[person+$B] The undo is in.")
[[ $text == *$disk*$trash* && $text == *$gap* && $text == *'cmod board reply <the id of the post it is about>'* ]] && echo "the refusal lists both subjects and the agent's newest post: yes" || echo "the refusal lists both subjects and the agent's newest post: no"
echo "the same text under the agent's post: $(r "reply $gap" "@[person+$B] The undo is in." $main)"
echo "a main reply that tags nobody: $(r "reply $t" "The disk has 61 GB more." $main)"
echo "a main reply that tags Jordan: $(r "reply $t" "@[person] #answer The disk has 61 GB more." $main)"
echo "a main reply that tags Jordan and an agent: $(r "reply $t" "@[person] #answer It is out. @[person+$B] checked it." $main)"
echo "a main reply that names an agent in code: $(r "reply $t" "Run \`@22222222\` to call it." $main)"
