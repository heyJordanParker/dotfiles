#!/bin/zsh
# Every check on a post's text reads the file the post comes from, #th_ayxmmv655hhs.
source "${0:A:h}/run-folder.zsh"
set -u
tests=${0:A:h}
cd "${TMPDIR:-/tmp}"
f=$(mktemp)
r() { rulebook check --command="$1" 2>&1 | grep -q "$2" && echo refused || echo passed; }
from() { print -r -- "$3" > $f; r "cmod board $1 \"\$(cat $f)\" ${4:-}" "$2"; }
jordan=block-jordan-mentions-on-board-posts
echo "a question to Jordan with no word: $(from 'reply th_abc' $jordan '@[person] Pick one of the three badges.')"
echo "the same, from a file its own command writes: $(r "cat > /tmp/no-such-draft.md <<'EOF'
@[person] Pick one of the three badges.
EOF
cmod board reply th_abc \"\$(cat /tmp/no-such-draft.md)\"" $jordan)"
echo "a question to Jordan with its word: $(from 'reply th_abc' $jordan '@[person] #options Pick one of the three badges.')"
echo "Jordan by the wrong tag: $(from 'reply th_abc' $jordan '@[person+jordan] #question Which badge?')"
echo "a first post that tags Jordan: $(from 'post dotfiles' $jordan '@[person] #question Which badge?')"
echo "a quote of his tag: $(from 'reply th_abc' $jordan '> @[person] go ahead')"
body='The list is empty.

Source: a person.
Problem: the list is empty.
Module: packages/rulebook
Capability: "An agent can read the list."
User: an agent
Done when: the list shows a row.'
triage=require-sections-in-triage-bodies
echo "a triage body with every line: $(from 'tasks create dotfiles' $triage $body '--label stage=triage --label priority=high')"
echo "a triage body with no User line: $(from 'tasks create dotfiles' $triage ${body/User: an agent/} '--label stage=triage --label priority=high')"
echo "a raw commit id: $(from 'reply th_abc' require-board-reference-forms 'It is pushed as 4afabce8f60 now.')"
echo "a thread in its form: $(from 'reply th_abc' require-board-reference-forms 'See #th_ayxmmv655hhs for it.')"
echo "a path in a heading: $(from 'reply th_abc' block-paths-in-board-headings '## Modules in `sharp/mago`')"
source $tests/own-board.zsh
t=$(cmod board post dotfiles 'Deleted files fill the disk' | grep -oE 'th_[0-9a-z-]+' | head -1)
cmod board reply $t 'The disk design is ready.' > /dev/null
print -r -- '@[person+22222222-2222-4222-8222-222222222222] The undo is in.' > $f
echo "a main reply to an agent: $(r "cmod board reply $t \"\$(cat $f)\"" limit-main-replies-to-the-person)"
rm $f
